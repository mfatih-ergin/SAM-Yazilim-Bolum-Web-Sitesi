import type { PageData } from "../types";

export const duyurularPages: Record<string, PageData> = {

  "duyurular/haberler": {
    title: "Haberler",
    subtitle: "Bölümümüzden son gelişmeler",
    sections: [
      {
        heading: "Son Haberler",
        cards: [
          { title: "TÜBİTAK 2209-A'dan 12 Projemize Destek", description: "Mart 2024 | Bölümümüz öğrencilerinin danışman hocaları eşliğinde sunduğu 12 proje TÜBİTAK tarafından desteklenmeye hak kazandı.", badge: "Başarı" },
          { title: "MÜDEK Akreditasyonu Yenilendi", description: "Şubat 2024 | Bölümümüz, Mühendislik Eğitim Programları Değerlendirme ve Akreditasyon Derneği (MÜDEK) tarafından 6 yıllık tam akreditasyon almıştır.", badge: "Akreditasyon" },
          { title: "Uluslararası Yazılım Konferansına Ev Sahipliği", description: "Ocak 2024 | 35 ülkeden 200'den fazla akademisyenin katılımıyla gerçekleştirilen ICSW 2024 konferansına ev sahipliği yaptık.", badge: "Etkinlik" },
          { title: "Yeni Endüstri İşbirliği Anlaşmaları", description: "Aralık 2023 | Üç büyük teknoloji firmasıyla staj, ortak proje ve sertifika programları kapsamında işbirliği anlaşmaları imzalandı.", badge: "İşbirliği" },
          { title: "1000. Mezunumuzu Uğurladık", description: "Kasım 2023 | Bölümümüzün 1000. mezununun diploma töreninde buluşarak bu önemli kilometre taşını kutladık.", badge: "Özel" },
        ],
      },
    ],
  },

  "duyurular/etkinlikler": {
    title: "Etkinlikler",
    subtitle: "Yaklaşan ve geçmiş etkinliklerimiz",
    sections: [
      {
        heading: "Yaklaşan Etkinlikler",
        cards: [
          { title: "Yapay Zeka Hackathonu 2025", description: "📅 15-17 Nisan 2025 | 48 saat sürecek hackathon için kayıtlar açık. Bireysel veya 3-5 kişilik takımlarla katılabilirsiniz.", badge: "Kayıt Açık" },
          { title: "Kariyer Günleri – Yazılım Sektörü", description: "📅 25 Nisan 2025 | 20 teknoloji firmasının katılacağı Kariyer Günleri'nde staj ve iş fırsatlarını keşfedin.", badge: "Kayıt Açık" },
          { title: "Seminer: Büyük Dil Modelleri", description: "📅 2 Mayıs 2025 | Doç. Dr. Elif Çelik tarafından verilecek seminer herkese açıktır.", badge: "Açık Etkinlik" },
          { title: "Erasmus+ Bilgilendirme Günü", description: "📅 10 Mayıs 2025 | Avrupa üniversitelerine değişim programı başvuruları için detaylı bilgi toplantısı.", badge: "Bilgilendirme" },
        ],
      },
      {
        heading: "Geçmiş Etkinlikler",
        cards: [
          { title: "Sektör Günleri: Yapay Zeka ve Gelecek", description: "Mart 2025 | Sektör liderlerinin konuşmacı olduğu panel ve workshoplarla gerçekleşen etkinliğimize 300+ katılımcı eşlik etti.", badge: "Tamamlandı" },
          { title: "Mezun Buluşması 2024", description: "Ekim 2024 | 150'den fazla mezunumuzla bir araya gelerek ağ oluşturma ve deneyim paylaşımı fırsatı yakaladık.", badge: "Tamamlandı" },
        ],
      },
    ],
  },
};
