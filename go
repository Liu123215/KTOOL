# KTOOLS · source ./go   (Kali Zsh / Bash)
# 只在当前终端里定义 k，不改任何启动文件。
if [ -n "${ZSH_VERSION-}" ]; then
    _kt_src=${(%):-%x}
elif [ -n "${BASH_VERSION-}" ]; then
    _kt_src=${BASH_SOURCE[0]}
    if [ "$_kt_src" = "$0" ]; then
        printf '%s\n' '请在终端输入 source ./go 。这一步要在当前 shell 中运行。' 'Run source ./go in the current shell.'
        exit 1
    fi
else
    printf '%s\n' '请使用 Bash 或 Zsh，或者输入 python3 k.py 打开菜单。' 'Use Bash or Zsh, or type python3 -I -B k.py for the menu.'
    return 1 2>/dev/null || exit 1
fi
_kt_base=$(CDPATH= cd -P -- "$(dirname -- "$_kt_src")" && pwd -P)
if [ -f "$_kt_base/k.py" ] && command -v python3 >/dev/null 2>&1; then
    if alias k >/dev/null 2>&1 || { command -v k >/dev/null 2>&1 && [ "${_ktools_entry-}" != "$_kt_base/k.py" ]; }; then
        printf '%s\n' '命令 k 已被占用。保留原命令，请在工具目录输入 python3 -I -B k.py 。' 'The k command is in use. Run python3 -I -B k.py from this folder.'
    else
        _ktools_entry="$_kt_base/k.py"
        function k {
            if [ -f "$_ktools_entry" ]; then
                command python3 -I -B "$_ktools_entry" "$@"
            else
                printf '%s\n' '找不到 KTOOLS。请重新打开该分区，在其目录中输入 source ./go 。' 'KTOOLS is unavailable. Open the drive and run source ./go in its folder.' >&2
                return 1
            fi
        }
        command python3 -I -B "$_ktools_entry" --intro
    fi
else
    printf '%s\n' '没有找到 k.py 或 Python 3。请确认工具文件完整，并在 Kali 中运行。' 'Missing k.py or Python 3. Check the files and run this in Kali.'
fi
unset _kt_src _kt_base
