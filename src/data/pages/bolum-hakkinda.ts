import type { PageData } from "../types";

export const bolumHakkindaPages: Record<string, PageData> = {
  "bolum-hakkinda/tarihce": {
    title: "Tarihçe",
    subtitle: "Bölümümüzün kuruluşundan bugüne uzanan yolculuğu",
    sections: [
      {
        heading: "Kuruluş",
        text: "Samsun Üniversitesi Yazılım Mühendisliği Bölümü, 2010 yılında Mühendislik Fakültesi bünyesinde kurulmuştur. Bölüm, kuruluşundan itibaren bölgenin teknoloji ekosistemine nitelikli yazılım mühendisleri kazandırma misyonuyla hareket etmektedir.",
      },
      {
        heading: "Büyüme ve Gelişim",
        text: "2013 yılında açılan Yüksek Lisans programı ve 2016 yılında başlayan Doktora programı ile bölüm, lisansüstü düzeyde de akademik üretim merkezine dönüşmüştür. Bugün itibarıyla 500'den fazla aktif öğrenci ve 1000'i aşkın mezunuyla büyük bir akademik topluluk oluşturulmuştur.",
      },
      {
        heading: "Kilometre Taşları",
        list: [
          "2010 – Bölümün Kurulması ve İlk Öğrenci Kabulü",
          "2013 – Yüksek Lisans Programının Açılması",
          "2014 – TÜBİTAK Tarafından İlk Araştırma Projesi Desteği",
          "2016 – Doktora Programının Başlaması",
          "2018 – Avrupa Üniversiteleriyle Erasmus+ Anlaşmalarının İmzalanması",
          "2020 – Yazılım Araştırma Merkezi'nin (YAZAR) Kurulması",
          "2022 – MÜDEK Akreditasyonunun Alınması",
          "2024 – 1000. Mezunun Diplomasını Alması",
        ],
      },
    ],
  },

  "bolum-hakkinda/misyon-vizyon": {
    title: "Misyon & Vizyon",
    subtitle: "Değerlerimiz ve geleceğe bakışımız",
    sections: [
      {
        heading: "Misyonumuz",
        text: "Evrensel bilim anlayışı ve etik değerler çerçevesinde, yazılım mühendisliğinin temel ilkelerini özümsemiş; problem çözme becerisi yüksek, araştırmacı ve yenilikçi mühendisler yetiştirmek; bilimsel araştırma ve geliştirme faaliyetleriyle topluma, ülkeye ve insanlığa katkı sağlamaktır.",
      },
      {
        heading: "Vizyonumuz",
        text: "Ulusal ve uluslararası düzeyde tanınan, sektörle güçlü işbirlikleri kuran, yenilikçi araştırmalar üreten ve öğrencilerini küresel kariyer fırsatlarına hazırlayan, Türkiye'nin önde gelen Yazılım Mühendisliği bölümlerinden biri olmaktır.",
      },
      {
        heading: "Temel Değerlerimiz",
        list: [
          "Bilimsel dürüstlük ve akademik etik",
          "Yenilikçilik ve yaratıcı düşünce",
          "Takım ruhu ve işbirliği",
          "Toplumsal sorumluluk bilinci",
          "Sürekli öğrenme ve gelişim",
          "Kapsayıcılık ve çeşitlilik",
        ],
      },
      {
        heading: "Program Çıktıları",
        list: [
          "Matematik, fen ve mühendislik bilgisini yazılım problemlerine uygulayabilme",
          "Gerçek dünya kısıtlarını göz önünde bulundurarak yazılım sistemi tasarlayabilme",
          "Disiplinler arası takımlarda etkin çalışabilme",
          "Mesleki ve etik sorumluluk bilincine sahip olma",
          "Yazılı ve sözlü iletişim kurabilme",
          "Yaşam boyu öğrenme gerekliliğini kavrama",
        ],
      },
    ],
  },

  "bolum-hakkinda/yonetim": {
    title: "Yönetim",
    subtitle: "Bölüm yönetim kadromuz",
    sections: [
      {
        heading: "Yönetim Kadrosu",
        cards: [
          { title: "Prof. Dr. Ahmet Yılmaz", description: "Bölüm Başkanı | Yapay Zeka ve Makine Öğrenmesi", badge: "Başkan" },
          { title: "Doç. Dr. Fatma Kaya", description: "Bölüm Başkan Yardımcısı | Yazılım Mühendisliği", badge: "Başkan Yrd." },
          { title: "Dr. Öğr. Üyesi Mehmet Demir", description: "Bölüm Sekreterya Koordinatörü | Veri Tabanı Sistemleri", badge: "Koordinatör" },
        ],
      },
      {
        heading: "Bölüm Kurulları",
        list: [
          "Bölüm Akademik Kurulu – Akademik kararların alındığı genel kurul",
          "Müfredat Komisyonu – Ders programlarını güncel tutan komisyon",
          "Akreditasyon Komisyonu – MÜDEK akreditasyon süreçlerini yürüten ekip",
          "Staj Koordinatörlüğü – Öğrenci stajlarını organize eden birim",
          "Erasmus Koordinatörlüğü – Uluslararası öğrenci değişim programları",
          "Öğrenci Konseyi – Öğrenci görüş ve taleplerini ileten meclis",
        ],
      },
    ],
  },

  "bolum-hakkinda/iletisim": {
    title: "İletişim",
    subtitle: "Bizimle iletişime geçin",
    sections: [
      {
        heading: "Adres ve İletişim Bilgileri",
        list: [
          "📍 Adres: Samsun Üniversitesi Mühendislik Fakültesi Ballıca Kampüsü, İstiklal Mh. Tekel Cd. 55420, 19 Mayıs, Samsun",
          "📞 Telefon: +90 (362) 313 0055",
          "📠 Faks: 0 (362) 313 0200",
          "📧 E-posta: muhendislik@samsun.edu.tr",
          "🌐 Web: https://yazilimmuhendisligi.samsun.edu.tr",
        ],
      },
    ],
  },
};
