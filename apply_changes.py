import re

with open('C:/Users/Pc/OneDrive/Desktop/SAMÜ Yazılım Site/Modern-Site-Design/src/data/pages.ts', 'r', encoding='utf-8') as f:
    orig = f.read()

with open('C:/Users/Pc/OneDrive/Desktop/SAMÜ Yazılım Site/Modern-Site-Design/tmp_clubs.txt', 'r', encoding='utf-8') as f:
    new_clubs = f.read()

new_data = re.sub(r'  "ogrenci-isleri/kulupler": \{\s*title: "Öğrenci Toplulukları",.*$', new_clubs + '\n};\n\nexport default pages;\n', orig, flags=re.DOTALL)

with open('C:/Users/Pc/OneDrive/Desktop/SAMÜ Yazılım Site/Modern-Site-Design/src/data/pages.ts', 'w', encoding='utf-8') as f:
    f.write(new_data)
print("Updated pages.ts successfully")
