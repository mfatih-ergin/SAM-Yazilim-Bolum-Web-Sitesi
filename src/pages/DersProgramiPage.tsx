import React from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import styles from "./DersProgramiPage.module.css";
import subStyles from "./SubPage.module.css";

interface Ders {
  kodu: string;
  adi: string;
  kredi: number;
  akts: number;
}

interface SinifProgrami {
  sinif: number;
  guz: Ders[];
  bahar: Ders[];
}

const dersProgrami: SinifProgrami[] = [
  {
    sinif: 1,
    guz: [
      { kodu: "ATI101", adi: "Atatürk İlkeleri ve İnkılap Tarihi I", kredi: 2, akts: 2 },
      { kodu: "FİZ101", adi: "Fizik I", kredi: 3, akts: 5 },
      { kodu: "İSG111", adi: "İş Sağlığı ve Güvenliği I", kredi: 2, akts: 2 },
      { kodu: "MAT101", adi: "Matematik I", kredi: 4, akts: 6 },
      { kodu: "TDI101", adi: "Türk Dili I", kredi: 2, akts: 2 },
      { kodu: "YDİ101", adi: "Yabancı Dil I", kredi: 2, akts: 2 },
      { kodu: "YZM101", adi: "Programlamaya Giriş I", kredi: 3, akts: 6 },
      { kodu: "YZM103", adi: "Yazılım Mühendisliğine Giriş", kredi: 2, akts: 4 },
      { kodu: "YZM105", adi: "Algoritma Tasarımı", kredi: 2, akts: 3 },
      { kodu: "YZM107", adi: "Bilgisayar Bilimlerine Giriş", kredi: 2, akts: 4 },
    ],
    bahar: [
      { kodu: "ATI102", adi: "Atatürk İlkeleri ve İnkılap Tarihi II", kredi: 2, akts: 2 },
      { kodu: "FİZ102", adi: "Fizik II", kredi: 3, akts: 5 },
      { kodu: "İSG112", adi: "İş Sağlığı ve Güvenliği II", kredi: 2, akts: 2 },
      { kodu: "MAT102", adi: "Matematik II", kredi: 4, akts: 6 },
      { kodu: "MAT104", adi: "Ayrık Matematik", kredi: 3, akts: 4 },
      { kodu: "MÜH102", adi: "Mühendislikte Sosyal Konular", kredi: 2, akts: 2 },
      { kodu: "TDI102", adi: "Türk Dili II", kredi: 2, akts: 2 },
      { kodu: "YDİ102", adi: "Yabancı Dil II", kredi: 2, akts: 2 },
      { kodu: "YZM102", adi: "Programlamaya Giriş II", kredi: 3, akts: 6 },
      { kodu: "YZM104", adi: "Bilgisayar Mimarisi ve Organizasyonu", kredi: 3, akts: 5 },
    ]
  },
  {
    sinif: 2,
    guz: [
      { kodu: "MAT203", adi: "Lineer Cebir", kredi: 3, akts: 4 },
      { kodu: "OBDE201", adi: "Bilimin Doğası ve Eleştirel Düşünce", kredi: 2, akts: 2 },
      { kodu: "OYDİ201", adi: "Akademik İngilizce I", kredi: 2, akts: 3 },
      { kodu: "YZM201", adi: "Yazılım Tasarımı ve Modelleme", kredi: 3, akts: 4 },
      { kodu: "YZM203", adi: "Nesne Yönelimli Programlama", kredi: 3, akts: 5 },
      { kodu: "YZM205", adi: "Nesne Yönelimli Programlama Lab.", kredi: 1, akts: 4 },
      { kodu: "YZM207", adi: "Mantık Devreleri", kredi: 4, akts: 5 },
      { kodu: "YZM209", adi: "Sayısal Görüntü İşleme", kredi: 3, akts: 3 },
    ],
    bahar: [
      { kodu: "MAT204", adi: "Diferansiyel Denklemler", kredi: 4, akts: 6 },
      { kodu: "OYDİ202", adi: "Akademik İngilizce II", kredi: 2, akts: 3 },
      { kodu: "STJ100", adi: "Staj I", kredi: 0, akts: 10 },
      { kodu: "YZM202", adi: "Veri Yapıları ve Algoritmalar", kredi: 2, akts: 5 },
      { kodu: "YZM204", adi: "Veri Yapıları ve Algoritmalar Lab.", kredi: 1, akts: 4 },
      { kodu: "YZM206", adi: "Olasılık ve İstatistik", kredi: 2, akts: 3 },
      { kodu: "YZM208", adi: "Grafik Arayüz Tasarımı", kredi: 3, akts: 6 },
      { kodu: "YZM210", adi: "Araştırma Yöntemleri ve Etik", kredi: 3, akts: 3 },
    ]
  },
  {
    sinif: 3,
    guz: [
      { kodu: "MAT301", adi: "Numerik Yöntemler", kredi: 3, akts: 4 },
      { kodu: "OYDİ301", adi: "Akademik İngilizce III", kredi: 2, akts: 3 },
      { kodu: "YZM301", adi: "Yazılım Gerçekleme ve Test", kredi: 3, akts: 3 },
      { kodu: "YZM303", adi: "Bilgisayar Ağları ve Veri İletişimi", kredi: 2, akts: 3 },
      { kodu: "YZM305", adi: "Veri Tabanı ve Yönetim Sistemleri Lab.", kredi: 1, akts: 3 },
      { kodu: "YZM307", adi: "Veri Tabanı ve Yönetim Sistemleri", kredi: 2, akts: 4 },
      { kodu: "YZM309", adi: "Web Programlama", kredi: 3, akts: 4 },
      { kodu: "OSD301", adi: "ORTAK SEÇMELİ DERS HAVUZU[0-1]", kredi: 2, akts: 3 },
      { kodu: "YZMSEÇ005", adi: "Mesleki Seçmeli Ders Havuzu[0-1]", kredi: 3, akts: 6 },
    ],
    bahar: [
      { kodu: "OYDİ302", adi: "Akademik İngilizce IV", kredi: 2, akts: 3 },
      { kodu: "STJ200", adi: "Staj II", kredi: 0, akts: 10 },
      { kodu: "YZM302", adi: "Mikroişlemciler ve Programlama", kredi: 2, akts: 3 },
      { kodu: "YZM304", adi: "Mobil Uygulama Geliştirme", kredi: 2, akts: 4 },
      { kodu: "YZM306", adi: "İşletim Sistemleri", kredi: 2, akts: 3 },
      { kodu: "YZM308", adi: "Yapay Zeka", kredi: 2, akts: 3 },
      { kodu: "YZM310", adi: "Bitirme Projesi I", kredi: 1, akts: 2 },
      { kodu: "OSD302", adi: "ORTAK SEÇMELİ DERS HAVUZU[0-1]", kredi: 2, akts: 3 },
      { kodu: "YZMSEÇ006", adi: "Mesleki Seçmeli Ders Havuzu[0-2]", kredi: 3, akts: 6 },
    ]
  },
  {
    sinif: 4,
    guz: [
      { kodu: "YZM401", adi: "Bitirme Projesi II", kredi: 1, akts: 6 },
      { kodu: "YZMSEÇ007", adi: "Mesleki Seçmeli Ders Havuzu[0-4]", kredi: 3, akts: 6 },
    ],
    bahar: [
      { kodu: "YZM402", adi: "İşletmede Mesleki Eğitim", kredi: 15, akts: 30 },
      { kodu: "YZMSEÇ008", adi: "Mesleki Seçmeli Ders Havuzu[0-5]", kredi: 3, akts: 6 },
    ]
  }
];

export default function DersProgramiPage() {
  return (
    <div className={styles.pageContainer}>

      <section className={subStyles.headerSection}>
        <div className={subStyles.headerBgGradient} />
        <div className={subStyles.headerBgPattern} />
        <div className={subStyles.headerContent}>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <div className={subStyles.breadcrumb}>
              <Link href="/" className={subStyles.breadcrumbLink}>Ana Sayfa</Link>
              <span>/</span>
              <span className={subStyles.breadcrumbCategory}>Lisans</span>
              <span>/</span>
              <span className={subStyles.breadcrumbCurrent}>Ders Programı</span>
            </div>
            <h1 className={subStyles.pageTitle}>Ders Programı</h1>
            <p className={subStyles.pageSubtitle}>Yazılım Mühendisliği bölümü detaylı lisans müfredatı</p>
          </motion.div>
        </div>
      </section>

      <section className={styles.contentSection}>
        <div className={styles.container}>
          {dersProgrami.map((program, index) => (
            <div key={program.sinif} className={styles.classSection}>
              <motion.h2
                className={styles.classSectionTitle}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.1 * index }}
              >
                {program.sinif}. Sınıf
              </motion.h2>

              <div className={styles.semestersContainer}>

                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 * index }}
                  className={styles.semesterCard}
                >
                  <div className={styles.cardHeader}>
                    <h3 className={styles.cardTitle}>Güz Dönemi</h3>
                  </div>

                  <div className={styles.tableWrapper}>
                    {program.guz.length > 0 ? (
                      <table className={styles.modernTable}>
                        <thead>
                          <tr>
                            <th>Ders Kodu</th>
                            <th>Müfredat Ders Adı</th>
                            <th>Krd</th>
                            <th>AKTS</th>
                          </tr>
                        </thead>
                        <tbody>
                          {program.guz.map((ders) => (
                            <tr key={ders.kodu}>
                              <td className={styles.courseCode}>{ders.kodu}</td>
                              <td className={styles.courseName}>{ders.adi}</td>
                              <td className={styles.courseCredit}>{ders.kredi}</td>
                              <td className={styles.courseEcts}>
                                <span className={styles.ectsBadge}>{ders.akts}</span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    ) : (
                      <div className={styles.emptyState}>
                        <p>Ders programı yakında eklenecektir.</p>
                      </div>
                    )}
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 * index }}
                  className={styles.semesterCard}
                >
                  <div className={styles.cardHeader}>
                    <h3 className={styles.cardTitle}>Bahar Dönemi</h3>
                  </div>

                  <div className={styles.tableWrapper}>
                    {program.bahar.length > 0 ? (
                      <table className={styles.modernTable}>
                        <thead>
                          <tr>
                            <th>Ders Kodu</th>
                            <th>Müfredat Ders Adı</th>
                            <th>Krd</th>
                            <th>AKTS</th>
                          </tr>
                        </thead>
                        <tbody>
                          {program.bahar.map((ders) => (
                            <tr key={ders.kodu}>
                              <td className={styles.courseCode}>{ders.kodu}</td>
                              <td className={styles.courseName}>{ders.adi}</td>
                              <td className={styles.courseCredit}>{ders.kredi}</td>
                              <td className={styles.courseEcts}>
                                <span className={styles.ectsBadge}>{ders.akts}</span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    ) : (
                      <div className={styles.emptyState}>
                        <p>Ders programı yakında eklenecektir.</p>
                      </div>
                    )}
                  </div>
                </motion.div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
