export interface PageData {
  title: string;
  subtitle?: string;
  sections: Section[];
}

export interface Section {
  heading?: string;
  text?: string;
  list?: string[];
  cards?: Card[];
  table?: TableData;
}

export interface Card {
  title: string;
  description: string;
  badge?: string;
}

export interface TableData {
  headers: string[];
  rows: string[][];
}

const pages: Record<string, PageData> = {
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
          "📍 Adres: Samsun Üniversitesi Mühendislik Fakültesi, Yazılım Mühendisliği Bölümü, Ballıca Kampüsü, Ondokuzmayıs / Samsun",
          "📞 Telefon: +90 (362) 313 00 55",
          "📠 Faks: +90 (362) 313 00 56",
          "📧 E-posta: yazilim@samsun.edu.tr",
          "🌐 Web: https://yazilimmuhendisligi.samsun.edu.tr",
        ],
      },
      {
        heading: "Çalışma Saatleri",
        list: [
          "Pazartesi – Cuma: 08:30 – 17:30",
          "Cumartesi – Pazar: Kapalı",
          "Resmi Tatiller: Kapalı",
        ],
      },
      {
        heading: "Bölüm Personel İletişim",
        cards: [
          { title: "Öğrenci İşleri Birimi", description: "ogrenci.isleri@yazilim.samsun.edu.tr | Dahili: 1120", badge: "İletişim" },
          { title: "Akademik Sekreterlik", description: "sekreter@yazilim.samsun.edu.tr | Dahili: 1121", badge: "İletişim" },
          { title: "Staj Koordinatörlüğü", description: "staj@yazilim.samsun.edu.tr | Dahili: 1125", badge: "İletişim" },
        ],
      },
    ],
  },

  "akademik-kadro/ogretim-uyeleri": {
    title: "Öğretim Üyeleri",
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

  "lisans-programi/ders-plani": {
    title: "Ders Planı",
    subtitle: "4 yıllık lisans müfredatımız",
    sections: [
      {
        heading: "1. Sınıf – Temel Dersler",
        table: {
          headers: ["Dönem", "Ders Adı", "Kredi", "AKTS"],
          rows: [
            ["Güz", "Algoritma ve Programlamaya Giriş", "3+1", "6"],
            ["Güz", "Matematik I", "4+0", "6"],
            ["Güz", "Fizik I", "3+1", "5"],
            ["Güz", "Türk Dili I", "2+0", "2"],
            ["Güz", "Atatürk İlkeleri I", "2+0", "2"],
            ["Bahar", "Nesne Yönelimli Programlama", "3+1", "6"],
            ["Bahar", "Matematik II", "4+0", "6"],
            ["Bahar", "Ayrık Matematik", "3+0", "5"],
            ["Bahar", "Türk Dili II", "2+0", "2"],
            ["Bahar", "Atatürk İlkeleri II", "2+0", "2"],
          ],
        },
      },
      {
        heading: "2. Sınıf – Temel Mühendislik",
        table: {
          headers: ["Dönem", "Ders Adı", "Kredi", "AKTS"],
          rows: [
            ["Güz", "Veri Yapıları ve Algoritmalar", "3+1", "6"],
            ["Güz", "Bilgisayar Organizasyonu", "3+0", "5"],
            ["Güz", "Olasılık ve İstatistik", "3+0", "5"],
            ["Güz", "Web Programlama", "2+2", "5"],
            ["Bahar", "İşletim Sistemleri", "3+1", "6"],
            ["Bahar", "Veritabanı Sistemleri", "3+1", "6"],
            ["Bahar", "Yazılım Mühendisliğine Giriş", "3+0", "5"],
            ["Bahar", "Bilgisayar Ağları", "3+0", "5"],
          ],
        },
      },
      {
        heading: "3. Sınıf – Uzmanlık Dersleri",
        list: [
          "Yazılım Tasarımı ve Mimarisi",
          "Yapay Zeka",
          "Mobil Uygulama Geliştirme",
          "Yazılım Test ve Doğrulama",
          "Proje Yönetimi",
          "Makine Öğrenmesi",
          "Siber Güvenliğe Giriş",
          "İnsan-Bilgisayar Etkileşimi",
        ],
      },
      {
        heading: "4. Sınıf – Bitirme Projesi ve Seçmeli Dersler",
        list: [
          "Yazılım Mühendisliği Bitirme Projesi I",
          "Yazılım Mühendisliği Bitirme Projesi II",
          "Derin Öğrenme",
          "Bulut Bilişim",
          "Dağıtık Sistemler",
          "Büyük Veri Analitiği",
          "Blockchain Teknolojileri",
          "Nesnelerin İnterneti (IoT)",
        ],
      },
    ],
  },

  "lisans-programi/staj": {
    title: "Staj",
    subtitle: "Endüstriyel deneyim kazanım süreci",
    sections: [
      {
        heading: "Staj Hakkında",
        text: "Yazılım Mühendisliği bölümü öğrencileri, lisans eğitimleri süresince toplamda 60 iş günü zorunlu staj yapmakla yükümlüdür. Staj, öğrencilerin teorik bilgilerini gerçek dünya uygulamalarıyla pekiştirmesini ve sektörle erken dönemde temas kurmasını sağlar.",
      },
      {
        heading: "Staj Türleri",
        cards: [
          { title: "Yazılım Geliştirme Stajı (30 gün)", description: "3. sınıf sonrasında yapılır. Yazılım geliştirme süreçlerinde aktif yer alınır.", badge: "Zorunlu" },
          { title: "Proje/Araştırma Stajı (30 gün)", description: "4. sınıf öncesinde yapılır. Proje yönetimi veya araştırma odaklı çalışma yapılır.", badge: "Zorunlu" },
          { title: "Ek Gönüllü Staj", description: "Yukarıdaki zorunlu stajlara ek olarak yapılabilir, öğrencinin CV'sine değer katar.", badge: "Gönüllü" },
        ],
      },
      {
        heading: "Staj Başvuru Süreci",
        list: [
          "1. İş yeri bulma: Öğrenci kendi iş yerini bulabilir ya da Kariyer Merkezi listesinden seçim yapabilir",
          "2. Staj başvuru formu doldurulur ve danışman onayına sunulur",
          "3. İşveren ile 'Staj Protokolü' imzalanır",
          "4. Staj dönemi boyunca günlük staj defteri tutulur",
          "5. Staj bitiminde 'Staj Değerlendirme Formu' işveren tarafından doldurulur",
          "6. Staj raporu hazırlanarak Staj Komisyonu'na teslim edilir",
          "7. Komisyon onayı ile staj tamamlanmış sayılır",
        ],
      },
    ],
  },

  "arastirma/laboratuvarlar": {
    title: "Laboratuvarlar",
    subtitle: "Araştırma ve uygulama altyapımız",
    sections: [
      {
        heading: "Araştırma Laboratuvarlarımız",
        cards: [
          { title: "Yapay Zeka ve Makine Öğrenmesi Lab.", description: "GPU kümesi, yüksek performanslı hesaplama sunucuları ve derin öğrenme araçlarıyla donatılmış tam teşekküllü araştırma ortamı. 8 GPU'lu 3 sunucu ile hizmet verir.", badge: "YZMÖ-Lab" },
          { title: "Siber Güvenlik Araştırma Lab.", description: "Sızma testi araçları, izole ağ ortamları ve adli bilişim sistemlerini içeren güvenlik araştırma laboratuvarı.", badge: "SIBGÜV-Lab" },
          { title: "Yazılım Geliştirme Lab.", description: "50 iş istasyonuyla öğrencilerin proje geliştirmesi için tasarlanmış modern laboratuvar ortamı.", badge: "YAZGEL-Lab" },
          { title: "Nesnelerin İnterneti (IoT) Lab.", description: "Raspberry Pi, Arduino, sensörler ve gömülü sistemlerle donanmış prototipleme ortamı.", badge: "IOT-Lab" },
          { title: "Büyük Veri ve Veri Analitiği Lab.", description: "Hadoop, Spark ve Kafka altyapısıyla büyük ölçekli veri işleme çalışmaları yürütülür.", badge: "BİG-Lab" },
          { title: "İnsan-Bilgisayar Etkileşimi Lab.", description: "Göz izleme, VR/AR cihazları ve kullanılabilirlik test araçlarını barındıran deneyim laboratuvarı.", badge: "İBE-Lab" },
        ],
      },
    ],
  },

  "arastirma/projeler": {
    title: "Araştırma Projeleri",
    subtitle: "Yürütülmekte olan ve tamamlanan projelerimiz",
    sections: [
      {
        heading: "Devam Eden Projeler",
        cards: [
          { title: "Otonom İHA Sürüsü Kontrol Yazılımı", description: "TÜBİTAK 1001 | 2023-2026 | Birden fazla İHA'nın koordineli hareketini sağlayan yapay zeka tabanlı kontrol sistemi.", badge: "TÜBİTAK 1001" },
          { title: "Sağlık Verilerinden Hastalık Tahmini", description: "Sağlık Bakanlığı İşbirliği | 2024-2026 | Derin öğrenme yöntemleriyle erken tanı sistemleri geliştirme.", badge: "Bakanlık" },
          { title: "Akıllı Şehir Veri Platformu", description: "Samsun Büyükşehir Belediyesi | 2023-2025 | Kent verilerinin toplanması, analizi ve görselleştirilmesi.", badge: "Belediye" },
          { title: "Federated Learning Güvenlik Analizi", description: "Avrupa Horizon 2020 | 2024-2027 | Dağıtık makine öğrenmesi sistemlerinde gizlilik ve güvenlik.", badge: "Horizon" },
        ],
      },
      {
        heading: "Tamamlanan Projeler (Son 3 Yıl)",
        cards: [
          { title: "Doğal Dil İşleme Türkçe Duygu Analizi", description: "TÜBİTAK 3501 | 2021-2023 | Türkçe sosyal medya verilerinden duygu sınıflandırma modeli.", badge: "Tamamlandı" },
          { title: "Blok Zinciri Tabanlı Diploma Doğrulama", description: "YÖK İşbirliği | 2022-2023 | Manipüle edilemeyen diploma doğrulama sistemi.", badge: "Tamamlandı" },
        ],
      },
    ],
  },

  "arastirma/yayinlar": {
    title: "Yayınlar",
    subtitle: "Akademik yayınlarımız ve atıf istatistiklerimiz",
    sections: [
      {
        heading: "2024 Yılı Seçili Yayınlar",
        cards: [
          { title: "Deep Federated Anomaly Detection in IoT Networks", description: "IEEE Transactions on Neural Networks | Yılmaz A., Kaya F. | DOI: 10.1109/TNNLS.2024.001", badge: "Q1" },
          { title: "Turkish Sentiment Analysis with BERT Fine-Tuning", description: "Expert Systems with Applications | Arslan Z., Koç A. | DOI: 10.1016/j.eswa.2024.002", badge: "Q1" },
          { title: "Blockchain-Based Academic Credential Verification", description: "Computers & Security | Şahin H., Öztürk K. | DOI: 10.1016/j.cose.2024.003", badge: "Q2" },
          { title: "UAV Swarm Control with Multi-Agent Reinforcement Learning", description: "Aerospace Science and Technology | Yılmaz A., Demir M. | DOI: 10.1016/j.ast.2024.004", badge: "Q1" },
        ],
      },
      {
        heading: "Yayın İstatistikleri",
        table: {
          headers: ["Yıl", "SCI/SSCI Makale", "Konferans Bildirisi", "Toplam Atıf", "H-İndeks"],
          rows: [
            ["2024", "18", "12", "520", "—"],
            ["2023", "15", "10", "410", "—"],
            ["2022", "12", "9", "310", "—"],
            ["2021", "10", "8", "245", "—"],
            ["Toplam", "55+", "39+", "1485+", "22"],
          ],
        },
      },
    ],
  },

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

  "ogrenci-isleri/kariyer-merkezi": {
    title: "Kariyer Merkezi",
    subtitle: "Kariyerinize güçlü bir başlangıç yapın",
    sections: [
      {
        heading: "Kariyer Merkezi Hakkında",
        text: "Bölüm Kariyer Merkezi, öğrencilerimizin mezuniyet sonrası kariyer hedeflerine ulaşmalarını desteklemek amacıyla kurulmuştur. Staj fırsatları, CV yazma atölyeleri, mülakat hazırlık programları ve iş fırsatları konularında kapsamlı destek sunmaktadır.",
      },
      {
        heading: "Sunulan Hizmetler",
        cards: [
          { title: "Staj Borsası", description: "50'den fazla partner firmada staj fırsatlarını takip edin ve doğrudan başvurun.", badge: "Aktif" },
          { title: "CV & LinkedIn Danışmanlığı", description: "Uzman akademisyenler ve kariyer danışmanlarından birebir geri bildirim alın.", badge: "Randevu Al" },
          { title: "Mülakat Simülasyonu", description: "Gerçek mülakat ortamını simüle eden pratik oturumlarla sürece hazırlanın.", badge: "Kayıt Açık" },
          { title: "Kariyer Günleri", description: "Her dönem düzenlenen Kariyer Günleri'nde işverenlerle yüz yüze görüşme fırsatı yakalayın.", badge: "Dönemsel" },
          { title: "Sertifika Programları", description: "AWS, Google Cloud, Microsoft Azure ve diğer platformlarda indirimli sertifika programları.", badge: "İndirimli" },
          { title: "Alumni Mentor Ağı", description: "Sektörde deneyimli mezunlarımızla bağlantı kurarak kariyer tavsiyesi alın.", badge: "Ücretsiz" },
        ],
      },
      {
        heading: "Partner Firmalar",
        list: [
          "Aselsan – Savunma Sanayii",
          "Turkcell Teknoloji – Telekomünikasyon",
          "Arçelik A.Ş. – Tüketici Elektroniği",
          "Logo Yazılım – ERP & CRM Çözümleri",
          "Netaş – Telekom Yazılımları",
          "Havelsan – Savunma ve Simülasyon",
          "STM – Stratejik Teknolojiler",
          "Intertech – Finans Teknolojileri",
        ],
      },
    ],
  },
};

export default pages;
