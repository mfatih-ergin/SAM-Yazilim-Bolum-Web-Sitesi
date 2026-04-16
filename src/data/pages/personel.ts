import type { PageData } from "../types";

export const personelPages: Record<string, PageData> = {

  "personel/akademik-kadro": {
    title: "Akademik Kadro",
    subtitle: "Deneyimli ve alanında uzman akademik kadromuz",
    sections: [
      {
        heading: "Profesörler",
        cards: [
          { title: "Prof. Dr. Ahmet Yılmaz", description: "Yapay Zeka, Derin Öğrenme, Bilgisayarlı Görü | ahmet.yilmaz@samsun.edu.tr", badge: "Prof. Dr." },
          { title: "Prof. Dr. Zeynep Arslan", description: "Yazılım Kalite Güvencesi, Formal Yöntemler | zeynep.arslan@samsun.edu.tr", badge: "Prof. Dr." },
        ],
      },
      {
        heading: "Doçentler",
        cards: [
          { title: "Doç. Dr. Fatma Kaya", description: "Yazılım Mühendisliği, DevOps, Bulut Sistemleri | fatma.kaya@samsun.edu.tr", badge: "Doç. Dr." },
          { title: "Doç. Dr. Hasan Şahin", description: "Siber Güvenlik, Kriptografi, Ağ Güvenliği | hasan.sahin@samsun.edu.tr", badge: "Doç. Dr." },
          { title: "Doç. Dr. Elif Çelik", description: "Büyük Veri, Veri Madenciliği, Makine Öğrenmesi | elif.celik@samsun.edu.tr", badge: "Doç. Dr." },
        ],
      },
      {
        heading: "Doktor Öğretim Üyeleri",
        cards: [
          { title: "Dr. Öğr. Üyesi Mehmet Demir", description: "Veri Tabanı Sistemleri, NoSQL, Dağıtık Sistemler", badge: "Dr. Öğr. Üyesi" },
          { title: "Dr. Öğr. Üyesi Selin Yıldız", description: "Mobil Uygulama Geliştirme, UI/UX Tasarım", badge: "Dr. Öğr. Üyesi" },
          { title: "Dr. Öğr. Üyesi Kemal Öztürk", description: "Gömülü Sistemler, IoT, Gerçek Zamanlı Sistemler", badge: "Dr. Öğr. Üyesi" },
          { title: "Dr. Öğr. Üyesi Ayşe Koç", description: "Doğal Dil İşleme, Bilgi Çıkarımı, Metin Madenciliği", badge: "Dr. Öğr. Üyesi" },
        ],
      },
    ],
  },
};
