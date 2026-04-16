import type { PageData } from "../types";

export const egitimPages: Record<string, PageData> = {

  "egitim/erasmus-programi": {
    title: "Erasmus Programı",
    subtitle: "Uluslararası Eğitim ve Deneyim Fırsatları",
    sections: [
      {
        heading: "Program Hakkında",
        text: "Erasmus (European Region Action Scheme for the Mobility of University Students) programı, Avrupa’daki yüksek öğretim kurumlarının birbirleri ile çok yönlü işbirliği yapmalarını teşvik etmeye yönelik bir Avrupa Birliği programıdır. Bölümümüz, öğrencilerimize uluslararası akademik ve kültürel vizyon kazandırılmasını amaçlar."
      },
      {
        heading: "İkili Anlaşmalarımız",
        text: "Erasmus kapsamında Samsun Üniversitesi Yazılım Mühendisliği Bölümü ile Avrupa’nın çeşitli ülkelerindeki üniversitelerle ikili anlaşmalarımız mevcuttur:",
        list: [
          "Bronislaw Markiewicz State Higher School of Technology and Economics in Jaroslaw (PWSTE) - Polonya",
          "University Politehnica of Bucharest (UPB) - Romanya"
        ]
      },
      {
        heading: "Koordinatör ve İletişim",
        text: "Erasmus Programı hakkında daha fazla bilgi almak için üniversitemiz Dış İlişkiler ofisini ziyaret edebilir ve bölüm koordinatörümüz ile irtibata geçebilirsiniz.",
        cards: [
          {
            title: "Dr. Öğr. Üyesi Muammer TÜRKOĞLU",
            description: "Yazılım Mühendisliği Erasmus Koordinatörü",
            badge: "Koordinatör"
          },
          {
            title: "Erasmus Koordinatörlüğü Web Sitesi",
            description: "erasmus.samsun.edu.tr",
            badge: "Detaylı Bilgi"
          }
        ]
      }
    ]
  },
};
