import re

file_path = 'C:/Users/Pc/OneDrive/Desktop/SAMÜ Yazılım Site/Modern-Site-Design/src/data/pages.ts'
with open(file_path, 'r', encoding='utf-8') as f:
    text = f.read()

# The user's file currently has a literal newline inside a double quoted string.
# Example:
# description: "Akademik Danışman: Doç. Dr. Muammer TÜRKOĞLU
# Yetkili Kişi(Başkan): Emirhan SANCAK",

# We will find cases where there is a newline in the description and replace it with a literal "\n" string representation
text = re.sub(r'(description:\s*")([^"\n]*)\n([^"\n]*)(")', r'\1\2\\n\3\4', text)

with open(file_path, 'w', encoding='utf-8') as f:
    f.write(text)

print("pages.ts fixed!")
