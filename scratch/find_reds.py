import os
import re

found = []
for root, dirs, files in os.walk('frontend'):
    for f in files:
        if f.endswith('.html') or f.endswith('.css'):
            p = os.path.join(root, f)
            with open(p, 'r', encoding='utf-8', errors='ignore') as fp:
                content = fp.read()
                matches = re.findall(r'(#[0-9a-fA-F]{3,8}|rgba?\([^)]+\))', content)
                for m in set(matches):
                    if any(k in m.lower() for k in ['e8294a', 'ff4d6a', '7c3aed', 'fe2c55', '232, 41', '124, 58', '79, 70', 'ff2a54']):
                        found.append((p, m))

for p, m in sorted(found)[:30]:
    print(f'{p}: {m}')
