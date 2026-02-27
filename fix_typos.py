import os
import glob

replacements = {
    'class="menúu"': 'class="menu"',
    'id="menúu': 'id="menu',
    'class="menúu-': 'class="menu-',
    'menúú': 'menú',
    'Managemenút': 'Management',
    'managemenút': 'management'
}

for filepath in glob.glob('*.html'):
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()
    
    for bad, good in replacements.items():
        content = content.replace(bad, good)
    
    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(content)

print('Fixed menu and management typos in all HTML files.')
