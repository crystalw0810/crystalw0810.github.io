import json
from pathlib import Path
import unittest


class Study(unittest.TestCase):
    def test_results(self):
        raw = Path('results/network.json').read_text().strip()
        data = json.loads(raw)
        self.assertIn('const data = ' + raw + ';', Path('explorer.html').read_text())
        t = {r['id']:r for r in data['targets']}
        self.assertEqual((len(t), data['learners']), (97,7047))
        self.assertEqual(sum(r['actions'] for r in t.values()),411749)
        self.assertEqual(sum(r['reach'] for r in t.values()),178443)
        self.assertEqual((t[21]['actions_rank'],t[21]['reach_rank']), (3,27))
        pairs = {(a,b):n for a,b,n in data['overlaps']}
        self.assertEqual(len(pairs),4656)
        for (a,b),n in pairs.items():
            self.assertTrue(a < b and 10 <= n <= min(t[a]['reach'],t[b]['reach']))
        self.assertEqual(pairs[21,51],t[51]['reach'])
        self.assertEqual(data['audit']['actions_missing_label_id'],15116)
        self.assertEqual(data['audit']['conflicting_ids'],79)
