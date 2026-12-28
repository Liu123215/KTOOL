# KTOOL 2.1.0 验证记录 / Verification

本次验证使用隔离副本、临时目录和公开示例。Kali Live 2025.3 运行在 x86-64 虚拟机中，外部网卡关闭。本机查询只使用回环地址。没有检查其他设备或外部网络。

## 可重复的测试

在解压后的仓库根目录运行以下命令。

```sh
python3 ui/build.py --check
python3 -B -m unittest discover -s tests -v
```

Windows 可用 `py -3` 代替 `python3`。测试会在临时工作目录里创建示例副本，退出时清理。测试无需访问外部服务，也不会启动虚拟机。

| 验证项目 | 结果 |
| --- | --- |
| Kali Live 的 24 项自动测试 | 24 项通过，含两个符号链接用例 |
| Windows 的 24 项自动测试 | 22 项通过，跳过 2 项仅适用于 POSIX 的符号链接检查 |
| 构建一致性 | `ui/` 中的源文件能逐字节重建 `START.html` |
| 只读传入格式 | 校验 FAT12 两份分配表、只读文件属性、跨簇读取和 512 KiB 上限 |
| 内容保护 | 遇到重名、无效内容或过大的方案，预检查拒绝整组写入。重复备份会保留旧压缩包 |

### 双语回归

已安装 Node.js、Playwright 和 Chromium 的开发环境可以运行 `node tests/ui_language.cjs`。需要指定浏览器时，将 `KTOOL_BROWSER` 设为其可执行文件。此测试使用新的离线浏览器上下文，模拟本机查询返回值，不连接外部服务。

| 操作 | 核对结果 |
| --- | --- |
| 中英文互切 | 32 张卡片的详情和 6 个模板均可切换。分类、收藏、最近使用、主题、搜索词和打开的帮助项保留。用中文和英文都能搜到对应命令 |
| 两段未保存的代码 | 在 Bash 和 Python 混合方案中反复切换，脚本原文、选区、执行顺序和保存命令保持一致。两种界面导出的同一方案字节相同，能互相导入 |
| 语言偏好 | 浏览器刷新后保留选择。禁止存储时仍可临时切换。终端 `--lang` 可记住选择，也可只作用于单次命令，已有的 `lang` 脚本仍能运行 |
| 本机查看器 | 验证英文启动、详情切回中文、手动刷新、延迟响应和会话失效。切换本身不会触发查询 |
| 跨版本 | 相同中文示例生成的 JSON、保存与运行命令等 7 个测试文件与 2.0 输出逐字节相同。原有 32 条卡片指令和分类均保留 |

## 隔离环境中的补充验证

| 环节 | 观察到的结果 |
| --- | --- |
| 离线网页 | 中文回归覆盖 21 种视口宽度，英文回归覆盖 27 种视口宽度，范围从 320 到 1920 像素，包含 635 × 669 的窄窗口。浏览、分类、收藏、搜索、主题和最近使用正常 |
| 快捷命令 | 混合 Bash 和 Python，增删、排序、复制为新命令、单条和整组复制均通过。下载 JSON 后重新导入，脚本和顺序一致 |
| 手动复制 | 关闭剪贴板写入权限且浏览器复制接口不可用时，可从选中的文本框复制 |
| Bash 和 Zsh | 两种终端均验证了网页生成的单条、多条保存和顺序运行。保留了空行、引号、变量原文、与结束标记相似的文本及 Python 缩进 |
| 交互式粘贴 | 用中英文提示分别在伪终端输入 Python 和结束标记 `::end`，保存的程序和示例原文字节一致 |
| Kali 图形桌面 | 从文件管理器在 Firefox 打开 `START.html`，用英文界面改名并新增一行，切回中文后复制到 Zsh。四行脚本保存、单独运行和 `k inbox` 导入正常。`k guide` 随英文终端打开英文页面 |
| Windows 传入 | 从页面导出双命令方案，生成临时只读传入盘。Kali 以普通用户执行 `k inbox`，与直接导入 JSON 和网页保存得到相同脚本 |
| 数据完整性 | 三个原始示例脚本与测试前一致。临时目录里预置的脚本和笔记保持原样，备份可解压校验 |
| 本机页面 | 中文会话使用离线 HTML 原文，英文会话添加初始语言。两种语言分别验证了 8 项非网络查询。缺少会话凭据、来源不匹配和非预设操作被拒绝 |

## 验证范围

脚本示例只涉及输出文字、显示时间和读取本机状态。`k ip` 入口存在，本轮没有做真实网络测试。没有测试实体 U 盘启动、跨发行版兼容性或所有浏览器。浏览器本地存储随地址和浏览器配置而变化，长期保留方案请导出 JSON。批量保存会预检查全部项目，若发生断电或磁盘故障，请核对实际写入结果。


## English summary

- All 24 Python tests passed in an isolated Kali Live 2025.3 VM. Windows passed 22 and skipped the two POSIX-only symbolic link checks. Rebuilding the page reproduced the standalone HTML byte for byte.
- The offline browser suite covered 32 command dialogs, six templates, English and Chinese search, light and dark themes, browser storage restrictions and 27 viewport widths from 320 to 1920 pixels. The live viewer fixture in that suite is simulated. Separate tests used the real viewer over the loopback interface only.
- Switching languages kept edited Bash and Python code, the cursor selection, execution order and the exported JSON bytes intact. Seven generated files from the same Chinese sample matched version 2.0 exactly.
- In Bash and Zsh, the examples generated in both languages saved and ran successfully. A pseudo-terminal test covered multiline Python paste with indentation in both languages. Duplicate names were rejected before writing. The original sample scripts and test notes stayed intact.
- The desktop check opened START.html from the virtual tools drive in Firefox. A four-line Bash draft edited in English and copied in Chinese reached Zsh intact. Saving was separate from running. Importing a two-command JSON plan from a read-only KTOOL_IN volume also worked. The English terminal opened the English offline guide.
- The VM used a copy of the tools image, a read-only Live ISO and no external network adapter. The check covered eight non-network local status operations per language. Physical USB boot, external network activity, all browsers and failure during a disk write were outside this verification.

