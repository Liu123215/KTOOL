# KTOOL 2.1 · Portable Offline Command Center for Kali Live

**[简体中文](README.md) | English**

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Version](https://img.shields.io/badge/version-2.1.0-brightgreen.svg)](README.md)

Turn your everyday multiline Bash and Python scripts into short, reusable commands. For example, run `k daily` to see the date and available disk space, or `k greet` to run a small Python greeting script. Write several shortcuts together, save them in one batch, and edit or run each one independently.

**[Download source ZIP](https://github.com/Liu123215/KTOOL/archive/refs/heads/main.zip)** · [Chinese quick-start guide](先读我.txt) · [Windows plan transfer](windows/README.md) · [Verification notes](docs/verification.md) · [MIT license](LICENSE)

![Multiline shortcut editor with Bash and Python commands and a batch-save preview](docs/shortcuts-en.jpg)

## Highlights

- **Offline-first:** Open the command center locally; the web interface needs no online service or additional runtime installation.
- **Reusable commands:** Write multiline Bash or Python scripts and save up to 32 shortcuts in one group.
- **Portable plans:** Export and import JSON plans, with optional read-only transfer from Windows to Kali.
- **Local system information:** Read-only checks for system health, memory, storage, devices and local network configuration.
- **Organization:** Search 32 command cards, browse categories, use favorites and recent history, and switch between light and dark themes.
- **Your data stays yours:** Manage scripts and notes locally, and create verified backups. Save operations do not execute scripts.

## Switch between Chinese and English

Choose **English** or **中文** at the top of `START.html` or in a command dialog. The editor, templates, guide and local viewer switch together. Both Chinese and English search terms work in either language. Switching preserves drafts, script names, shortcut order and favorites.

| After running `source ./go` in Kali | Effect |
| --- | --- |
| `k --lang en` | Remember English for menus, prompts and help |
| `k --lang zh` | Remember Chinese |
| `k --lang` | Show the current terminal language |
| `k --lang zh help` | Read Chinese help once without changing the preference |
| `k` followed by `26` | Toggle the menu language. Options 1–25 keep their original numbers. |

The page remembers the choice at the current browser location when local storage is available. Select **Save locally** or **Export JSON** separately to keep a draft. The terminal writes only an explicit choice to `$XDG_CONFIG_HOME/ktool/language`, falling back to `~/.config/ktool/language`. A Live reboot may reset preferences. An existing shortcut named `lang` still runs with `k lang`.

`k ui` and `k guide` start in the terminal language. Choose **Refresh** to repeat a local check after switching. Personal notes, script output and raw system values keep their original text. Version 2.1 uses the same `ktool/2` JSON format as 2.0.

## Quick start

1. Download and completely extract the project into a writable folder. If you want to preserve data between Live sessions, use writable persistent storage or a separate tool drive.
2. Double-click `START.html` to open the offline command center. Windows users can browse, write and export plans without installing a runtime.
3. On Kali, open a terminal in the folder containing `go` and `k.py`. Run:

```sh
source ./go
k health
```

`source ./go` defines the `k` command in the current shell only. Run it again in each new terminal. Type `k` to open the numbered menu and `0` to exit back to your shell.

The CLI requires Python 3.10 or later and standard Linux utilities; its core features do not require third-party Python packages. The supported shells are Bash and Zsh.

## Turn multiline code into short commands

Open Shortcuts (快捷命令). Give your script a name, choose Bash or Python, and press Enter to add lines. Use Add shortcut (添加命令) to add another script, or choose one of the six templates. Each group supports up to 32 shortcuts, which can be reordered, duplicated or removed.

- **Save one:** click Copy save command (复制本条保存命令) under the editor.
- **Save a group:** click Copy batch save (复制整组保存命令), paste into a KTOOL-enabled terminal with `Ctrl + Shift + V`, review the contents, and press Enter. Saving does not run the scripts.
- **Inspect before running:** use `k list` to view the available shortcuts, `k show daily` to inspect the script, and `k edit daily` to edit it. After saving, run `k daily`, or use `k daily && k greet` to run two shortcuts in sequence. The second command does not run if the first fails.

You can also save a script directly in your terminal without opening the web interface:

```sh
k save daily sh <<'KTOOL_END'
echo 'Today’s system overview'
date '+%Y-%m-%d %H:%M'
df -h /
KTOOL_END
```

```sh
k save greet py <<'KTOOL_END'
names = ["Kali", "friend"]
for name in names:
    print(f"Hello, {name}!")
KTOOL_END
```

For interactive input, type `k save report` or `k save demo py`, paste the content at the prompt, and enter `::end` on its own line. Each script runs independently with `scripts/` as its working directory. Put steps in the same script if they need shared variables or working-directory changes.

## Offline command center

![Dark theme showing the offline command center, navigation and categorized command cards](docs/commands-en.jpg)

The command center includes 32 command cards, category navigation, search, favorites, recent history, card and list views, and light/dark themes. Press `/` to search and `Enter` to copy the first result.

| Task | Command in a KTOOL-enabled Kali terminal |
| --- | --- |
| System overview, system details, memory and time | `k health`, `k sys`, `k mem`, `k time` |
| Disks, storage, devices and power | `k disk`, `k space`, `k usb`, `k power` |
| Local network configuration | `k ip` |
| Local graphical viewer or offline guide | `k ui`, `k guide` |
| List, search and inspect saved scripts | `k list`, `k find he`, `k show hello` |
| Create or edit scripts with nano | `k sh task`, `k py demo`, `k edit demo` |
| Write notes and read the latest 20 notes | `k note`, `k notes` |
| Archive and verify notes and scripts | `k backup` |
| Open the tool folder, help or version information | `k open`, `k help`, `k version` |

`k ui` starts a temporary session on the local loopback address. The View (查看) button retrieves nine predefined, read-only categories of local information. The viewer does not accept custom scripts, write operations or import requests. Press `Ctrl + C` to stop it; the session also exits after 20 minutes without a query. Do not share the session URL.

## Plans, data and privacy

- Save locally (保存到本页) stores your current plan in the browser. It may not survive browser changes, clearing browser data or closing a Live session. Export JSON (导出方案) saves a JSON file you can import on another device.
- On Kali, use `k batch ktool-plan.json` to save a plan to `scripts/`. Replace the filename with your actual download name. See the [optional read-only Windows transfer drive](windows/README.md) for an alternative.
- Shortcut names must start with a lowercase letter and contain no more than 32 characters. Lowercase letters, digits, underscores and hyphens are allowed. Duplicate names, invalid names and malformed plans are rejected before writing. Each script can contain up to 64 KiB of code; the full JSON plan can be up to 512 KiB. If a storage device fails during a write, check the saved files with `k list`.
- Scripts run with the current user's permissions. Only execute code you have reviewed and trust. Notes, scripts, backups and exported plans are plain text: do not store passwords or private keys. Keep an additional backup on a separate drive.
- When upgrading, preserve `scripts/`, `notes/` and `backups/`. Back up first, then copy the new `go`, `k.py`, `START.html` and `先读我.txt`. Preserve any sample scripts you have customized. Before upgrading from an older version, check for conflicts between custom names and the new built-in commands.

## Development and verification

The HTML, CSS, JavaScript and SVG sources are in `ui/`. After modifying them, rebuild and check the standalone offline page, then run the tests:

```sh
python3 ui/build.py
python3 ui/build.py --check
python3 -B -m unittest discover -s tests -v
```

For the optional browser suite, use `node tests/ui_language.cjs` with Node.js, Playwright and Chromium already installed. Set `KTOOL_BROWSER` to use an existing Chromium-based executable. The test runs offline in fresh browser contexts and uses mock local status responses. The application itself needs none of these test dependencies.

Tests run in temporary directories. Before committing, review the version-control changes, especially changes affecting the three bundled example scripts.

All 24 Python tests passed on KTOOL 2.1 in an isolated Kali Live 2025.3 VM. On Windows, 22 passed and the two POSIX-only checks were skipped. Browser tests covered all 32 command dialogs, language switching with unsaved edits, identical JSON exports in both languages and 27 viewport widths. See the [verification notes](docs/verification.md) for scope and limitations. Physical USB boot and external networks were outside the test.

This repository distributes source code, documentation and examples only. Kali system images, virtualization environments and personal data are not included and must be prepared separately.

## License

KTOOL is released under the [MIT License](LICENSE). Feedback and contributions are welcome. If KTOOL is useful to your workflow, consider giving the project a GitHub star.

---

[简体中文](README.md) · [Back to top](#ktool-21--portable-offline-command-center-for-kali-live)
