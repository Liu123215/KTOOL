#!/usr/bin/env python3
"""KTOOLS • Kali Live 的随身快捷命令。仅需 Python 3 和 Kali 自带工具。"""

import os
import platform
import re
import shutil
import subprocess
import sys
from collections import deque
from datetime import datetime
from pathlib import Path

try:
    import readline

    if "libedit" not in (readline.__doc__ or ""):
        readline.parse_and_bind("set enable-bracketed-paste on")
except ImportError:
    pass

ROOT = Path(__file__).resolve().parent
SCRIPTS = ROOT / "scripts"
NOTES = ROOT / "notes"

LANGUAGES = ("zh", "en")


class UsageError(Exception):
    pass


def settings_file():
    """Use the user's configuration directory, never the tools drive or a shell startup file."""
    base = Path(os.environ.get("XDG_CONFIG_HOME") or "")
    if not base.is_absolute():
        base = Path.home() / ".config"
    return base / "ktool" / "language"


def read_language(path):
    if path.parent.is_symlink() or path.is_symlink() or not path.is_file():
        return None
    with path.open("rb") as src:
        data = src.read(8)
    return {b"en\n": "en", b"zh\n": "zh"}.get(data)


def initial_language():
    try:
        return read_language(settings_file()) or "zh"
    except (OSError, RuntimeError):
        return "zh"


language = initial_language()


def tr(zh, en):
    return en if language == "en" else zh


def set_language(value):
    """Persist only an explicit choice. Refuse to replace unknown data."""
    import tempfile

    global language
    language = value
    try:
        target = settings_file()
        target.parent.mkdir(parents=True, exist_ok=True, mode=0o700)
        if target.parent.is_symlink() or target.is_symlink():
            raise OSError
        if target.exists():
            if read_language(target) not in LANGUAGES:
                raise OSError
            temp = None
            try:
                with tempfile.NamedTemporaryFile(dir=target.parent, delete=False) as f:
                    temp = Path(f.name)
                    f.write((value + "\n").encode("ascii"))
                temp.replace(target)
            finally:
                if temp:
                    temp.unlink(missing_ok=True)
        else:
            with target.open("xb") as f:
                f.write((value + "\n").encode("ascii"))
    except (OSError, RuntimeError):
        raise UsageError(
            tr(
                "无法保存语言偏好。可单次使用 k --lang zh help。",
                "Could not save the language preference. For one command, try k --lang en help.",
            )
        ) from None
    print(
        tr(
            "已切换到中文。输入 k --lang en 切换到英文。",
            "English selected. Type k --lang zh to switch to Chinese.",
        )
    )


def intro():
    print(
        tr(
            "KTOOL 已启用。输入 k 打开菜单，输入 k ui 打开图形命令中心。",
            "KTOOL is ready. Type k for the menu or k ui for the local viewer.",
        )
    )
    print(
        tr("试试 k health、k list、k guide 或 k help。", "Try k health, k list, k guide or k help.")
    )
    print("KTOOL 2.1  ·  中文  k --lang zh   /   English  k --lang en")


def print_help():
    print(
        tr(
            """KTOOL 2.1  /  随身命令
  k                打开数字菜单         k help          查看用法
  k sys            系统、CPU 和内存     k ip            本机接口和路由
  k disk           磁盘、分区和挂载点   k usb           USB 设备与工具盘空间
  k note 买电池    追加一条笔记         k notes         读最近 20 条笔记
  k add today      快速保存 Bash 命令   k today         运行自己存的命令
  k py demo        写 Python 脚本       k sh task       写 Bash 脚本
  k list           列出可用脚本         k show demo     先看源码
  k edit demo      修改脚本             k run demo      运行，也可用 k demo
  k open           打开工具文件夹       k guide         打开离线命令中心
  k ui             图形命令中心         k health        本机概览
  k space          各磁盘可用空间       k power         电池与供电
  k mem            内存占用             k time          日期与时区
  k find 关键词    搜索脚本名           k backup        打包脚本与笔记
  k version        查看版本             k --lang en     Switch to English
  k --lang zh      记住中文             k --lang en help  只看本次英文帮助

  k save report       粘贴多行 Bash，单独一行 ::end 结束
  k save example py   保留 Python 缩进，单独一行 ::end 结束
  k batch plan.json   导入一组命令，最多 32 条。也可从标准输入读取。
  k inbox             从已挂载的 KTOOL_IN 只读传入盘保存命令
  k a && k b          在终端中依次运行两个脚本，前一条成功后继续

示例   k hello   /   k now   /   k count 'Hello 123'
脚本在 scripts，笔记在 notes，未加密的备份在 backups。
保存和导入不会自动执行。重名时请先换名或用 k edit 编辑。
脚本以你的权限运行。只运行自己信任的代码。
菜单输入 26 可切换中英文。图形查询时按 Ctrl + C 可停止会话。
每次新开终端需用 source ./go 启用。""",
            """KTOOL 2.1  /  Portable commands
  k                Open menu            k help          Show help
  k sys            OS, CPU and RAM       k ip            Local interfaces and routes
  k disk           Disks and mounts      k usb           USB and tools drive space
  k note Buy milk  Append a note         k notes         Last 20 notes
  k add today      Save a Bash command   k today         Run your shortcut
  k py demo        Write Python          k sh task       Write Bash
  k list           List scripts          k show demo     Review source
  k edit demo      Edit a script         k run demo      Run it, or use k demo
  k open           Open tools folder     k guide         Offline command center
  k ui             Local viewer          k health        System overview
  k space          Free disk space       k power         Battery and power
  k mem            Memory usage          k time          Date and time zone
  k find WORD      Find a script         k backup        Back up scripts and notes
  k version        Check version         k --lang zh     切换到中文
  k --lang en      Remember English      k --lang zh help  Chinese help once

  k save report       Paste multiline Bash. End with ::end on its own line.
  k save example py   Keep Python indentation. End with ::end on its own line.
  k batch plan.json   Import up to 32 commands from a file or standard input.
  k inbox             Save from the mounted read-only KTOOL_IN drive.
  k a && k b          Run two scripts in order, stopping on failure.

Examples   k hello   /   k now   /   k count 'Hello 123'
Scripts live in scripts, notes in notes and unencrypted archives in backups.
Saving and importing never run code. For a name conflict, rename or use k edit.
Scripts run with your permissions. Run only code you trust.
Choose 26 in the menu to switch languages. Press Ctrl + C to stop the viewer.
Use source ./go in each new terminal.""",
        )
    )


CHOICES = dict(
    enumerate("sys ip disk usb note notes py sh add list run edit show open guide".split(), 1)
)
RESERVED = set(CHOICES.values()) | {
    "help",
    "net",
    "menu",
    "q",
    "quit",
    "exit",
    "k",
    "con",
    "aux",
    "nul",
    "prn",
}
RESERVED |= {f"{prefix}{n}" for prefix in ("com", "lpt") for n in range(1, 10)}
NAME = re.compile(r"[a-z][a-z0-9_-]{0,31}")


def template(op):
    if op == "py":
        return (
            tr(
                "# 在这里写 Python，保存后回到终端运行。\n",
                "# Write Python here. Save and return to the terminal to run it.\n",
            )
            + 'print("Hello, Kali!")\n'
        )
    return (
        "#!/usr/bin/env bash\n"
        + tr("# 在这里写 Bash 命令，每行一条。\n", "# Write Bash commands here, one per line.\n")
        + 'echo "Hello, Kali!"\n'
    )


def safe_text(value):
    """打印用户的文件时，避免把控制字符交给终端解释。"""
    return "".join(c if c.isprintable() or c in "\n\t" else repr(c)[1:-1] for c in value)


def call(*cmd):
    if not shutil.which(cmd[0]):
        print(
            tr(
                f"找不到命令 {cmd[0]}，请在 Kali Live 中运行。",
                f"Command {cmd[0]} is unavailable. Run this in Kali Live.",
            )
        )
        return 127
    sys.stdout.flush()
    return subprocess.run(cmd, check=False).returncode


def info(key):
    if key == "sys":
        print(tr("系统  ", "System   "), platform.platform())
        print("Python", platform.python_version())
        if Path("/proc/cpuinfo").exists():
            for line in Path("/proc/cpuinfo").read_text(errors="replace").splitlines():
                if line.startswith("model name"):
                    print("CPU   ", line.partition(":")[2].strip())
                    break
        print(tr("逻辑处理器", "Logical processors"), os.cpu_count() or tr("未知", "unknown"))
        call("uptime")
        return call("free", "-h")
    if key in ("ip", "net"):
        print(tr("本机接口和 IP 地址", "Local interfaces and IP addresses"))
        rc = call("ip", "-brief", "address")
        print(tr("\n默认路由", "\nDefault route"))
        call("ip", "route", "show", "default")
        call("ip", "-6", "route", "show", "default")
        if shutil.which("nmcli") and Path("/run/dbus/system_bus_socket").exists():
            print(tr("\n网络连接", "\nNetwork connections"))
            call("nmcli", "--wait", "3", "-f", "DEVICE,TYPE,STATE,CONNECTION", "device", "status")
        return rc
    if key == "disk":
        return call("lsblk", "-e", "7", "-o", "NAME,SIZE,TYPE,FSTYPE,LABEL,TRAN,MOUNTPOINTS")
    print(tr("工具目录", "Tools folder"), ROOT)
    usage = shutil.disk_usage(ROOT)
    print(
        tr(
            f"可用 {usage.free / 2**20:.1f} MiB  /  共 {usage.total / 2**20:.1f} MiB",
            f"Free {usage.free / 2**20:.1f} MiB  /  Total {usage.total / 2**20:.1f} MiB",
        )
    )
    print(tr("USB 设备", "USB devices"))
    return call("lsusb")


def ensure_dir(folder):
    if not ROOT.is_dir():
        raise UsageError(tr("请先重新挂载 KTOOLS。", "Remount KTOOLS first."))
    if folder.is_symlink():
        raise UsageError(
            tr("工具目录不能是符号链接。", "The tools directory cannot be a symbolic link.")
        )
    folder.mkdir(exist_ok=True)


def valid(name):
    return NAME.fullmatch(name) and name not in RESERVED


def get_name(args):
    name = (
        args[0]
        if args
        else input(
            tr(
                "脚本名（例如 demo，不用写扩展名）> ",
                "Script name (e.g. demo, without an extension) > ",
            )
        ).strip()
    )
    if not valid(name):
        raise UsageError(
            tr(
                "请用小写字母开头，最多 32 位，可含数字、下划线和连字符。请避开内置命令名。",
                "Start with a lowercase letter. Use up to 32 lowercase letters, digits, underscores or hyphens. Avoid built-in names.",
            )
        )
    return name


def find_script(name):
    ensure_dir(SCRIPTS)
    files = [SCRIPTS / (name + ext) for ext in (".py", ".sh")]
    if any(p.is_symlink() for p in files):
        raise UsageError(tr("不运行符号链接。", "Symbolic links cannot be run."))
    found = [p for p in files if p.is_file()]
    if len(found) > 1:
        raise UsageError(
            tr(
                "有同名的 .py 和 .sh 文件，请在 scripts 中给其中一个改名。",
                "Both .py and .sh files use this name. Rename one in scripts.",
            )
        )
    return found[0] if found else None


def list_scripts():
    ensure_dir(SCRIPTS)
    files = sorted(
        p
        for p in SCRIPTS.iterdir()
        if p.is_file() and not p.is_symlink() and valid(p.stem) and p.suffix in (".py", ".sh")
    )
    print(tr("文件夹", "Folder"), SCRIPTS)
    for file in files:
        print(f"  k {file.stem:<19}  {file.name}")
    if not files:
        print(
            tr(
                "试试 k py demo 或 k sh task 来写第一个脚本。",
                "Try k py demo or k sh task to write your first script.",
            )
        )
    print(
        tr(
            "查看用 k show 名字，修改用 k edit 名字。",
            "Use k show NAME to review a script or k edit NAME to change it.",
        )
    )


def save_new(file, source):
    with file.open("x", encoding="utf-8", newline="\n") as stream:
        stream.write(source)
        stream.flush()
        os.fsync(stream.fileno())


def note(args, read=False):
    path = NOTES / "notes.txt"
    if NOTES.is_symlink() or path.is_symlink():
        raise UsageError(
            tr("笔记路径不能是符号链接。", "The notes path cannot be a symbolic link.")
        )
    if read:
        if not path.is_file() or not path.stat().st_size:
            print(tr("暂无笔记。输入 k note 写一条。", "No notes yet. Type k note to add one."))
            return
        with path.open(encoding="utf-8-sig", errors="replace") as stream:
            print(safe_text("".join(deque(stream, 20))).rstrip())
        print(tr("全部笔记", "All notes"), path)
        return
    text = (
        " ".join(args)
        if args
        else input(
            tr(
                "输入笔记，回车保存，留空取消 > ",
                "Type a note and press Enter to save. Leave blank to cancel > ",
            )
        )
    ).strip()
    if not text:
        print(tr("已取消。", "Canceled."))
        return
    ensure_dir(NOTES)
    with path.open("a", encoding="utf-8", newline="\n") as stream:
        stream.write(
            datetime.now().strftime("[%Y-%m-%d %H:%M] ") + " ".join(text.splitlines()) + "\n"
        )
        stream.flush()
        os.fsync(stream.fileno())
    print(tr("已保存到", "Saved to"), path)


def scripts(op, args):
    if op in ("edit", "run", "show") and not args:
        list_scripts()
    name = get_name(args)
    file = find_script(name)
    if op == "add":
        if file:
            raise UsageError(
                tr(
                    f"{file.name} 已存在。请用 k edit {name} 修改。",
                    f"{file.name} already exists. Use k edit {name} to change it.",
                )
            )
        if len(args) > 2:
            raise UsageError(
                tr(
                    f"请只输入 k add {name}，等出现提示后再粘贴一行命令。",
                    f"Type k add {name} by itself. Wait for the prompt, then paste one line.",
                )
            )
        line = (
            args[1]
            if len(args) == 2
            else input(
                tr(
                    "粘贴 Bash 命令（多行也可使用 k save），回车只保存 > ",
                    "Paste a Bash command and press Enter to save. For multiple lines use k save > ",
                )
            )
        )
        line = line.rstrip("\r\n")
        if not line.strip():
            print(tr("已取消。", "Canceled."))
            return 0
        save_group([dict(name=name, lang="sh", code=line)])
        return 0
    if op in ("py", "sh", "edit"):
        if len(args) > 1:
            raise UsageError(tr(f"用法  k {op} 脚本名", f"Usage  k {op} NAME"))
        if file and op != "edit" and file.suffix != "." + op:
            raise UsageError(
                tr(
                    f"已有 {file.name}。用 k edit {name} 修改，或选择新名字。",
                    f"{file.name} already exists. Use k edit {name} to change it or choose another name.",
                )
            )
        if not file and op == "edit":
            raise UsageError(
                tr(
                    "找不到这个脚本。输入 k list 查看，或用 k py demo 新建。",
                    "Script not found. Run k list or create one with k py demo.",
                )
            )
        if not shutil.which("nano"):
            raise UsageError(
                tr(
                    "找不到 nano。可以直接用文本编辑器打开 scripts 里的文件。",
                    "nano is unavailable. Open the file in scripts with a text editor.",
                )
            )
        if not file:
            file = SCRIPTS / (name + "." + op)
            save_new(file, template(op))
        rc = call("nano", "-l", "--", str(file))
        if rc == 0:
            print(
                tr(
                    f"已退出编辑器。输入 k show {name} 查看，k {name} 运行。",
                    f"Editor closed. Review with k show {name} or run with k {name}.",
                )
            )
        return rc
    if not file:
        raise UsageError(
            tr(
                "找不到该命令或脚本。用 k list 看脚本，k help 看用法。",
                "Command or script not found. Use k list for scripts or k help for usage.",
            )
        )
    if op == "show":
        print(file.name)
        print(safe_text(file.read_text(encoding="utf-8-sig", errors="replace")).rstrip())
        return 0
    # 参数逐个传递，避免将脚本名或程序参数拼成 shell 命令。
    if file.suffix == ".py":
        command = [sys.executable, "-B", str(file)]
    else:
        if not shutil.which("bash"):
            raise UsageError(tr("没有找到 bash。", "Bash is unavailable."))
        command = ["bash", "--", str(file)]
    sys.stdout.flush()
    return subprocess.run([*command, *args[1:]], cwd=SCRIPTS, check=False).returncode


# KTOOL 2.0 — the number keys from the first version stay unchanged.
VERSION = "2.1.0"
EXTRA = ["ui", "health", "space", "power", "find", "backup", "mem", "time"]
CHOICES.update(dict(enumerate(EXTRA, 16)))
RESERVED.update(EXTRA + ["version"])


def pretty_bytes(n):
    f = float(n)
    for u in ("B", "KiB", "MiB", "GiB", "TiB"):
        if f < 1024 or u == "TiB":
            return f"{f:.1f} {u}"
        f /= 1024


def health():
    print("KTOOL  " + VERSION + tr("   /   本机概览", "   /   System overview"))
    print(tr("主机     ", "Host          ") + safe_text(platform.node()))
    print(
        tr("内核     ", "Kernel        ")
        + safe_text(platform.release())
        + " · "
        + platform.machine()
    )
    print(
        tr("处理器   ", "CPU           ")
        + str(os.cpu_count() or tr("未知", "unknown"))
        + tr(" 个逻辑核心", " logical cores")
    )
    if Path("/proc/meminfo").is_file():
        mem = {
            line.split(":")[0]: int(line.split()[1]) * 1024
            for line in Path("/proc/meminfo").read_text().splitlines()
            if "kB" in line
        }
        print(
            tr("可用内存 ", "Memory free   ")
            + pretty_bytes(mem["MemAvailable"])
            + " / "
            + pretty_bytes(mem["MemTotal"])
        )
    if Path("/proc/uptime").is_file():
        mins = int(float(Path("/proc/uptime").read_text().split()[0]) // 60)
        print(
            tr(
                f"已运行   {mins // 60} 小时 {mins % 60} 分钟",
                f"Uptime        {mins // 60} h {mins % 60} min",
            )
        )
    for title, part in (
        (tr("工具盘   ", "Tools drive   "), ROOT),
        (tr("根目录   ", "Root          "), Path(ROOT.anchor)),
    ):
        u = shutil.disk_usage(part)
        print(
            tr(
                f"{title}剩余 {pretty_bytes(u.free)} / {pretty_bytes(u.total)}",
                f"{title}{pretty_bytes(u.free)} free / {pretty_bytes(u.total)}",
            )
        )
    print(
        tr("本地时间 ", "Local time    ")
        + datetime.now().astimezone().strftime("%Y-%m-%d %H:%M:%S %Z")
    )
    print(tr("工具目录 ", "Tools folder  ") + safe_text(str(ROOT)))


def power():
    found = False
    for supply in sorted(Path("/sys/class/power_supply").glob("*")):

        def field(name):
            p = supply / name
            return p.read_text(errors="replace").strip() if p.is_file() else ""

        kind = field("type")
        if kind == "Battery":
            state = field("status")
            state = {
                "Charging": tr("充电中", "Charging"),
                "Discharging": tr("使用电池", "Discharging"),
                "Full": tr("已充满", "Full"),
                "Not charging": tr("未充电", "Not charging"),
            }.get(state, state)
            val = field("capacity")
            print(safe_text(supply.name + "  " + (val + "%" if val else "") + "  " + state))
            found = True
        elif kind in ("Mains", "USB", "USB_C") and field("online"):
            print(
                safe_text(
                    supply.name
                    + "  "
                    + (
                        tr("已接电源", "Connected")
                        if field("online") == "1"
                        else tr("未接电源", "Disconnected")
                    )
                )
            )
            found = True
    if not found:
        print(
            tr(
                "当前系统未报告电池或电源信息。窗口版 Kali 通常无法读取 Windows 的电池。",
                "No battery or power information was reported. A Kali VM may not see the Windows host battery.",
            )
        )


def backup():
    import zipfile

    folder = ROOT / "backups"
    if folder.is_symlink() or not ROOT.is_dir():
        raise UsageError(
            tr("工具盘备份路径不可用。", "The backup location on the tools drive is unavailable.")
        )
    files = []
    for base in (SCRIPTS, NOTES):
        if base.is_symlink():
            raise UsageError(
                tr(
                    "请移除笔记或脚本目录的符号链接后再备份。",
                    "Remove symbolic links in the notes or scripts directory before backing up.",
                )
            )
        if base.exists():
            for d, ds, ns in os.walk(
                base, followlinks=False, onerror=lambda e: (_ for _ in ()).throw(e)
            ):
                if any((Path(d) / n).is_symlink() for n in ds + ns):
                    raise UsageError(
                        tr(
                            "发现符号链接，请先检查备份目录。",
                            "Symbolic link found. Check the backup folders.",
                        )
                    )
                for n in ns:
                    f = Path(d) / n
                    if not f.is_file() or "\\" in n or ":" in n:
                        raise UsageError(
                            tr(
                                "发现特殊文件或不兼容的文件名，请先检查。",
                                "Special file or unsupported filename found. Review the files before backing up.",
                            )
                        )
                    files.append(f)
    if not files:
        raise UsageError(
            tr("暂时没有可备份的脚本或笔记。", "There are no scripts or notes to back up.")
        )
    if sum(p.stat().st_size for p in files) + 1048576 >= shutil.disk_usage(ROOT).free:
        raise UsageError(
            tr(
                "工具盘空间不足，请先将旧备份复制到其他磁盘。",
                "Insufficient space. Copy older backups to another drive first.",
            )
        )
    ensure_dir(folder)
    import secrets

    dest = folder / (
        "KTOOL-" + datetime.now().strftime("%Y%m%d-%H%M%S") + "-" + secrets.token_hex(2) + ".zip"
    )
    with dest.open("xb") as raw:
        try:
            with zipfile.ZipFile(raw, "w", zipfile.ZIP_DEFLATED, strict_timestamps=False) as z:
                for f in sorted(files):
                    z.write(f, arcname=f.relative_to(ROOT).as_posix())
            raw.flush()
            os.fsync(raw.fileno())
        except (OSError, RuntimeError, ValueError, zipfile.LargeZipFile) as e:
            raise UsageError(
                tr(
                    "备份未完成。原文件未改动。",
                    "Backup interrupted. Original files are unchanged. ",
                )
                + str(e)
            ) from e
    with zipfile.ZipFile(dest, "r") as z:
        if z.testzip() is not None or len(z.namelist()) != len(files):
            raise UsageError(
                tr(
                    "备份校验失败，原文件未改动。",
                    "Backup verification failed. Original files are unchanged.",
                )
            )
    print(tr(f"已打包并校验 {len(files)} 个文件。", f"Archived and verified {len(files)} file(s)."))
    print(safe_text(str(dest)))
    print(
        tr(
            "同盘备份未加密。请另存到其他磁盘，防止工具盘丢失。",
            "This backup is unencrypted and on the same drive. Keep a copy on a separate drive.",
        )
    )


def extra(key, args):
    if key == "version":
        print("KTOOL " + VERSION)
    elif key == "health":
        health()
    elif key == "space":
        return call("df", "-h", "-T", "-x", "tmpfs", "-x", "devtmpfs", "-x", "squashfs")
    elif key == "mem":
        return call("free", "-h")
    elif key == "power":
        power()
    elif key == "time":
        print(datetime.now().astimezone().strftime("%Y-%m-%d   %H:%M:%S   %Z   UTC%z"))
    elif key == "backup":
        backup()
    elif key == "find":
        term = (
            (" ".join(args) if args else input(tr("要查找的脚本名 > ", "Search script names > ")))
            .strip()
            .casefold()
        )
        ensure_dir(SCRIPTS)
        hits = [
            p
            for p in SCRIPTS.iterdir()
            if not p.is_symlink()
            and p.is_file()
            and p.suffix in (".py", ".sh")
            and valid(p.stem)
            and term in p.stem.casefold()
        ]
        for p in sorted(hits):
            print(f"  k {p.stem:<20} {p.name}")
        if not hits:
            print(
                tr(
                    "没有找到匹配的脚本。可用 k list 查看全部。",
                    "No matching scripts. Type k list to see all scripts.",
                )
            )
    elif key == "ui":
        return serve_ui(args)
    return 0


def new_menu():
    color = (
        sys.stdout.isatty() and "NO_COLOR" not in os.environ and os.environ.get("TERM") != "dumb"
    )

    def tint(text, code):
        return f"\033[{code}m{text}\033[0m" if color else text

    compact = shutil.get_terminal_size((80, 25)).columns < 62
    print(
        "\n"
        + tint("  >_ KTOOL  2.1", "1;96")
        + tr("    Kali Live  /  随身工具", "    Kali Live  /  Toolkit")
    )
    print(
        tint(tr("  16  图形命令中心   ", "  16  Local viewer   "), "1;95")
        + "k ui     "
        + tint(tr("17  本机概览", "17  System overview"), "1;92")
    )
    labels = [
        tr("系统信息", "System info"),
        tr("网络状态", "Network status"),
        tr("磁盘分区", "Partitions"),
        tr("USB 设备", "USB devices"),
        tr("写入笔记", "Write a note"),
        tr("最近笔记", "Recent notes"),
        tr("写 Python", "Write Python"),
        tr("写 Bash", "Write Bash"),
        tr("新建命令", "Quick add"),
        tr("所有脚本", "List scripts"),
        tr("运行脚本", "Run script"),
        tr("修改脚本", "Edit script"),
        tr("查看源码", "View source"),
        tr("打开目录", "Tools folder"),
        tr("离线卡片", "Offline guide"),
        tr("图形界面", "Local viewer"),
        tr("本机概览", "Overview"),
        tr("磁盘用量", "Disk usage"),
        tr("电池供电", "Power"),
        tr("查找脚本", "Find script"),
        tr("备份笔记与脚本", "Back up files"),
        tr("内存用量", "Memory"),
        tr("日期时区", "Date and time"),
        tr("多行程序", "Multiline"),
        tr("批量保存", "Batch save"),
    ]
    import unicodedata

    def entry(i):
        label = labels[i - 1]
        w = sum(2 if unicodedata.east_asian_width(c) in "WF" else 1 for c in label)
        return (
            tint(f"{i:>2}", "96")
            + "  "
            + label
            + " " * max(1, 15 - w)
            + tint(("k " + CHOICES[i]).ljust(8), "90")
        )

    for title, numbers in (
        (tr("本机状态", "System status"), [1, 2, 3, 4, 18, 19, 22, 23]),
        (tr("脚本与命令", "Scripts and shortcuts"), [7, 8, 9, 10, 11, 12, 13, 20, 24, 25]),
        (tr("笔记与工具", "Notes and tools"), [5, 6, 14, 15, 21]),
    ):
        print(tint("  ── " + title + " ──", "1;94"))
        for i in range(0, len(numbers), 1 if compact else 2):
            chunk = numbers[i : i + (1 if compact else 2)]
            print("  " + "     ".join(entry(x) for x in chunk))
    print(tint("  26  " + tr("切换到 English", "Switch to 中文"), "1;95"))
    print(
        tr(
            "  0 退出菜单  ·  可直接输入命令，例如 k hello",
            "  0  Exit menu  ·  Or type a command such as k hello",
        )
    )


def serve_ui(args):
    import webbrowser, threading, secrets, time, json, hmac
    from http.server import HTTPServer, BaseHTTPRequestHandler

    if args not in ([], ["--no-browser"]):
        raise UsageError(tr("用法  k ui", "Usage  k ui"))
    if sys.platform != "linux" and "--no-browser" not in args:
        print(
            tr(
                "Windows 下请直接打开 START.html。图形查询在 Kali 中使用。",
                "Open START.html directly on Windows. Use the local viewer in Kali.",
            )
        )
        return 0
    page = ROOT / "START.html"
    if page.is_symlink() or not page.is_file():
        raise UsageError(
            tr(
                "找不到 START.html，请在 KTOOLS 目录检查工具文件。",
                "START.html is missing. Check the files in KTOOLS.",
            )
        )
    body = page.read_bytes()
    if language == "en":
        body = body.replace(
            b'<html lang="zh-CN">', b'<html lang="en" data-initial-language="en">', 1
        )
    token = secrets.token_urlsafe(32)
    allowed = {"health", "sys", "ip", "disk", "usb", "space", "power", "mem", "time"}
    active = [time.monotonic()]

    class Local(BaseHTTPRequestHandler):
        def log_message(self, *_):
            pass

        def setup(self):
            super().setup()
            self.connection.settimeout(4)

        def respond(self, status, data=b"", mime="application/json; charset=utf-8"):
            self.send_response(status)
            self.send_header("Content-Type", mime)
            self.send_header("X-Content-Type-Options", "nosniff")
            self.send_header("Cache-Control", "no-store")
            self.send_header(
                "Content-Security-Policy",
                "default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; img-src data:; connect-src 'self'; frame-ancestors 'none'; form-action 'none'; base-uri 'none'",
            )
            self.send_header("Referrer-Policy", "no-referrer")
            self.send_header("Content-Length", str(len(data)))
            self.end_headers()
            self.wfile.write(data)

        def do_GET(self):
            if self.headers.get("Host") != host or self.path != "/":
                return self.respond(404)
            self.respond(200, body, "text/html; charset=utf-8")

        def do_POST(self):
            if (
                self.headers.get("Host") != host
                or self.headers.get("Origin") != origin
                or self.headers.get("Content-Length", "0") != "0"
                or self.headers.get("Transfer-Encoding")
                or not hmac.compare_digest(
                    self.headers.get("X-Ktool-Key", "").encode("utf-8"), token.encode("ascii")
                )
            ):
                return self.respond(403)
            key = self.path[5:] if self.path.startswith("/api/") else ""
            if key not in allowed:
                return self.respond(404)
            requested = self.headers.get("X-Ktool-Language", language)
            if requested not in LANGUAGES:
                return self.respond(400)
            active[0] = time.monotonic()
            try:
                env = os.environ.copy()
                env["PATH"] = "/usr/sbin:/usr/bin:/sbin:/bin"
                env["LC_ALL"] = "C.UTF-8"
                result = subprocess.run(
                    [sys.executable, "-I", "-B", str(ROOT / "k.py"), "--lang", requested, key],
                    stdin=subprocess.DEVNULL,
                    stdout=subprocess.PIPE,
                    stderr=subprocess.STDOUT,
                    creationflags=getattr(subprocess, "CREATE_NO_WINDOW", 0),
                    env=env,
                    cwd=ROOT.anchor,
                    timeout=12,
                    check=False,
                )
                value = {
                    "ok": not result.returncode,
                    "output": safe_text(result.stdout[:48000].decode("utf8", "replace")).strip(),
                }
            except (OSError, subprocess.TimeoutExpired):
                value = {
                    "ok": False,
                    "output": (
                        "Query incomplete. Try the command in your terminal."
                        if requested == "en"
                        else "查询没有完成。可在终端手动运行这条命令。"
                    ),
                }
            self.respond(200, json.dumps(value, ensure_ascii=False).encode("utf8"))

    with HTTPServer(("127.0.0.1", 0), Local) as server:
        host = "127.0.0.1:" + str(server.server_port)
        origin = "http://" + host
        address = origin + "/#kt=" + token
        server.timeout = 1
        print(
            tr(
                "KTOOL 2.1 已启用。只在本机查看，按 Ctrl + C 停止。",
                "KTOOL 2.1 is ready. Local access only. Press Ctrl + C to stop.",
            )
        )
        print(
            tr(
                "20 分钟没有查询将自动结束。请勿分享本次会话链接。",
                "Closes after 20 minutes without a query. Keep this session link private.",
            )
        )
        print(address, flush=True)
        if not args:
            threading.Thread(target=webbrowser.open, args=(address,), daemon=True).start()
        while time.monotonic() - active[0] < 1200:
            server.handle_request()
        print(
            tr(
                "图形查询已结束，可重新输入 k ui。",
                "Local viewer closed. Use k ui to start another session.",
            )
        )
    return 0


# Readable here-documents preserve multiline code without evaluating it.
import json as _json

MAX_GROUP = 32
MAX_CODE = 65536
MAX_GROUP_BYTES = 524288
CHOICES[24] = "save"
CHOICES[25] = "batch"
RESERVED.update(("save", "batch", "ui", "version", "backup", "inbox"))


def read_input():
    if sys.stdin.isatty():
        print(
            tr(
                "粘贴内容，独占一行的 ::end 表示结束。Ctrl + C 取消。",
                "Paste your code. Type ::end on a line of its own to finish. Ctrl + C cancels.",
            )
        )
        data = []
        total = 0
        while True:
            line = input()
            parts = line.split("\n")
            if "::end" in parts:
                stop = parts.index("::end")
                if any(s.strip() for s in parts[stop + 1 :]):
                    raise UsageError(
                        tr(
                            "结束标记后还有内容，已取消。请检查粘贴的文本。",
                            "Text follows the end marker. Canceled. Check the pasted content.",
                        )
                    )
                data.extend(parts[:stop])
                break
            total += len(line.encode("utf-8")) + 1
            if total > MAX_GROUP_BYTES:
                raise UsageError(tr("输入内容太长。", "Input is too long."))
            data.append(line)
        result = "\n".join(data)
        if len(result.encode("utf8")) > MAX_GROUP_BYTES:
            raise UsageError(tr("输入内容太长。", "Input is too long."))
        return result
    raw = sys.stdin.buffer.read(MAX_GROUP_BYTES + 1)
    if len(raw) > MAX_GROUP_BYTES:
        raise UsageError(tr("输入不能超过 512 KiB。", "Input cannot exceed 512 KiB."))
    return raw.decode("utf-8-sig")


def parse_group(raw):
    try:
        value = _json.loads(raw)
    except (ValueError, RecursionError) as e:
        raise UsageError(
            tr(
                "方案格式错误。请使用命令中心导出的 JSON。",
                "Invalid plan. Use a JSON file exported from the command center.",
            )
        ) from e
    if (
        not isinstance(value, dict)
        or value.get("format") != "ktool/2"
        or not isinstance(value.get("commands"), list)
    ):
        raise UsageError(tr("不是 KTOOL 2.x 命令方案。", "Expected a KTOOL 2.x command plan."))
    return value["commands"]


def save_group(rows):
    if not 1 <= len(rows) <= MAX_GROUP:
        raise UsageError(
            tr("每次可保存 1 到 32 条命令。", "Save between 1 and 32 commands at a time.")
        )
    ensure_dir(SCRIPTS)
    existing = {p.stem.lower() for p in SCRIPTS.iterdir() if p.suffix.lower() in (".sh", ".py")}
    planned = []
    total = 0
    for i, r in enumerate(rows, 1):
        if not isinstance(r, dict) or not all(
            isinstance(r.get(k), str) for k in ("name", "lang", "code")
        ):
            raise UsageError(tr(f"第 {i} 条格式有误。", f"Command {i} has an invalid format."))
        name, lang, body = r["name"], r["lang"], r["code"].replace("\r\n", "\n").replace("\r", "\n")
        if not valid(name) or lang not in ("sh", "py"):
            raise UsageError(
                tr(
                    f"第 {i} 条名称或语言无效。请用小写英文名和 sh 或 py。",
                    f"Command {i} has an invalid name or language. Use a lowercase name and sh or py.",
                )
            )
        if name in existing:
            raise UsageError(
                tr(
                    f"{name} 已存在或组内重名。未写入任何脚本，请修改名称。",
                    f"{name} already exists or is duplicated in this group. No scripts were written. Choose a different name.",
                )
            )
        existing.add(name)
        if not body.strip() or any(
            (ord(c) < 32 and c not in "\n\t") or 127 <= ord(c) <= 159 for c in body
        ):
            raise UsageError(
                tr(
                    f"第 {i} 条为空或包含控制字符。",
                    f"Command {i} is empty or contains control characters.",
                )
            )
        n = len(body.encode("utf8"))
        total += n
        if n > MAX_CODE or total > MAX_GROUP_BYTES:
            raise UsageError(
                tr(
                    "每条最多 64 KiB，整组最多 512 KiB。",
                    "Maximum size is 64 KiB per command and 512 KiB per group.",
                )
            )
        if lang == "sh" and not body.startswith("#!"):
            body = "#!/usr/bin/env bash\n" + body
        if not body.endswith("\n"):
            body += "\n"
        planned.append((SCRIPTS / (name + "." + lang), body))
    if shutil.disk_usage(ROOT).free < total + 8192 * len(planned):
        raise UsageError(tr("工具盘剩余空间不够。", "Insufficient free space on the tools drive."))
    completed = []
    for p, body in planned:
        try:
            save_new(p, body)
        except OSError as e:
            raise UsageError(
                tr("写入中断。已保存 ", "Write interrupted. Saved ")
                + str(len(completed))
                + tr(" 条，请用 k list 核对。", " command(s). Check k list.")
            ) from e
        completed.append(p)
    print(
        tr(
            f"已保存 {len(completed)} 条命令，尚未执行。",
            f"Saved {len(completed)} "
            + ("command" if len(completed) == 1 else "commands")
            + ". Nothing has been run.",
        )
    )
    for file in completed:
        print(f"  k {file.stem}    ·    k show {file.stem}")
    if len(completed) > 1:
        print(tr("按顺序运行  ", "Run in order  ") + " && ".join("k " + p.stem for p in completed))


def inbox():
    # Require a user-mounted, read-only volume with the expected label.
    candidates = []
    for root in (Path("/media"), Path("/run/media")):
        if not root.is_dir():
            continue
        for folder in (root / "KTOOL_IN", *root.glob("*/KTOOL_IN")):
            if (
                folder.is_symlink()
                or not folder.is_mount()
                or not os.statvfs(folder).f_flag & os.ST_RDONLY
            ):
                continue
            for p in folder.iterdir():
                if p.name.lower() == "plan.kt2" and p.is_file() and not p.is_symlink():
                    candidates.append(p.resolve())
    if len(set(candidates)) != 1:
        raise UsageError(
            tr(
                "请先在 Kali 文件管理器中点击 KTOOL_IN 只读传入盘，再输入 k inbox。也可用 k batch 文件路径。",
                "Open the read-only KTOOL_IN drive in the Kali file manager, then type k inbox. You can also use k batch FILE.",
            )
        )
    return multi("batch", [str(candidates[0])])


def multi(key, args):
    if key == "inbox":
        if args:
            raise UsageError(tr("用法  k inbox", "Usage  k inbox"))
        return inbox()
    if key == "save":
        if len(args) > 2:
            raise UsageError(tr("用法  k save 名称 [sh 或 py]", "Usage  k save NAME [sh or py]"))
        name = get_name(args)
        lang = args[1] if len(args) == 2 else "sh"
        if lang not in ("py", "sh"):
            raise UsageError(tr("脚本类型可用 py 或 sh。", "Use py or sh for the script type."))
        if find_script(name):
            raise UsageError(
                tr(
                    "该名称已存在。请先改名或用 k edit 编辑。",
                    "This name already exists. Pick another name or use k edit to change it.",
                )
            )
        save_group([dict(name=name, lang=lang, code=read_input())])
    else:
        if len(args) > 1:
            raise UsageError(tr("用法  k batch 方案.json", "Usage  k batch PLAN.json"))
        if args:
            f = Path(args[0])
            if f.is_symlink() or not f.is_file() or f.stat().st_size > MAX_GROUP_BYTES:
                raise UsageError(
                    tr(
                        "请选择不超过 512 KiB 的本地 JSON 文件。",
                        "Choose a local JSON file no larger than 512 KiB.",
                    )
                )
            with f.open("rb") as file:
                raw = file.read(MAX_GROUP_BYTES + 1)
            if len(raw) > MAX_GROUP_BYTES:
                raise UsageError(tr("文件过大。", "File too large."))
            content = raw.decode("utf-8-sig")
        else:
            content = read_input()
        save_group(parse_group(content))
    return 0


def dispatch(argv):
    global language
    key, *args = argv
    if key == "--lang":
        if not args:
            print(tr("当前语言  中文", "Current language  English"))
            print("中文  k --lang zh   /   English  k --lang en")
            return 0
        if args[0] not in LANGUAGES:
            raise UsageError(
                tr("用法  k --lang zh 或 k --lang en", "Usage  k --lang zh or k --lang en")
            )
        if len(args) == 1:
            set_language(args[0])
            return 0
        if args[1] == "--lang":
            raise UsageError(tr("请只指定一次语言。", "Select one language per command."))
        previous = language
        language = args[0]
        try:
            return menu() if args[1:] == ["menu"] else handle(args[1:])
        finally:
            language = previous
    if key == "--intro":
        intro()
    elif key in ("-h", "--help", "help"):
        print_help()
    elif key in ("save", "batch", "inbox"):
        return multi(key, args)
    elif key in EXTRA or key in ("version", "--version"):
        return extra("version" if key == "--version" else key, args)
    elif key in ("sys", "ip", "net", "disk", "usb"):
        return info(key)
    elif key in ("note", "notes"):
        note(args, read=key == "notes")
    elif key == "list":
        list_scripts()
    elif key in ("add", "py", "sh", "edit", "show", "run"):
        return scripts(key, args)
    elif key == "open":
        return call("xdg-open", str(ROOT))
    elif key == "guide":
        return call("xdg-open", (ROOT / "START.html").as_uri() + "#" + language)
    else:
        return scripts("run", argv)
    return 0


def handle(argv):
    try:
        return dispatch(argv)
    except (OSError, UsageError, UnicodeError) as exc:
        print(tr("提示", "Notice"), exc, file=sys.stderr)
        return 1


def menu():
    import shlex

    while True:
        new_menu()
        command = input(tr("选择 > ", "Choose > ")).strip()
        if "\n" in command or "<<" in command or "&&" in command:
            print(
                tr(
                    "请先输入 0 退出菜单，再在普通终端粘贴整段命令。",
                    "Enter 0 to exit the menu first, then paste the complete command at the shell prompt.",
                )
            )
            continue
        if command in ("", "0", "q", "quit", "exit"):
            return 0
        try:
            args = shlex.split(command)
        except ValueError:
            print(tr("请检查引号是否配对。", "Check that your quotes are paired."))
            continue
        if args[:1] == ["k"]:
            args = args[1:]
        if not args:
            continue
        if args == ["26"]:
            handle(["--lang", tr("en", "zh")])
            continue
        if args[0].isdecimal():
            key = CHOICES.get(int(args[0])) if len(args[0]) <= 2 else None
            if not key:
                print(tr("请输入 0 到 26 之间的数字。", "Enter a number from 0 to 26."))
                continue
            args[0] = key
        handle(args)


if __name__ == "__main__":
    try:
        args = sys.argv[1:]
        sys.exit(menu() if not args or args == ["menu"] else handle(args))
    except (EOFError, KeyboardInterrupt):
        print(tr("\n已退出。", "\nExited."))
        sys.exit(0)
