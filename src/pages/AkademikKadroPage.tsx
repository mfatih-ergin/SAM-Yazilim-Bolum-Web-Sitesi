import { motion } from "framer-motion";
import { Link } from "wouter";
import { ExternalLink, GraduationCap } from "lucide-react";
import styles from "./AkademikKadroPage.module.css";

const BASE_PROFIL = "https://profil.samsun.edu.tr/Academic/About/";

function avatarUrl(name: string) {
  const encoded = encodeURIComponent(name);
  return `https://ui-avatars.com/api/?name=${encoded}&background=1e3a8a&color=fff&size=256&bold=true&format=png`;
}

interface StaffMember {
  name: string;
  title: string;
  role?: string;
  profileSlug: string;
  research?: string;
}

const ogretimUyeleri: StaffMember[] = [
  {
    name: "Muammer Türkoğlu",
    title: "Doç. Dr.",
    role: "Bölüm Başkanı",
    profileSlug: "muammer.turkoglu",
    research: "Yapay Zeka, Yazılım Mühendisliği",
  },
  {
    name: "Hüseyin Demir",
    title: "Prof. Dr.",
    role: "Öğretim Üyesi",
    profileSlug: "huseyin.demir",
    research: "Yazılım Mühendisliği, Veri Bilimleri",
  },
  {
    name: "Zafer Cömert",
    title: "Prof. Dr.",
    role: "Öğretim Üyesi",
    profileSlug: "zcomert",
    research: "Yapay Zeka, Tıbbi Görüntü İşleme",
  },
  {
    name: "Abdulkadir Karacı",
    title: "Doç. Dr.",
    role: "Öğretim Üyesi",
    profileSlug: "abdulkadir.karaci",
    research: "Yapay Zeka, Algoritmalar, Yazılım",
  },
  {
    name: "Selçuk Çakmak",
    title: "Doç. Dr.",
    role: "Öğretim Üyesi",
    profileSlug: "selcuk.cakmak",
    research: "Yazılım Mühendisliği",
  },
  {
    name: "Emel Soylu",
    title: "Dr. Öğr. Üyesi",
    role: "Bölüm Başkan Yardımcısı",
    profileSlug: "emel.soylu",
    research: "Yazılım Geliştirme, Bilgisayar Bilimleri",
  },
  {
    name: "Özgür Tonkal",
    title: "Dr. Öğr. Üyesi",
    role: "Bölüm Başkan Yardımcısı",
    profileSlug: "ozgur.tonkal",
    research: "Yazılım Mühendisliği, Veri Bilimi",
  },
  {
    name: "Alper Talha Karadeniz",
    title: "Dr. Öğr. Üyesi",
    role: "Öğretim Üyesi",
    profileSlug: "alper.karadeniz",
    research: "Bilgisayar Mühendisliği",
  },
  {
    name: "Nurettin Şenyer",
    title: "Dr. Öğr. Üyesi",
    role: "Öğretim Üyesi",
    profileSlug: "nurettin.senyer",
    research: "Yazılım Mühendisliği",
  },
];

const arastirmaGorevlileri: StaffMember[] = [
  {
    name: "Deniz Bora Küçük",
    title: "Arş. Gör.",
    profileSlug: "deniz.kucuk",
  },
  {
    name: "Ferhat Arat",
    title: "Arş. Gör.",
    profileSlug: "ferhat.arat",
  },
  {
    name: "Furkancan Demircan",
    title: "Arş. Gör.",
    profileSlug: "furkancan.demircan",
  },
  {
    name: "İlker Gür",
    title: "Arş. Gör.",
    profileSlug: "ilker.gur",
  },
  {
    name: "Ömer Durmuş",
    title: "Arş. Gör.",
    profileSlug: "omer.durmus",
  },
  {
    name: "Sarp Çoban",
    title: "Arş. Gör.",
    profileSlug: "sarp.coban",
  },
];

function StaffCard({ member, index }: { member: StaffMember; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: index * 0.07, ease: "easeOut" }}
      className={(styles.card + " group")}
    >

      <div className={styles.cardImageWrapper}>
        <img
          src={avatarUrl(member.name)}
          alt={member.name}
          className={styles.cardImage}
        />

        <span className={styles.cardBadge}>
          {member.title}
        </span>
      </div>

      <div className={styles.cardInfo}>
        <h3 className={styles.cardName}>{member.name}</h3>
        {member.role && (
          <p className={styles.cardRole}>{member.role}</p>
        )}
        {member.research && (
          <p className={styles.cardResearch}>{member.research}</p>
        )}
        <a
          href={`${BASE_PROFIL}${member.profileSlug}`}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.cardLink}
        >
          Profil Sayfası <ExternalLink className={styles.cardLinkIcon} />
        </a>
      </div>
    </motion.div>
  );
}

export default function AkademikKadroPage() {
  return (
    <div className={styles.container}>

      <section className={styles.headerSection}>
        <div className={styles.headerBgGradient} />
        <div className={styles.headerBgPattern} />
        <div className={styles.headerContent}>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <div className={styles.breadcrumb}>
              <Link href="/" className={styles.breadcrumbLink}>Ana Sayfa</Link>
              <span>/</span>
              <span className={styles.breadcrumbCurrent}>Akademik Kadro</span>
            </div>
            <h1 className={styles.pageTitle}>Akademik Kadro</h1>
            <p className={styles.pageDescription}>
              Bölümümüzün deneyimli öğretim üyeleri ve araştırma görevlileri
            </p>
          </motion.div>
        </div>
      </section>

      <div className={styles.mainContent}>

        <section>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className={styles.sectionHeader}
          >
            <div className={styles.sectionTitleContainer}>
              <GraduationCap className={styles.sectionIcon} />
              <h2 className={styles.sectionTitle}>
                Öğretim Üyeleri
              </h2>
            </div>
            <p className={styles.sectionSubtitle}>{ogretimUyeleri.length} öğretim üyesi</p>
          </motion.div>
          <div className={styles.gridContainer}>
            {ogretimUyeleri.map((member, i) => (
              <StaffCard key={member.profileSlug} member={member} index={i} />
            ))}
          </div>
        </section>

        <section>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className={styles.sectionHeader}
          >
            <div className={styles.sectionTitleContainer}>
              <GraduationCap className={styles.sectionIcon} />
              <h2 className={styles.sectionTitle}>
                Araştırma Görevlileri
              </h2>
            </div>
            <p className={styles.sectionSubtitle}>{arastirmaGorevlileri.length} araştırma görevlisi</p>
          </motion.div>
          <div className={styles.gridContainer}>
            {arastirmaGorevlileri.map((member, i) => (
              <StaffCard key={member.profileSlug} member={member} index={i} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
