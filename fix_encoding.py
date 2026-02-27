import os
import glob

replacements = {
    'reproduccin': 'reproducción',
    'flexogrfico': 'flexográfico',
    'igualan': 'igualación',
    'igualacin': 'igualación',
    'clichs': 'clichés',
    'precisin': 'precisión',
    'men': 'menú',
    'gestin': 'gestión',
    'evaluacin': 'evaluación',
    'produccin': 'producción',
    'absorcin': 'absorción',
    'variacin': 'variación',
    '': 'ó', # Fallbacks
}

for filepath in glob.glob('*.html'):
    with open(filepath, 'r', encoding='utf-8', errors='replace') as f:
        content = f.read()
    
    for bad, good in replacements.items():
        content = content.replace(bad, good)
    
    # Just to be safe, if there's an isolated  in common words:
    content = content.replace('Diseo', 'Diseño')
    content = content.replace('Ao', 'Año')
    
    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(content)

print('Fixed encoding.')
