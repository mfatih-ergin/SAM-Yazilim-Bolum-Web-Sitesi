const fs = require('fs');

const inputPath = 'C:/Users/Pc/.gemini/antigravity/brain/e8faf751-f4ab-4254-9f0a-927be6616046/browser/scratchpad_mvmq3adg.md';
const text = fs.readFileSync(inputPath, 'utf8');

const clubs = [];
const lines = text.split('\n');

let currentClub = {};

for (let i = 0; i < lines.length; i++) {
  const line = lines[i].trim();
  if (line.match(/^\d+\. Community Name:/)) {
    if (Object.keys(currentClub).length > 0) {
      clubs.push(currentClub);
    }
    currentClub = { name: line.replace(/^\d+\. Community Name:\s*/, '') };
  } else if (line.startsWith('Academic Advisor:')) {
    currentClub.advisor = line.replace('Academic Advisor: ', '');
  } else if (line.startsWith('President:')) {
    currentClub.president = line.replace('President: ', '');
  }
}
if (Object.keys(currentClub).length > 0) {
  clubs.push(currentClub);
}

const categories = {
  tech: {
    heading: "Teknoloji, Bilim ve Mühendislik",
    keywords: ["Mühendis", "Teknoloji", "Bilişim", "Yazılım", "Siber", "Uzay", "Astronomi", "Araçlar", "AR-GE", "Oyun", "Simülasyon", "Gelişim", "AR-GE", "Havacılık", "Elektrik", "Meteoroloji", "Yer Bilimleri"],
    cards: []
  },
  culture: {
    heading: "Kültür, Sanat ve Sosyal Bilimler",
    keywords: ["Tiyatro", "Sanat", "Edebiyat", "Müzik", "Tarih", "Psikoloji", "Sosyoloji", "Halk", "Dublaj", "Sinema", "Ahlak", "Demokrasi", "Dil", "Çeviri", "Ekonomi", "Fikir", "Vizyon"],
    cards: []
  },
  health_nature: {
    heading: "Sağlık, Spor ve Doğa",
    keywords: ["Spor", "Tıp", "Biyomedikal", "Sağlık", "Gençlik", "Doğa", "Coğrafya", "Kızılay", "Yeşilay", "Lösev", "Satranç", "Beslenme", "TEMA", "Cansağlığı", "Gönüllü", "Fayda", "İdealist"],
    cards: []
  },
  others: {
     heading: "Diğer Öğrenci Toplulukları",
     cards: []
  }
};

clubs.forEach(club => {
  const name = club.name;
  let matched = false;

  for (const cat of ['tech', 'culture', 'health_nature']) {
     if (!matched && categories[cat].keywords.some(kw => name.includes(kw) || name.toLowerCase().includes(kw.toLowerCase()))) {
        categories[cat].cards.push(club);
        matched = true;
     }
  }
  if (!matched) {
     categories.others.cards.push(club);
  }
});

let output = `  "ogrenci-isleri/kulupler": {
    title: "Öğrenci Toplulukları",
    subtitle: "Sosyal ve teknik becerilerinizi geliştireceğiniz, danışman eşliğinde faaliyet gösteren 91 aktif topluluğumuz",
    sections: [
`;

const catKeys = ['tech', 'culture', 'health_nature', 'others'];

catKeys.forEach(key => {
  const cat = categories[key];
  if (cat.cards.length === 0) return;
  
  output += `      {\n`;
  output += `        heading: "${cat.heading}",\n`;
  output += `        cards: [\n`;
  cat.cards.forEach(c => {
     let presText = c.president !== '(Belirtilmemiş)' ? c.president : 'Atanmadı';
     output += `          {\n`;
     output += `             title: "${c.name}",\n`;
     output += `             description: "Akademik Danışman: ${c.advisor}\\nYetkili Kişi (Başkan): ${presText}",\n`;
     output += `             badge: "Aktif Topluluk"\n`;
     output += `          },\n`;
  });
  output += `        ]\n`;
  output += `      },\n`;
});

output += `      {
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
`;

fs.writeFileSync('C:/Users/Pc/OneDrive/Desktop/SAMÜ Yazılım Site/Modern-Site-Design/tmp_clubs.txt', output, 'utf8');
console.log("Written successfully.");
