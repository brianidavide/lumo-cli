import unittest

from cassa import saldi


class Saldi(unittest.TestCase):
    def test_divisione_esatta(self):
        self.assertEqual(saldi([{"chi": "Ada", "importo": 30.0, "cosa": "x", "fra": ["Ada", "Leo", "Sara"]}]), {"Ada": 20.0, "Leo": -10.0, "Sara": -10.0})


if __name__ == "__main__":
    unittest.main()
