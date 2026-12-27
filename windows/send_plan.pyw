"""Optional Windows helper for a local, preconfigured Kali Live QEMU folder.

A temporary read-only image contains only the explicitly selected command plan.
The VM settings stay unchanged. Host folders, clipboard and physical disks stay private.
"""

from pathlib import Path
import os
import sys
import argparse
import json
import tempfile
import subprocess
import struct
import re
import datetime

LIMIT = 512 * 1024
BLOCK = 512
LABEL = b"KTOOL_IN   "


def read_plan(path):
    if path.is_symlink() or not path.is_file() or path.stat().st_size > LIMIT:
        raise ValueError("请选择不超过 512 KiB 的本地方案文件。")
    with path.open("rb") as f:
        raw = f.read(LIMIT + 1)
    if len(raw) > LIMIT:
        raise ValueError("方案文件过大。")
    try:
        data = json.loads(raw.decode("utf-8-sig"))
    except (ValueError, RecursionError) as e:
        raise ValueError("无法读取这个 JSON 方案。") from e
    if not isinstance(data, dict) or data.get("format") != "ktool/2":
        raise ValueError("请选择由 KTOOL 2.0 导出的方案。")
    rows = data.get("commands")
    if not isinstance(rows, list) or not 1 <= len(rows) <= 32:
        raise ValueError("每组需要 1 到 32 条命令。")
    commands = []
    used = set()
    for r in rows:
        if not isinstance(r, dict) or not all(
            isinstance(r.get(k), str) for k in ("name", "lang", "code")
        ):
            raise ValueError("有条命令缺少名称、语言或内容。")
        name = r["name"]
        code = r["code"]
        if (
            name in used
            or not re.fullmatch(r"[a-z][a-z0-9_-]{0,31}", name)
            or r["lang"] not in ("py", "sh")
            or not code.strip()
            or len(code.encode("utf-8")) > 65536
            or re.search(r"[\x00-\x08\x0b\x0c\x0e-\x1f\x7f-\x9f]", code)
        ):
            raise ValueError("方案内含有无效或重复的命令，请先在命令中心检查。")
        commands.append(dict(name=name, lang=r["lang"], code=code))
        used.add(name)
    payload = json.dumps(
        {"format": "ktool/2", "commands": commands}, ensure_ascii=False, separators=(",", ":")
    ).encode("utf-8")
    if len(payload) > LIMIT:
        raise ValueError("方案文件过大。")
    return payload, [c["name"] for c in commands]


def make_disk(payload):
    """Build a 1.44 MiB FAT12 volume in memory. Never open an existing disk for writing."""
    if not 0 < len(payload) <= LIMIT:
        raise ValueError("超出传输上限。")
    disk = bytearray(2880 * BLOCK)
    disk[:11] = b"\xeb\x3c\x90KTOOL2  "
    struct.pack_into("<HBHBHHBHHHII", disk, 11, 512, 1, 1, 2, 224, 2880, 0xF0, 9, 18, 2, 0, 0)
    disk[38] = 0x29
    disk[39:43] = os.urandom(4)
    disk[43:54] = LABEL
    disk[54:62] = b"FAT12   "
    disk[510:512] = b"\x55\xaa"
    table = bytearray(9 * BLOCK)
    table[:3] = b"\xf0\xff\xff"
    count = (len(payload) + BLOCK - 1) // BLOCK
    for i in range(2, 2 + count):
        link = i + 1 if i < count + 1 else 0xFFF
        offset = i + i // 2
        if i & 1:
            table[offset] |= (link & 15) << 4
            table[offset + 1] = link >> 4
        else:
            table[offset] = link & 255
            table[offset + 1] = link >> 8
    disk[BLOCK : 10 * BLOCK] = table
    disk[10 * BLOCK : 19 * BLOCK] = table
    root = 19 * BLOCK
    disk[root : root + 12] = LABEL + b"\x08"
    pos = root + 32
    disk[pos : pos + 12] = b"PLAN    KT2\x21"
    now = datetime.datetime.now()
    date = ((now.year - 1980) << 9) + (now.month << 5) + now.day
    clock = (now.hour << 11) + (now.minute << 5) + now.second // 2
    struct.pack_into("<HHH", disk, pos + 14, clock, date, date)
    struct.pack_into("<HHHI", disk, pos + 22, clock, date, 2, len(payload))
    disk[33 * BLOCK : 33 * BLOCK + len(payload)] = payload
    return disk


def virtual_drive(image):
    # QEMU escapes embedded commas in option values by doubling them.
    return [
        "-drive",
        "file=" + str(image).replace(",", ",,") + ",format=raw,readonly=on,if=none,id=ktplan",
        "-device",
        "usb-storage,drive=ktplan,removable=true",
    ]


def start_vm(home, work, payload, tools_image):
    # Keep the writable v2 tool volume separate from the host application's original data.
    tools_image = tools_image.resolve()
    if (
        not tools_image.is_file()
        or tools_image.suffix.lower() != ".img"
        or tools_image.stat().st_size != 1073741824
    ):
        raise ValueError("请选择 1 GiB 的 KTOOL 虚拟工具盘副本。")
    if (home / "tools.img").exists() and tools_image.samefile(home / "tools.img"):
        raise ValueError("请选择独立工具盘副本，不能使用原窗口版的 tools.img。")
    with tools_image.open("rb") as disk:
        header = disk.read(512)
    if header[82:90] != b"FAT32   " or header[510:512] != b"\x55\xaa":
        raise ValueError("请选择兼容的 FAT32 虚拟工具盘副本。")
    engine = home / "engine/qemu-system-x86_64.exe"
    if (
        not all((home / path).is_file() for path in ("live.iso", "vmlinuz", "initrd.img"))
        or not engine.is_file()
    ):
        raise ValueError("没有找到完整的 KaliVM 文件夹。")
    if not work.is_dir():
        raise ValueError("找不到临时目录。")
    args = [
        str(engine),
        "-name",
        "Kali Live - KTOOL",
        "-L",
        "engine/share",
        "-machine",
        "q35",
        "-accel",
        "tcg,thread=multi",
        "-cpu",
        "max",
        "-smp",
        "2",
        "-m",
        "2304",
        "-display",
        "gtk,gl=off,zoom-to-fit=on",
        "-vga",
        "std",
        "-device",
        "qemu-xhci",
        "-device",
        "usb-tablet",
        "-nic",
        "none",
        "-monitor",
        "none",
        "-serial",
        "none",
        "-rtc",
        "base=utc",
        "-drive",
        "file=live.iso,format=raw,media=cdrom,readonly=on",
        "-drive",
        "file="
        + str(tools_image).replace(",", ",,")
        + ",format=raw,if=none,id=kt,cache=writethrough",
        "-device",
        "usb-storage,drive=kt,removable=true",
        "-kernel",
        "vmlinuz",
        "-initrd",
        "initrd.img",
        "-append",
        "boot=live components quiet splash noeject noswap live-media=/dev/sr0 timezone=Asia/Shanghai",
    ]
    # An exclusive read check on Windows catches the normal VM already using this image.
    if sys.platform == "win32":
        import ctypes
        from ctypes import wintypes

        kernel = ctypes.WinDLL("kernel32", use_last_error=True)
        kernel.CreateFileW.argtypes = [
            wintypes.LPCWSTR,
            wintypes.DWORD,
            wintypes.DWORD,
            wintypes.LPVOID,
            wintypes.DWORD,
            wintypes.DWORD,
            wintypes.HANDLE,
        ]
        kernel.CreateFileW.restype = wintypes.HANDLE
        h = kernel.CreateFileW(str(tools_image), 0x80000000, 0, None, 3, 0, None)
        if h == wintypes.HANDLE(-1).value:
            raise ValueError(
                "窗口版工具盘正在使用或无法读取。请先从 Kali 内正常关机，等窗口消失后再传入。"
            )
        kernel.CloseHandle.argtypes = [wintypes.HANDLE]
        kernel.CloseHandle(h)
    path = None
    try:
        if payload is not None:
            with tempfile.NamedTemporaryFile(
                dir=work, suffix=".img", prefix="kt-in-", delete=False
            ) as f:
                path = Path(f.name)
                f.write(make_disk(payload))
        completed = subprocess.run(
            args + (virtual_drive(path) if path is not None else []),
            cwd=home,
            env=dict(os.environ, TEMP=str(work), TMP=str(work), TMPDIR=str(work)),
            stdin=subprocess.DEVNULL,
            stdout=subprocess.DEVNULL,
            stderr=subprocess.PIPE,
            creationflags=getattr(subprocess, "CREATE_NO_WINDOW", 0),
            check=False,
        )
        if completed.returncode:
            raise RuntimeError("窗口版未能正常运行。请确认已经关闭原窗口，并检查 KaliVM 资源。")
    finally:
        if path is not None:
            path.unlink(missing_ok=True)


def main():
    import tkinter as tk
    from tkinter import filedialog, messagebox

    parser = argparse.ArgumentParser()
    parser.add_argument("--vm", type=Path)
    parser.add_argument("--work", type=Path)
    parser.add_argument("--tools", type=Path)
    parser.add_argument(
        "--open-only", action="store_true", help="Start the offline VM without an import plan"
    )
    parser.add_argument("--downloads", type=Path)
    args = parser.parse_args()
    root = tk.Tk()
    root.withdraw()
    title = "KTOOL · 窗口版" if args.open_only else "KTOOL · 传入窗口版"
    try:
        home = args.vm
        if not home:
            chosen = filedialog.askdirectory(title="选择你信任的 KaliVM 运行目录")
            if not chosen:
                return
            home = Path(chosen)
        work = args.work or Path(tempfile.gettempdir())
        tools_image = args.tools
        if not tools_image:
            picked_image = filedialog.askopenfilename(
                title="选择独立的 KTOOL 2.0 工具盘副本", filetypes=[("FAT32 工具盘副本", "*.img")]
            )
            if not picked_image:
                return
            tools_image = Path(picked_image)
        if args.open_only:
            start_vm(home.resolve(), work.resolve(), None, tools_image)
            return
        picked = filedialog.askopenfilename(
            title="选择 KTOOL 导出的 JSON 方案",
            initialdir=str(args.downloads or Path.home()),
            filetypes=[("KTOOL 方案", "*.json")],
        )
        if not picked:
            return
        payload, names = read_plan(Path(picked))
        summary = "、".join(names[:6]) + (" 等" if len(names) > 6 else "")
        if not messagebox.askokcancel(
            title,
            f"将 {len(names)} 条命令作为只读盘带入 Kali\n{summary}\n\n"
            "1. 启动后，在 Kali 文件管理器里点一下 KTOOL_IN。\n"
            "2. 打开 KTOOLS，右键在此打开终端。\n"
            "3. 输入 source ./go，再输入 k inbox 。\n\n"
            "只传入所选方案，本次窗口版不连接网络。保存后不会自动运行。确定启动？",
        ):
            return
        start_vm(home.resolve(), work.resolve(), payload, tools_image)
    except (ValueError, RuntimeError, OSError) as exc:
        messagebox.showerror(title, str(exc))
    finally:
        root.destroy()


if __name__ == "__main__":
    main()
