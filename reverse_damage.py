import os
import glob

for filepath in glob.glob('*.html'):
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()
    
    # The file has 'ó' inserted at every even index: 0, 2, 4...
    # The true original characters are at every odd index: 1, 3, 5...
    # We can recover the entire string by slicing:
    recovered = content[1::2]
    
    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(recovered)

print('Reversed character insertion damage.')
