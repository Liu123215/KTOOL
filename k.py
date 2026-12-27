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
HELP = """KTOOL 2.0  /  随身命令
  k                打开中文菜单         k help          查用法
  k sys            系统、CPU 和内存     k ip            地址、连接和路由
  k disk           磁盘、分区和挂载点   k usb           USB 设备与工具盘空间
  k note 买电池    追加一条笔记         k notes         读最近 20 条笔记
  k add today      快速保存 Bash 命令   k today         运行自己存的命令
  k py demo        写 Python 脚本       k sh task       写 Bash 脚本
  k list           列出可用脚本         k show demo     先看源码
  k edit demo      修改脚本             k run demo      运行，也可用 k demo
  k open           打开工具文件夹       k guide         打开离线命令卡
示例   k hello   /   k now   /   k count 'Hello 123'
脚本保存在 scripts，笔记保存在 notes。自定义脚本会以你的权限运行。
只运行自己信任的代码。新的终端需再次用 source ./go 启用。"""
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
TEMPLATE = {
    "py": '# 在这里写 Python，保存后回到终端运行。\nprint("Hello, Kali!")\n',
    "sh": '#!/usr/bin/env bash\n# 在这里写 Bash 命令，每行一条。\necho "Hello, Kali!"\n',
}


class UsageError(Exception):
    pass


def safe_text(value):
    """打印用户的文件时，避免把控制字符交给终端解释。"""
    return "".join(c if c.isprintable() or c in "\n\t" else repr(c)[1:-1] for c in value)


def call(*cmd):
    if not shutil.which(cmd[0]):
        print("找不到命令", cmd[0], "，请在 Kali Live 中运行。")
        return 127
    sys.stdout.flush()
    return subprocess.run(cmd, check=False).returncode


def info(key):
    if key == "sys":
        print("系统  ", platform.platform())
        print("Python", platform.python_version())
        if Path("/proc/cpuinfo").exists():
            for line in Path("/proc/cpuinfo").read_text(errors="replace").splitlines():
                if line.startswith("model name"):
                    print("CPU   ", line.partition(":")[2].strip())
                    break
        print("逻辑处理器", os.cpu_count() or "未知")
        call("uptime")
        return call("free", "-h")
    if key in ("ip", "net"):
        print("本机接口和 IP 地址")
        rc = call("ip", "-brief", "address")
        print("\n默认路由")
        call("ip", "route", "show", "default")
        call("ip", "-6", "route", "show", "default")
        if shutil.which("nmcli") and Path("/run/dbus/system_bus_socket").exists():
            print("\n网络连接")
            call("nmcli", "--wait", "3", "-f", "DEVICE,TYPE,STATE,CONNECTION", "device", "status")
        return rc
    if key == "disk":
        return call("lsblk", "-e", "7", "-o", "NAME,SIZE,TYPE,FSTYPE,LABEL,TRAN,MOUNTPOINTS")
    print("工具目录", ROOT)
    usage = shutil.disk_usage(ROOT)
    print(f"可用 {usage.free / 2**20:.1f} MiB  /  共 {usage.total / 2**20:.1f} MiB")
    print("USB 设备")
    return call("lsusb")


def ensure_dir(folder):
    if not ROOT.is_dir():
        raise UsageError("请先重新挂载 KTOOLS。")
    if folder.is_symlink():
        raise UsageError("工具目录不能是符号链接。")
    folder.mkdir(exist_ok=True)


def valid(name):
    return NAME.fullmatch(name) and name not in RESERVED


def get_name(args):
    name = args[0] if args else input("脚本名（例如 demo，不用写扩展名）> ").strip()
    if not valid(name):
        raise UsageError(
            "请用小写字母开头，最多 32 位，可含数字、下划线和连字符。请避开内置命令名。"
        )
    return name


def find_script(name):
    ensure_dir(SCRIPTS)
    files = [SCRIPTS / (name + ext) for ext in (".py", ".sh")]
    if any(p.is_symlink() for p in files):
        raise UsageError("不运行符号链接。")
    found = [p for p in files if p.is_file()]
    if len(found) > 1:
        raise UsageError("有同名的 .py 和 .sh 文件，请在 scripts 中给其中一个改名。")
    return found[0] if found else None


def list_scripts():
    ensure_dir(SCRIPTS)
    files = sorted(
        p
        for p in SCRIPTS.iterdir()
        if p.is_file() and not p.is_symlink() and valid(p.stem) and p.suffix in (".py", ".sh")
    )
    print("文件夹", SCRIPTS)
    for file in files:
        print(f"  k {file.stem:<19}  {file.name}")
    if not files:
        print("试试 k py demo 或 k sh task 来写第一个脚本。")
    print("查看用 k show 名字，修改用 k edit 名字。")


def save_new(file, source):
    with file.open("x", encoding="utf-8", newline="\n") as stream:
        stream.write(source)
        stream.flush()
        os.fsync(stream.fileno())


def note(args, read=False):
    path = NOTES / "notes.txt"
    if NOTES.is_symlink() or path.is_symlink():
        raise UsageError("笔记路径不能是符号链接。")
    if read:
        if not path.is_file() or not path.stat().st_size:
            print("暂无笔记。输入 k note 写一条。")
            return
        with path.open(encoding="utf-8-sig", errors="replace") as stream:
            print(safe_text("".join(deque(stream, 20))).rstrip())
        print("全部笔记", path)
        return
    text = (" ".join(args) if args else input("输入笔记，回车保存，留空取消 > ")).strip()
    if not text:
        print("已取消。")
        return
    ensure_dir(NOTES)
    with path.open("a", encoding="utf-8", newline="\n") as stream:
        stream.write(
            datetime.now().strftime("[%Y-%m-%d %H:%M] ") + " ".join(text.splitlines()) + "\n"
        )
        stream.flush()
        os.fsync(stream.fileno())
    print("已保存到", path)


def scripts(op, args):
    if op in ("edit", "run", "show") and not args:
        list_scripts()
    name = get_name(args)
    file = find_script(name)
    if op == "add":
        if file:
            raise UsageError(f"{file.name} 已存在。请用 k edit {name} 修改。")
        if len(args) > 2:
            raise UsageError(f"请只输入 k add {name}，等出现提示后再粘贴一行命令。")
        line = (
            args[1]
            if len(args) == 2
            else input("粘贴 Bash 命令（多行也可使用 k save），回车只保存 > ")
        )
        line = line.rstrip("\r\n")
        if not line.strip():
            print("已取消。")
            return 0
        save_group([dict(name=name, lang="sh", code=line)])
        return 0
    if op in ("py", "sh", "edit"):
        if len(args) > 1:
            raise UsageError(f"用法  k {op} 脚本名")
        if file and op != "edit" and file.suffix != "." + op:
            raise UsageError(f"已有 {file.name}。用 k edit {name} 修改，或选择新名字。")
        if not file and op == "edit":
            raise UsageError("找不到这个脚本。输入 k list 查看，或用 k py demo 新建。")
        if not shutil.which("nano"):
            raise UsageError("找不到 nano。可以直接用文本编辑器打开 scripts 里的文件。")
        if not file:
            file = SCRIPTS / (name + "." + op)
            save_new(file, TEMPLATE[op])
        rc = call("nano", "-l", "--", str(file))
        if rc == 0:
            print(f"已退出编辑器。输入 k show {name} 查看，k {name} 运行。")
        return rc
    if not file:
        raise UsageError("找不到该命令或脚本。用 k list 看脚本，k help 看用法。")
    if op == "show":
        print(file.name)
        print(safe_text(file.read_text(encoding="utf-8-sig", errors="replace")).rstrip())
        return 0
    # 参数逐个传递，避免将脚本名或程序参数拼成 shell 命令。
    if file.suffix == ".py":
        command = [sys.executable, "-B", str(file)]
    else:
        if not shutil.which("bash"):
            raise UsageError("没有找到 bash。")
        command = ["bash", "--", str(file)]
    sys.stdout.flush()
    return subprocess.run([*command, *args[1:]], cwd=SCRIPTS, check=False).returncode


# KTOOL 2.0 — the number keys from the first version stay unchanged.
VERSION = "2.0.0"
EXTRA = ["ui", "health", "space", "power", "find", "backup", "mem", "time"]
CHOICES.update(dict(enumerate(EXTRA, 16)))
RESERVED.update(EXTRA + ["version"])
HELP += """
  k ui             图形命令中心         k health        本机概览
  k space          各磁盘可用空间       k power         电池与供电
  k mem            内存占用             k time          日期与时区
  k find 关键词    搜索脚本名           k backup        打包脚本与笔记
  k version        查看版本             k guide         离线命令卡
图形模式下，终端按 Ctrl + C 可停止本机会话。备份保存在工具盘的 backups 目录。"""


def pretty_bytes(n):
    f = float(n)
    for u in ("B", "KiB", "MiB", "GiB", "TiB"):
        if f < 1024 or u == "TiB":
            return f"{f:.1f} {u}"
        f /= 1024


def health():
    print("KTOOL  " + VERSION + "   /   本机概览")
    print("主机     " + safe_text(platform.node()))
    print("内核     " + safe_text(platform.release()) + " · " + platform.machine())
    print("处理器   " + str(os.cpu_count() or "未知") + " 个逻辑核心")
    if Path("/proc/meminfo").is_file():
        mem = {
            line.split(":")[0]: int(line.split()[1]) * 1024
            for line in Path("/proc/meminfo").read_text().splitlines()
            if "kB" in line
        }
        print(
            "可用内存 " + pretty_bytes(mem["MemAvailable"]) + " / " + pretty_bytes(mem["MemTotal"])
        )
    if Path("/proc/uptime").is_file():
        mins = int(float(Path("/proc/uptime").read_text().split()[0]) // 60)
        print(f"已运行   {mins // 60} 小时 {mins % 60} 分钟")
    for title, part in (("工具盘   ", ROOT), ("根目录   ", Path(ROOT.anchor))):
        u = shutil.disk_usage(part)
        print(f"{title}剩余 {pretty_bytes(u.free)} / {pretty_bytes(u.total)}")
    print("本地时间 " + datetime.now().astimezone().strftime("%Y-%m-%d %H:%M:%S %Z"))
    print("工具目录 " + safe_text(str(ROOT)))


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
                "Charging": "充电中",
                "Discharging": "使用电池",
                "Full": "已充满",
                "Not charging": "未充电",
            }.get(state, state)
            val = field("capacity")
            print(safe_text(supply.name + "  " + (val + "%" if val else "") + "  " + state))
            found = True
        elif kind in ("Mains", "USB", "USB_C") and field("online"):
            print(
                safe_text(
                    supply.name + "  " + ("已接电源" if field("online") == "1" else "未接电源")
                )
            )
            found = True
    if not found:
        print("当前系统未报告电池或电源信息。窗口版 Kali 通常无法读取 Windows 的电池。")


def backup():
    import zipfile

    folder = ROOT / "backups"
    if folder.is_symlink() or not ROOT.is_dir():
        raise UsageError("工具盘备份路径不可用。")
    files = []
    for base in (SCRIPTS, NOTES):
        if base.is_symlink():
            raise UsageError("请移除笔记或脚本目录的符号链接后再备份。")
        if base.exists():
            for d, ds, ns in os.walk(
                base, followlinks=False, onerror=lambda e: (_ for _ in ()).throw(e)
            ):
                if any((Path(d) / n).is_symlink() for n in ds + ns):
                    raise UsageError("发现符号链接，请先检查备份目录。")
                for n in ns:
                    f = Path(d) / n
                    if not f.is_file() or "\\" in n or ":" in n:
                        raise UsageError("发现特殊文件或不兼容的文件名，请先检查。")
                    files.append(f)
    if not files:
        raise UsageError("暂时没有可备份的脚本或笔记。")
    if sum(p.stat().st_size for p in files) + 1048576 >= shutil.disk_usage(ROOT).free:
        raise UsageError("工具盘空间不足，请先将旧备份复制到其他磁盘。")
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
            raise UsageError("备份未完成。原文件未改动。" + str(e)) from e
    with zipfile.ZipFile(dest, "r") as z:
        if z.testzip() is not None or len(z.namelist()) != len(files):
            raise UsageError("备份校验失败，原文件未改动。")
    print(f"已打包并校验 {len(files)} 个文件。")
    print(safe_text(str(dest)))
    print("同盘备份未加密。请另存到其他磁盘，防止工具盘丢失。")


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
        term = (" ".join(args) if args else input("要查找的脚本名 > ")).strip().casefold()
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
            print("没有找到匹配的脚本。可用 k list 查看全部。")
    elif key == "ui":
        return serve_ui(args)
    return 0


def new_menu():
    color = (
        sys.stdout.isatty() and "NO_COLOR" not in os.environ and os.environ.get("TERM") != "dumb"
    )

    def tint(text, code):
        return f"\033[{code}m{text}\033[0m" if color else text

    compact = shutil.get_terminal_size((80, 25)).columns < 58
    print("\n" + tint("  >_ KTOOL  2.0", "1;96") + "    Kali Live  /  随身工具")
    print(tint("  16  图形命令中心   ", "1;95") + "k ui     " + tint("17  本机概览", "1;92"))
    labels = [
        "系统信息",
        "网络状态",
        "磁盘分区",
        "USB 设备",
        "写入笔记",
        "最近笔记",
        "写 Python",
        "写 Bash",
        "新建命令",
        "所有脚本",
        "运行脚本",
        "修改脚本",
        "查看源码",
        "打开目录",
        "离线卡片",
        "图形界面",
        "本机概览",
        "磁盘用量",
        "电池供电",
        "查找脚本",
        "备份笔记与脚本",
        "内存用量",
        "日期时区",
        "多行程序",
        "批量保存",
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
            + tint("k " + CHOICES[i], "90")
        )

    for title, numbers in (
        ("本机状态", [1, 2, 3, 4, 18, 19, 22, 23]),
        ("脚本与命令", [7, 8, 9, 10, 11, 12, 13, 20, 24, 25]),
        ("笔记与工具", [5, 6, 14, 15, 21]),
    ):
        print(tint("  ── " + title + " ──", "1;94"))
        for i in range(0, len(numbers), 1 if compact else 2):
            chunk = numbers[i : i + (1 if compact else 2)]
            print("  " + "     ".join(entry(x) for x in chunk))
    print("  0 退出菜单  ·  可直接输入命令，例如 k hello")


def serve_ui(args):
    import webbrowser, threading, secrets, time, json, hmac
    from http.server import HTTPServer, BaseHTTPRequestHandler

    if args not in ([], ["--no-browser"]):
        raise UsageError("用法  k ui")
    if sys.platform != "linux" and "--no-browser" not in args:
        print("Windows 下请直接打开 START.html。图形查询在 Kali 中使用。")
        return 0
    page = ROOT / "START.html"
    if page.is_symlink() or not page.is_file():
        raise UsageError("找不到 START.html，请在 KTOOLS 目录检查工具文件。")
    body = page.read_bytes()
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
            active[0] = time.monotonic()
            try:
                env = os.environ.copy()
                env["PATH"] = "/usr/sbin:/usr/bin:/sbin:/bin"
                env["LC_ALL"] = "C.UTF-8"
                result = subprocess.run(
                    [sys.executable, "-I", "-B", str(ROOT / "k.py"), key],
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
                value = {"ok": False, "output": "查询没有完成。可在终端手动运行这条命令。"}
            self.respond(200, json.dumps(value, ensure_ascii=False).encode("utf8"))

    with HTTPServer(("127.0.0.1", 0), Local) as server:
        host = "127.0.0.1:" + str(server.server_port)
        origin = "http://" + host
        address = origin + "/#kt=" + token
        server.timeout = 1
        print("KTOOL 2.0 已启用。只在本机查看，按 Ctrl + C 停止。")
        print("20 分钟没有查询将自动结束。请勿分享本次会话链接。")
        print(address, flush=True)
        if not args:
            threading.Thread(target=webbrowser.open, args=(address,), daemon=True).start()
        while time.monotonic() - active[0] < 1200:
            server.handle_request()
        print("图形查询已结束，可重新输入 k ui。")
    return 0


# Readable here-documents preserve multiline code without evaluating it.
import json as _json

MAX_GROUP = 32
MAX_CODE = 65536
MAX_GROUP_BYTES = 524288
CHOICES[24] = "save"
CHOICES[25] = "batch"
RESERVED.update(("save", "batch", "ui", "version", "backup", "inbox"))
HELP += """
  k save report       粘贴多行 Bash，单独一行 ::end 结束
  k save example py   保留 Python 缩进，单独一行 ::end 结束
  k batch plan.json   导入一组命令，最多 32 条。也可从标准输入读取。
  k inbox             从已挂载的 KTOOL_IN 只读传入盘保存命令
  k a && k b          在终端中依次运行两个脚本，前一条成功后继续
保存和导入不会执行程序。若名称有冲突，请先换名或用 k edit 编辑。"""


def read_input():
    if sys.stdin.isatty():
        print("粘贴内容，独占一行的 ::end 表示结束。Ctrl + C 取消。")
        data = []
        total = 0
        while True:
            line = input()
            parts = line.split("\n")
            if "::end" in parts:
                stop = parts.index("::end")
                if any(s.strip() for s in parts[stop + 1 :]):
                    raise UsageError("结束标记后还有内容，已取消。请检查粘贴的文本。")
                data.extend(parts[:stop])
                break
            total += len(line.encode("utf-8")) + 1
            if total > MAX_GROUP_BYTES:
                raise UsageError("输入内容太长。")
            data.append(line)
        result = "\n".join(data)
        if len(result.encode("utf8")) > MAX_GROUP_BYTES:
            raise UsageError("输入内容太长。")
        return result
    raw = sys.stdin.buffer.read(MAX_GROUP_BYTES + 1)
    if len(raw) > MAX_GROUP_BYTES:
        raise UsageError("输入不能超过 512 KiB。")
    return raw.decode("utf-8-sig")


def parse_group(raw):
    try:
        value = _json.loads(raw)
    except (ValueError, RecursionError) as e:
        raise UsageError("方案格式错误。请使用命令中心导出的 JSON。") from e
    if (
        not isinstance(value, dict)
        or value.get("format") != "ktool/2"
        or not isinstance(value.get("commands"), list)
    ):
        raise UsageError("不是 KTOOL 2.0 命令方案。")
    return value["commands"]


def save_group(rows):
    if not 1 <= len(rows) <= MAX_GROUP:
        raise UsageError("每次可保存 1 到 32 条命令。")
    ensure_dir(SCRIPTS)
    existing = {p.stem.lower() for p in SCRIPTS.iterdir() if p.suffix.lower() in (".sh", ".py")}
    planned = []
    total = 0
    for i, r in enumerate(rows, 1):
        if not isinstance(r, dict) or not all(
            isinstance(r.get(k), str) for k in ("name", "lang", "code")
        ):
            raise UsageError(f"第 {i} 条格式有误。")
        name, lang, body = r["name"], r["lang"], r["code"].replace("\r\n", "\n").replace("\r", "\n")
        if not valid(name) or lang not in ("sh", "py"):
            raise UsageError(f"第 {i} 条名称或语言无效。请用小写英文名和 sh 或 py。")
        if name in existing:
            raise UsageError(f"{name} 已存在或组内重名。未写入任何脚本，请修改名称。")
        existing.add(name)
        if not body.strip() or any(
            (ord(c) < 32 and c not in "\n\t") or 127 <= ord(c) <= 159 for c in body
        ):
            raise UsageError(f"第 {i} 条为空或包含控制字符。")
        n = len(body.encode("utf8"))
        total += n
        if n > MAX_CODE or total > MAX_GROUP_BYTES:
            raise UsageError("每条最多 64 KiB，整组最多 512 KiB。")
        if lang == "sh" and not body.startswith("#!"):
            body = "#!/usr/bin/env bash\n" + body
        if not body.endswith("\n"):
            body += "\n"
        planned.append((SCRIPTS / (name + "." + lang), body))
    if shutil.disk_usage(ROOT).free < total + 8192 * len(planned):
        raise UsageError("工具盘剩余空间不够。")
    completed = []
    for p, body in planned:
        try:
            save_new(p, body)
        except OSError as e:
            raise UsageError(
                "写入中断。已保存 " + str(len(completed)) + " 条，请用 k list 核对。"
            ) from e
        completed.append(p)
    print(f"已保存 {len(completed)} 条命令，尚未执行。")
    for file in completed:
        print(f"  k {file.stem}    ·    k show {file.stem}")
    if len(completed) > 1:
        print("按顺序运行  " + " && ".join("k " + p.stem for p in completed))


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
            "请先在 Kali 文件管理器中点击 KTOOL_IN 只读传入盘，再输入 k inbox。也可用 k batch 文件路径。"
        )
    return multi("batch", [str(candidates[0])])


def multi(key, args):
    if key == "inbox":
        if args:
            raise UsageError("用法  k inbox")
        return inbox()
    if key == "save":
        if len(args) > 2:
            raise UsageError("用法  k save 名称 [sh 或 py]")
        name = get_name(args)
        lang = args[1] if len(args) == 2 else "sh"
        if lang not in ("py", "sh"):
            raise UsageError("脚本类型可用 py 或 sh。")
        if find_script(name):
            raise UsageError("该名称已存在。请先改名或用 k edit 编辑。")
        save_group([dict(name=name, lang=lang, code=read_input())])
    else:
        if len(args) > 1:
            raise UsageError("用法  k batch 方案.json")
        if args:
            f = Path(args[0])
            if f.is_symlink() or not f.is_file() or f.stat().st_size > MAX_GROUP_BYTES:
                raise UsageError("请选择不超过 512 KiB 的本地 JSON 文件。")
            with f.open("rb") as file:
                raw = file.read(MAX_GROUP_BYTES + 1)
            if len(raw) > MAX_GROUP_BYTES:
                raise UsageError("文件过大。")
            content = raw.decode("utf-8-sig")
        else:
            content = read_input()
        save_group(parse_group(content))
    return 0


def dispatch(argv):
    key, *args = argv
    if key in ("-h", "--help", "help"):
        print(HELP)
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
        return call("xdg-open", str(ROOT / "START.html"))
    else:
        return scripts("run", argv)
    return 0


def handle(argv):
    try:
        return dispatch(argv)
    except (OSError, UsageError, UnicodeError) as exc:
        print("提示", exc, file=sys.stderr)
        return 1


def menu():
    import shlex

    while True:
        new_menu()
        command = input("选择 > ").strip()
        if "\n" in command or "<<" in command or "&&" in command:
            print("请先输入 0 退出菜单，再在普通终端粘贴整段命令。")
            continue
        if command in ("", "0", "q", "quit", "exit"):
            return 0
        try:
            args = shlex.split(command)
        except ValueError:
            print("请检查引号是否配对。")
            continue
        if args[:1] == ["k"]:
            args = args[1:]
        if not args:
            continue
        if args[0].isdecimal():
            key = CHOICES.get(int(args[0])) if len(args[0]) <= 2 else None
            if not key:
                print("请输入 0 到 25 之间的数字。")
                continue
            args[0] = key
        handle(args)


if __name__ == "__main__":
    try:
        args = sys.argv[1:]
        sys.exit(menu() if not args or args == ["menu"] else handle(args))
    except (EOFError, KeyboardInterrupt):
        print("\n已退出。")
        sys.exit(0)
