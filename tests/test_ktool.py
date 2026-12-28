"""Portable offline tests. Every command runs in a disposable tool directory."""

from pathlib import Path
import json
import os
import runpy
import shutil
import subprocess
import sys
import tempfile
import unittest
import zipfile


ROOT = Path(__file__).resolve().parents[1]


def group(*rows):
    return json.dumps({"format": "ktool/2", "commands": list(rows)}, ensure_ascii=False).encode(
        "utf-8"
    )


def script(name="sample", lang="py", code='print("demo")'):
    return {"name": name, "lang": lang, "code": code}


class OfflineCommands(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.work = Path(temp.name) / "tool copy"
        self.work.mkdir()
        self.scripts = self.work / "scripts"
        self.scripts.mkdir()
        for name in ("k.py", "go", "START.html"):
            shutil.copyfile(ROOT / name, self.work / name)

    def run_k(self, *args, data=b"", success=True, errors=False):
        cmd = [sys.executable, "-X", "utf8", "-I", "-B", "k.py", *args]
        proc = subprocess.run(
            cmd,
            cwd=self.work,
            input=data,
            capture_output=True,
            timeout=25,
            check=False,
            env={**os.environ, "XDG_CONFIG_HOME": str(self.work / "test-config")},
        )
        if success:
            self.assertEqual(proc.returncode, 0, proc.stderr.decode("utf-8", "replace"))
        else:
            self.assertNotEqual(proc.returncode, 0)
            self.assertNotIn(b"Traceback", proc.stderr)
        return (proc.stderr if errors else proc.stdout).decode("utf-8").replace("\r\n", "\n")

    def test_language_persistence_override_and_reset(self):
        self.assertIn("随身命令", self.run_k("help"))
        self.assertIn("Portable commands", self.run_k("--lang", "en", "help"))
        config = self.work / "test-config" / "ktool" / "language"
        self.assertFalse(config.exists())
        self.assertIn("English selected", self.run_k("--lang", "en"))
        self.assertEqual(config.read_bytes(), b"en\n")
        self.assertIn("KTOOL is ready", self.run_k("--intro"))
        self.assertIn("System overview", self.run_k("health"))
        self.assertIn("本机概览", self.run_k("--lang", "zh", "health"))
        self.assertIn("Portable commands", self.run_k("help"))
        self.run_k("--lang", "unknown", success=False)
        self.assertEqual(config.read_bytes(), b"en\n")
        self.assertIn("已切换到中文", self.run_k("--lang", "zh"))
        self.assertIn("随身命令", self.run_k("help"))
        self.assertEqual(config.read_bytes(), b"zh\n")

    def test_language_menu_and_existing_lang_shortcut(self):
        self.run_k("save", "lang", "py", data=b"print('kept')\n")
        self.assertEqual(self.run_k("lang"), "kept\n")
        menu = self.run_k(data=b"26\n10\n99\n0\n")
        for label in [
            "切换到 English",
            "Switch to 中文",
            "k batch",
            "List scripts",
            "Choose >",
            "from 0 to 26",
        ]:
            self.assertIn(label, menu)
        self.assertIn("Current language  English", self.run_k("--lang"))
        self.assertEqual(self.run_k("lang"), "kept\n")
        self.assertIn("已切换到中文", self.run_k(data=b"26\n0\n"))
        self.assertIn("当前语言", self.run_k("--lang"))

    def test_language_switch_preserves_plan_outputs_and_duplicate_protection(self):
        original = 'for text in ["English", "中文"]:\n    print(text)\n'
        data = group(script("first", "sh", "date\necho OK"), script("second", "py", original))
        msg = self.run_k("--lang", "en", "batch", data=data)
        self.assertIn("Saved 2 commands", msg)
        self.assertIn("k first && k second", msg)
        self.assertNotIn("English", msg)
        self.assertEqual(self.run_k("second"), "English\n中文\n")
        self.assertEqual(self.run_k("--lang", "en", "second"), "English\n中文\n")
        for locale, expected in (("en", "already exists"), ("zh", "已存在")):
            proc = self.run_k(
                "--lang",
                locale,
                "batch",
                data=group(script("third"), script("second")),
                success=False,
                errors=True,
            )
            self.assertIn(expected, proc)
            self.assertFalse((self.scripts / "third.py").exists())
        self.assertEqual((self.scripts / "second.py").read_bytes(), original.encode())

    def test_language_setting_rejects_unrelated_files(self):
        config = self.work / "test-config" / "ktool" / "language"
        config.parent.mkdir(parents=True)
        config.write_bytes(b"personal text\n")
        self.assertIn("随身命令", self.run_k("help"))
        error = self.run_k("--lang", "en", success=False, errors=True)
        self.assertIn("Could not save", error)
        self.assertEqual(config.read_bytes(), b"personal text\n")
        self.assertIn("Portable commands", self.run_k("--lang", "en", "help"))

    @unittest.skipUnless(os.name == "posix", "POSIX symlinks")
    def test_language_setting_rejects_links(self):
        config = self.work / "test-config" / "ktool" / "language"
        config.parent.mkdir(parents=True)
        target = self.work / "protected"
        target.write_bytes(b"zh\n")
        config.symlink_to(target)
        self.run_k("--lang", "en", success=False)
        self.assertTrue(config.is_symlink())
        self.assertEqual(target.read_bytes(), b"zh\n")

    def test_prompt_language_has_no_effect_on_notes(self):
        self.run_k("--lang", "en", "note", "原文 Mixed")
        self.assertIn("原文 Mixed", self.run_k("notes"))
        self.assertIn("All notes", self.run_k("--lang", "en", "notes"))
        self.assertIn("No matching scripts", self.run_k("--lang", "en", "find", "missing"))
        for command, expected in [
            (("batch",), "Invalid plan"),
            (("save", "demo", "bad"), "py or sh"),
            (("absent",), "not found"),
        ]:
            self.assertIn(
                expected,
                self.run_k("--lang", "en", *command, data=b"?", success=False, errors=True),
            )

    def test_version_and_menu(self):
        self.assertIn("2.1.0", self.run_k("version"))
        menu = self.run_k(data=b"10\n0\n")
        self.assertIn("k list", menu)
        self.assertIn("k batch", menu)
        self.assertIn("k save", menu)

    def test_multiline_python_preserves_whitespace_without_running(self):
        code = 'names = ["Kali", "朋友"]\n\nfor name in names:\n    print("欢迎", name)\n'
        saved = self.run_k("save", "greet", "py", data=code.replace("\n", "\r\n").encode())
        self.assertNotIn("欢迎", saved)
        self.assertEqual((self.scripts / "greet.py").read_bytes(), code.encode())
        self.assertEqual(self.run_k("greet"), "欢迎 Kali\n欢迎 朋友\n")

    def test_bash_preserves_quotes_and_blank_lines(self):
        code = "echo 'hello'\n\nprintf '%s\\n' 'a   b' '$HOME'\n"
        self.run_k("save", "daily", data=code.encode())
        self.assertEqual(
            (self.scripts / "daily.sh").read_bytes(), ("#!/usr/bin/env bash\n" + code).encode()
        )
        if os.name == "posix" and shutil.which("bash"):
            self.assertEqual(self.run_k("daily"), "hello\na   b\n$HOME\n")

    def test_single_line_compatibility(self):
        self.run_k("add", "today", "date")
        self.assertTrue((self.scripts / "today.sh").read_bytes().endswith(b"date\n"))

    def test_group_file_mixed_languages(self):
        plan = self.work / "two commands.json"
        plan.write_bytes(b"\xef\xbb\xbf" + group(script("a", "sh", "date\necho done"), script("b")))
        result = self.run_k("batch", plan.name)
        self.assertIn("k a && k b", result)
        self.assertEqual(sorted(f.name for f in self.scripts.iterdir()), ["a.sh", "b.py"])
        self.assertEqual(self.run_k("b"), "demo\n")
        self.assertIn("b.py", self.run_k("find", "b"))

    def test_existing_script_and_notes_never_replaced(self):
        note = self.work / "notes" / "notes.txt"
        note.parent.mkdir()
        note.write_bytes(b"existing note\n")
        old = self.scripts / "taken.sh"
        old.write_bytes(b"echo old\n")
        self.run_k("batch", data=group(script("newone"), script("taken")), success=False)
        self.assertEqual(list(self.scripts.iterdir()), [old])
        self.assertEqual(old.read_bytes(), b"echo old\n")
        self.assertEqual(note.read_bytes(), b"existing note\n")

    def test_duplicate_and_reserved_names(self):
        for bad in ("alpha", "batch", "inbox", "sys", "com4", "Bad", "../example", "x y", "a" * 33):
            with self.subTest(bad=bad):
                self.run_k(
                    "batch", data=group(script("alpha"), script(bad, "sh", "date")), success=False
                )
                self.assertFalse(list(self.scripts.iterdir()))

    def test_rejects_invalid_and_empty_files_before_writing(self):
        invalid = [
            b"not json",
            b"{}",
            b"\xff",
            group(),
            group(None),
            group(script(lang="other")),
            group(script(code="\t\n")),
            group(script(code="a\x00b")),
            group(script("ok"), script(name="bad", code="x" * 65537)),
            group(*(script(f"job{n}") for n in range(33))),
            b" " * (512 * 1024 + 1),
        ]
        for i, payload in enumerate(invalid):
            with self.subTest(case=i):
                self.run_k("batch", data=payload, success=False)
                self.assertFalse(list(self.scripts.iterdir()))

    def test_accepts_exactly_32_shortcuts(self):
        self.run_k("batch", data=group(*(script(f"job{n}") for n in range(32))))
        self.assertEqual(len(list(self.scripts.glob("*.py"))), 32)

    def test_repeated_backups_do_not_overwrite(self):
        self.run_k("note", "示例笔记")
        self.run_k("save", "daily", data=b"date")
        self.run_k("backup")
        self.run_k("backup")
        backups = list((self.work / "backups").glob("*.zip"))
        self.assertEqual(len(backups), 2)
        for f in backups:
            with zipfile.ZipFile(f) as z:
                self.assertIsNone(z.testzip())
                self.assertEqual(set(z.namelist()), {"scripts/daily.sh", "notes/notes.txt"})
                self.assertEqual(
                    z.read("notes/notes.txt"), (self.work / "notes" / "notes.txt").read_bytes()
                )

    @unittest.skipUnless(os.name == "posix", "POSIX symlinks")
    def test_skip_linked_directories(self):
        (self.work / "notes").symlink_to(self.scripts, target_is_directory=True)
        self.run_k("note", "test", success=False)
        self.run_k("backup", success=False)
        self.assertFalse((self.scripts / "notes.txt").exists())

    def test_offline_ui_is_built_from_checked_in_sources(self):
        builder = runpy.run_path(str(ROOT / "ui" / "build.py"))
        html = builder["render"]()
        self.assertEqual((ROOT / "START.html").read_bytes(), html)
        self.assertIn('id="append"', html.decode())
        self.assertIn('id="copyCreate"', html.decode())
        self.assertNotIn(b"<script src=", html)


if __name__ == "__main__":
    unittest.main()
