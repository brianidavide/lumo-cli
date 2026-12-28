import tempfile
import unittest
from pathlib import Path

from ordina_foto import nuovo_nome, ordina


class TestOrdina(unittest.TestCase):
    def test_nome(self):
        self.assertEqual(nuovo_nome("IMG_20270412_153000.jpg"), "2027-04/2027-04-12_15-30-00.jpg")
        self.assertIsNone(nuovo_nome("ricetta.jpg"))

    def test_sposta(self):
        with tempfile.TemporaryDirectory() as t:
            tel, arc = Path(t, "tel"), Path(t, "arc")
            tel.mkdir()
            (tel / "IMG_20270412_153000.jpg").write_bytes(b"a")
            (tel / "video.mp4").write_bytes(b"v")
            self.assertEqual(ordina(tel, arc), 1)
            self.assertEqual((arc / "2027-04/2027-04-12_15-30-00.jpg").read_bytes(), b"a")
            self.assertTrue((tel / "video.mp4").exists())


if __name__ == "__main__":
    unittest.main()
