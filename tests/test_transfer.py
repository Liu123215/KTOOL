"""Check the Windows transfer format without starting a VM or touching any host drive."""

import json
from pathlib import Path
import runpy
import struct
import tempfile
import unittest

BRIDGE = runpy.run_path(str(Path(__file__).resolve().parents[1] / "windows" / "send_plan.pyw"))


class OfflineTransfer(unittest.TestCase):
    def test_language_changes_messages_only(self):
        read_plan = BRIDGE["read_plan"]
        state = read_plan.__globals__
        original = state["language"]
        try:
            with tempfile.TemporaryDirectory() as tmp:
                path = Path(tmp) / "plan.json"
                row = {"name": "msg", "lang": "py", "code": "print('中文 English')\n"}
                good = {"format": "ktool/2", "commands": [row]}
                results = []
                for lang, msg in [("zh", "无效或重复"), ("en", "Invalid or duplicate")]:
                    state["language"] = lang
                    path.write_text(json.dumps(good), encoding="utf8")
                    results.append(read_plan(path))
                    path.write_text(json.dumps({**good, "commands": [row, row]}), encoding="utf8")
                    with self.assertRaisesRegex(ValueError, msg):
                        read_plan(path)
                self.assertEqual(results[0], results[1])
        finally:
            state["language"] = original

    def test_read_only_drive_flags(self):
        args = BRIDGE["virtual_drive"](Path("test,dir/plan.img"))
        self.assertIn("readonly=on", args[1])
        self.assertIn("test,,dir", args[1])
        self.assertIn("removable=true", args[-1])

    def test_file_payload_only(self):
        with tempfile.TemporaryDirectory() as tmp:
            p = Path(tmp) / "sample.json"
            row = {"name": "one", "lang": "sh", "code": "echo 一\necho 二"}
            p.write_text(
                json.dumps({"format": "ktool/2", "commands": [row], "other": "not exported"}),
                encoding="utf-8",
            )
            payload, names = BRIDGE["read_plan"](p)
            self.assertEqual(names, ["one"])
            self.assertEqual(json.loads(payload), {"format": "ktool/2", "commands": [row]})

    def test_invalid_transfer_rejected(self):
        with tempfile.TemporaryDirectory() as tmp:
            p = Path(tmp) / "bad.json"
            row = {"name": "one", "lang": "sh", "code": "date"}
            for value in (
                [],
                [row, row],
                [{**row, "code": ""}],
                [{**row, "lang": "unknown"}],
                [{**row, "name": "invalid name"}],
            ):
                p.write_text(json.dumps({"format": "ktool/2", "commands": value}), encoding="utf8")
                with self.assertRaises(ValueError):
                    BRIDGE["read_plan"](p)

    def test_fat12_read_back(self):
        for size in (1, 511, 512, 513, 32000, 512 * 1024):
            with self.subTest(size=size):
                payload = bytes((i % 251 for i in range(size)))
                data = BRIDGE["make_disk"](payload)
                self.assertEqual(len(data), 1474560)
                self.assertEqual(data[43:54], b"KTOOL_IN   ")
                self.assertEqual(data[510:512], b"\x55\xaa")
                fat = data[512 : 10 * 512]
                self.assertEqual(fat, data[10 * 512 : 19 * 512])
                e = 19 * 512 + 32
                self.assertEqual(data[e : e + 11], b"PLAN    KT2")
                self.assertTrue(data[e + 11] & 1)
                cluster, length = struct.unpack_from("<HI", data, e + 26)
                self.assertEqual(length, size)
                output = bytearray()
                seen = set()
                while cluster < 0xFF8:
                    self.assertNotIn(cluster, seen)
                    seen.add(cluster)
                    begin = (33 + cluster - 2) * 512
                    output.extend(data[begin : begin + 512])
                    packed = struct.unpack_from("<H", fat, cluster * 3 // 2)[0]
                    cluster = (packed >> (4 if cluster & 1 else 0)) & 0xFFF
                self.assertEqual(output[:length], payload)
                self.assertEqual(len(seen), (size + 511) // 512)

    def test_image_capacity(self):
        for value in (b"", b"x" * (512 * 1024 + 1)):
            with self.assertRaises(ValueError):
                BRIDGE["make_disk"](value)


if __name__ == "__main__":
    unittest.main()
