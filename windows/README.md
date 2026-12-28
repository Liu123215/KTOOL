# 从 Windows 向 Kali 窗口版传入命令

对于直接从 U 盘启动的 Kali，可以把导出的 JSON 放到一个 Kali 能访问的文件夹，启用 `k` 后用 `k batch 文件名.json` 导入。下面的可选入口供已有兼容 QEMU 窗口版的用户使用。

## 界面语言 / Interface language

双击启动器默认显示中文。运行 `pythonw.exe send_plan.pyw --lang en` 可以使用英文选择框和确认提示。用 `--lang zh` 选择中文。系统提供的按钮跟随 Windows 显示语言，传入的程序内容不会因为语言选择而改变。

For English prompts, run `pythonw.exe send_plan.pyw --lang en`. The optional helper expects an existing, trusted KaliVM runtime and a separate 1 GiB FAT32 tools image. Close Kali first, then select the runtime folder, tools copy and exported JSON plan. This starts an offline VM with the plan on a temporary read-only drive.

Open **KTOOL_IN** in Kali, then open a terminal in **KTOOLS**. Run `source ./go`, `k --lang en` and `k inbox` in order. Check `k list` and review scripts before running them. Use `--open-only` to start the VM without a plan. Native dialog buttons follow the Windows display language.

## 使用条件

- Windows、Python 3.10 或更新版本，以及随 Python 安装的 Tk 图形组件。
- 自行准备可信的运行目录，含 `engine/qemu-system-x86_64.exe`、`engine/share/`、`live.iso`、`vmlinuz` 和 `initrd.img`。适配 x86-64 的 Kali Live，启动参数按 Kali Live 2025.3 配置。使用 2 个虚拟 CPU 和 2304 MiB 内存。
- 单独的 1 GiB、无分区表、FAT32 格式的虚拟工具盘文件（扩展名为 `.img`），卷标 `KTOOLS`，根目录放有本项目的 `go`、`k.py`、`START.html` 和 `scripts/`。可使用已有兼容工具盘的**独立副本**，请保留原件。启动器拒绝使用运行目录中的原始 `tools.img`。
- 项目不附带系统镜像、工具盘镜像或 QEMU。没有上述环境时，仍然可以在浏览器离线编写，进入 Kali 后直接复制保存命令。

## 传入

1. 在 Windows 双击 `START.html`，打开「快捷命令」，编辑好方案后点「导出方案」。
2. 正常关掉之前的 Kali 窗口。双击 `send_plan.pyw`，依次选择运行目录、独立工具盘副本和刚导出的 JSON。如果入口已预先指定前两项，只用选 JSON。
3. 核对名称并确认启动。待 Kali 桌面出现后，双击 `KTOOL_IN` 挂载只读传入盘，再双击 `KTOOLS`。在 `KTOOLS` 空白处右键，选择「在此打开终端」。
4. 依次输入以下命令。

```sh
source ./go
k inbox
k list
```

查看保存结果后再运行。若脚本名为 `daily`，用 `k show daily` 查看内容，确认后运行 `k daily`。遇到重名会取消这整组保存，已有脚本保留。可以在网页更改冲突名称，或者在终端用 `k edit daily` 修改旧脚本。

## 传递内容和保存位置

只把方案里的名称、语言和代码写入临时只读盘 `KTOOL_IN` 的 `PLAN.KT2`。这份文件是 UTF-8 JSON。启用 `k` 后也可以用 `k batch` 加实际文件路径手动导入。

启动器不把 Windows 文件夹、剪贴板或实体磁盘接入虚拟机。它关闭本次虚拟机的外部网卡，把新脚本保存到独立的虚拟工具盘副本。正常关闭窗口版并等进程结束后，启动器会删除自己的临时传入盘，导出的原 JSON 仍在。若进程被强制结束，临时目录可能残留 `kt-in-*.img`。

用 `--open-only` 可以在不传入方案的情况下打开该工具盘。`--vm`、`--tools`、`--work` 和 `--downloads` 分别指定运行目录、工具盘副本、临时目录和文件选择器起始目录。启动器会检查副本是否已被占用。运行期间请勿同时挂载或编辑该文件。

首次启动可能需要几分钟。关机时请在 Kali 桌面正常选择 Shut Down。不要将脚本原文或方案放入不信任的共享目录。
