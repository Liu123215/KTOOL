# 学习示例 · 用 k py hello 修改，保存后用 k hello 运行。
from datetime import datetime
import sys

name = " ".join(sys.argv[1:]) or "Kali"
print(f"你好，{name}！")
print("现在是", datetime.now().strftime("%Y-%m-%d %H:%M:%S"))
