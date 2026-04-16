import type { PageData } from "../types";

export const arastirmaPages: Record<string, PageData> = {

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
};
