import re

with open('C:/Users/Pc/.gemini/antigravity/brain/e8faf751-f4ab-4254-9f0a-927be6616046/browser/scratchpad_mvmq3adg.md', 'r', encoding='utf-8') as f:
    text = f.read()

clubs = []
current = {}
for line in text.split('\n'):
    line = line.strip()
    if line.startswith(tuple([str(i) + '. Community Name:' for i in range(1, 100)])):
        if current:
            clubs.append(current)
        current = {'name': re.sub(r'^\d+\. Community Name:\s*', '', line)}
    elif line.startswith('Academic Advisor:'):
        current['advisor'] = line.replace('Academic Advisor: ', '')
    elif line.startswith('President:'):
        current['president'] = line.replace('President: ', '')

if current:
    clubs.append(current)

cats = {
    'tech': {'heading': 'Teknoloji, Bilim ve Mühendislik', 'keywords': ['Mühendis', 'Teknoloji', 'Bilişim', 'Yazılım', 'Siber', 'Uzay', 'Astronomi', 'Araçlar', 'AR-GE', 'Oyun', 'Simülasyon', 'Gelişim', 'Havacılık', 'Elektrik', 'Meteoroloji', 'Yer Bilimleri'], 'cards': []},
    'culture': {'heading': 'Kültür, Sanat ve Sosyal Bilimler', 'keywords': ['Tiyatro', 'Sanat', 'Edebiyat', 'Müzik', 'Tarih', 'Psikoloji', 'Sosyoloji', 'Halk', 'Dublaj', 'Sinema', 'Ahlak', 'Demokrasi', 'Dil', 'Çevir', 'Ekonomi', 'Fikir', 'Vizyon'], 'cards': []},
    'health_nature': {'heading': 'Sağlık, Spor ve Doğa', 'keywords': ['Spor', 'Tıp', 'Biyomedikal', 'Sağlık', 'Gençlik', 'Doğa', 'Coğrafya', 'Kızılay', 'Yeşilay', 'Lösev', 'Satranç', 'Beslenme', 'TEMA', 'Cansağlığı', 'Gönüllü', 'Fayda', 'İdealist'], 'cards': []},
    'others': {'heading': 'Diğer Öğrenci Toplulukları', 'cards': []}
}

for c in clubs:
    name = c['name']
    matched = False
    for cat in ['tech', 'culture', 'health_nature']:
        if not matched and any(kw.lower() in name.lower() for kw in cats[cat]['keywords']):
            cats[cat]['cards'].append(c)
            matched = True
    if not matched:
        cats['others']['cards'].append(c)

output = """  "ogrenci-isleri/kulupler": {
    title: "Öğrenci Toplulukları",
    subtitle: "Samsun Üniversitesi Sağlık, Kültür ve Spor Daire Başkanlığı (SKS) bünyesinde faaliyet gösteren aktif topluluklarımız.",
    sections: [\n"""

for cat in cats.values():
    if not cat['cards']: continue
    output += f'      {{\n        heading: "{cat["heading"]}",\n        cards: [\n'
    for c in cat['cards']:
        pres = c['president'] if c['president'] != '(Belirtilmemiş)' else 'Atanmadı'
        output += f'          {{\n             title: "{c["name"]}",\n             description: "Akademik Danışman: {c["advisor"]}\\nYetkili Kişi (Başkan): {pres}",\n             badge: "Aktif Topluluk"\n          }},\n'
    output += '        ]\n      },\n'

output += """      {
        heading: "Topluluk Kurma ve İletişim",
        text: "Samsun Üniversitesi Sağlık, Kültür ve Spor Daire Başkanlığı (SKS) yönergeleri doğrultusunda yeni bir topluluk kurmak isteyen öğrencilerimiz, her akademik yılın başında başvurularını SKS üzerinden gerçekleştirebilir.",
        list: [
          "Yeni kulüp kurmak için en az 10 öğrenci ve 1 akademik danışman gereklidir.",
          "Tüm etkinlik planlamaları SKS otomasyon sistemi üzerinden onaya sunulur.",
          "Güncel Öğrenci Toplulukları yönergesine ve detaylı formlara sks.samsun.edu.tr adresinden ulaşabilirsiniz."
        ]
      }
    ]
  },
"""

with open('C:/Users/Pc/OneDrive/Desktop/SAMÜ Yazılım Site/Modern-Site-Design/tmp_clubs.txt', 'w', encoding='utf-8') as f:
    f.write(output)

print("Done python format_clubs.py!")
