# KTOOL 2.1 · Kali Live 中英文随身工具

**简体中文 | [English](README.en.md)**

把常用的多行 Bash 或 Python 程序保存为短命令。比如用 `k daily` 查看日期与磁盘余量，用 `k greet` 运行一段问候程序。两条命令可以一起编写、一次保存，也能各自修改和运行。

**[下载源码 ZIP](https://github.com/Liu123215/KTOOL/archive/refs/heads/main.zip)** · [使用说明](先读我.txt) · [Windows 传入方案](windows/README.md) · [测试说明](docs/verification.md) · [MIT 许可证](LICENSE)

![快捷命令编辑器中一条 Bash 和一条 Python 命令，右侧为整组保存和运行预览](docs/shortcuts.jpg)

## 切换中文和英文

双击 `START.html`，用页顶的 **中文 / English** 切换。命令卡、快捷命令编辑器、模板、指南和查询详情都会跟着切换。两种界面都能用中文或英文搜索。你写过的代码、导入的脚本、命令顺序和收藏保持原样。

| 在 Kali 中启用后输入 | 作用 |
| --- | --- |
| `k --lang en` | 记住英文，菜单、提示和帮助改用英文 |
| `k --lang zh` | 记住中文 |
| `k --lang` | 查看终端当前语言 |
| `k --lang en help` | 临时查看英文帮助，保留原来的偏好 |
| `k` 后输入 `26` | 在菜单内直接切换语言，原来的 1–25 项不变 |

浏览器允许本地存储时，网页会在当前地址记住选择。要保存草稿，请另点「保存到本页」或「导出方案」。终端只在明确选择时写入当前用户的 `$XDG_CONFIG_HOME/ktool/language`，未指定配置目录时用 `~/.config/ktool/language`。普通 Live 系统重启后可能丢失偏好。已有名为 `lang` 的脚本仍能用 `k lang` 运行。

`k ui` 和 `k guide` 启动时沿用终端语言。切换语言后，在详情里点「刷新结果」才会重新读取状态。脚本输出、笔记、系统原始数据及命令名保持原文。方案继续使用 `ktool/2` 格式，可以和 2.0 交换 JSON 文件。

## 第一次使用

1. 下载并完整解压项目。将解压后的文件夹放到可写的位置，需要保留数据时可使用可写工具盘。
2. 双击 `START.html` 打开离线命令中心。Windows 可以直接浏览、编写并导出，无需安装运行环境。
3. 在 Kali 中打开包含 `go` 和 `k.py` 的目录，右键选择「在此打开终端」。在 Bash 或 Zsh 中执行下面两行。

```sh
source ./go
k health
```

`source ./go` 只在当前终端定义 `k`，新开终端需要重新启用。输入 `k` 打开数字菜单，输入 `0` 返回普通终端。快捷命令由 Python 3.10 或更高版本及 Linux 常用工具支持，核心功能不需要安装第三方 Python 包。

## 把多行代码变成短命令

在「快捷命令」中给脚本起名，选择 Bash 或 Python，按回车换行。用「添加命令」继续编写下一条，也可从 6 个模板中选择。每组最多 32 条，可排序、复制为新命令或移除。

- **保存一条**时，点击相应编辑框下方的「复制本条保存命令」。
- **保存一组**时，点击「复制整组保存命令」。用 `Ctrl + Shift + V` 粘贴到已启用 KTOOL 的普通终端，核对后按回车。保存不会运行代码。
- **先看再运行**。用 `k list` 查看清单，`k show daily` 查看内容，`k edit daily` 修改。保存成功后输入 `k daily`，或用 `k daily && k greet` 依次运行。第一条返回失败时，第二条不会运行。

也可以跳过网页，直接在普通终端保存一段程序。

```sh
k save daily sh <<'KTOOL_END'
echo '今天的系统概况'
date '+%Y-%m-%d %H:%M'
df -h /
KTOOL_END
```

```sh
k save greet py <<'KTOOL_END'
names = ["Kali", "朋友"]
for name in names:
    print(f"你好，{name}！")
KTOOL_END
```

没有现成代码块时，输入 `k save report` 或 `k save demo py`，按提示粘贴内容，最后单独输入一行 `::end`。每个脚本独立运行，工作目录是 `scripts/`。要共用变量或工作目录时，把步骤放在同一个脚本里。

## 离线命令中心

![深色主题下的命令中心，左侧是导航，主区域为快速启用和分类命令卡](docs/commands.jpg)

命令中心提供 32 张命令卡、分类、搜索、收藏、最近使用、卡片与列表视图及深浅主题。按 `/` 搜索，按 `Enter` 复制首条结果。

| 想做的事 | 在已启用的 Kali 终端输入 |
| --- | --- |
| 查看本机概况、系统信息、内存和时间 | `k health`、`k sys`、`k mem`、`k time` |
| 查看磁盘与设备 | `k disk`、`k space`、`k usb`、`k power` |
| 查看本机网络配置 | `k ip` |
| 打开图形查询或离线命令卡 | `k ui`、`k guide` |
| 检索和查看脚本 | `k list`、`k find he`、`k show hello` |
| 用 nano 新建或编辑 | `k sh task`、`k py demo`、`k edit demo` |
| 写一条笔记、阅读最近 20 条 | `k note`、`k notes` |
| 打包并校验笔记与脚本 | `k backup` |
| 打开工具目录、帮助、版本 | `k open`、`k help`、`k version` |

`k ui` 在本机回环地址开启临时会话。点击「查看」可获取九类预设的只读信息。它不接受自定义脚本、写入或导入请求。按 `Ctrl + C` 结束，连续 20 分钟没有查询也会退出。请勿分享会话链接。

## 方案、数据和隐私

- 「保存到本页」将当前方案记在浏览器中。换浏览器、清除数据或结束 Live 会话可能无法找回。需要带走时请点「导出方案」，在另一台设备导入 JSON 继续编辑。
- 在 Kali 中可以用 `k batch ktool-plan.json` 将方案保存到 `scripts/`。文件名以实际下载的名称为准。也可使用[可选的只读传入盘](windows/README.md)。
- 命令名以小写字母开头，最多 32 位，可含小写字母、数字、下划线和短横线。重名、无效名称和不合规的方案会在写入前被拒绝。单条代码最多 64 KiB，整份 JSON 最多 512 KiB。写入期间若发生设备故障，用 `k list` 核对已保存的文件。
- 脚本运行时拥有当前用户的权限。只运行自己读过并信任的代码。笔记、脚本、备份和导出的方案均为明文，请勿保存口令或密钥。同盘备份还应另存到其他磁盘。
- 升级时保留 `scripts/`、`notes/` 和 `backups/`。先备份，再复制新版 `go`、`k.py`、`START.html` 和 `先读我.txt`。已经修改过的同名示例也要保留。直接从旧版升级前，检查自定义名称是否和新版内置命令冲突。

## 修改和测试

编辑 `ui/` 下的 HTML、CSS、JavaScript 和 SVG 源文件后，执行下面的命令重新打包离线页面，再运行测试。

```sh
python3 ui/build.py
python3 ui/build.py --check
python3 -B -m unittest discover -s tests -v
```

如已装好 Node.js、Playwright 和 Chromium，还可以用 `node tests/ui_language.cjs` 做离线双语界面回归。可通过 `KTOOL_BROWSER` 指定现有 Chromium 系浏览器的可执行文件。使用工具本身不依赖这些测试组件。

测试在临时目录运行。提交前检查版本控制中的改动，尤其是仓库自带的三个示例脚本。项目仅分发工具源码、文档和示例。Kali 系统镜像、虚拟机运行环境及个人数据需自行准备。

## English / 英文文档

**[Read the complete English README →](README.en.md)**

KTOOL is a portable, bilingual command center (Chinese and English) for Kali Live. Open `START.html` offline to write and reorder multiline Bash and Python shortcuts, then paste the generated save block into a Bash or Zsh terminal after `source ./go`. Inspect scripts with `k show NAME` before running them. The optional local viewer only exposes predefined read-only checks. The project is distributed under the [MIT License](LICENSE).

