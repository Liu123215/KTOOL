# 例子：k count "Hello Kali"   或者在运行后输入内容。
import sys

text = " ".join(sys.argv[1:]) or input("输入要统计的文字，按回车结束\n> ")
print(f"共 {len(text)} 个字符，其中 {sum(c.isdigit() for c in text)} 个数字。")
