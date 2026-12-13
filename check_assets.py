from pathlib import Path
import re,sys
root=Path(__file__).resolve().parent
text=(root/'index.html').read_text(encoding='utf-8')
ids=set(re.findall(r'assets/items/(\d+)\.png',text))|{'540','4390','5383','5514','5516','5520','5521','5522'}
missing=[n for n in sorted(ids,key=int) if not (root/'assets/items'/f'{n}.png').is_file()]
for n in missing:print(f'\033[31m[MISSING]\033[0m assets/items/{n}.png')
print(f'[{len(ids)-len(missing)}/{len(ids)}] item images found')
sys.exit(bool(missing))
