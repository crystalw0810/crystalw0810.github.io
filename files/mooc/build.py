"""Refresh the standalone chart from the latest analysis."""
from pathlib import Path
import re

page = Path("explorer.html")
data = Path("results/network.json").read_text().strip()
html, n = re.subn(r'^const data = .*;$', lambda _: 'const data = ' + data + ';',
                  page.read_text(), flags=re.M)
assert n == 1
page.write_text(html)
