import { motion } from "framer-motion";
import { Link } from "wouter";
import { ExternalLink, GraduationCap } from "lucide-react";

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
      className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow group"
    >
      {/* Photo */}
      <div className="relative bg-muted flex items-center justify-center h-52 overflow-hidden">
        <img
          src={avatarUrl(member.name)}
          alt={member.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {/* Title badge */}
        <span className="absolute top-3 left-3 text-xs font-semibold px-2.5 py-1 rounded-full bg-primary text-primary-foreground shadow">
          {member.title}
        </span>
      </div>

      {/* Info */}
      <div className="p-5">
        <h3 className="text-base font-bold text-foreground leading-tight">{member.name}</h3>
        {member.role && (
          <p className="mt-1 text-xs font-medium text-primary">{member.role}</p>
        )}
        {member.research && (
          <p className="mt-2 text-xs text-muted-foreground leading-relaxed">{member.research}</p>
        )}
        <a
          href={`${BASE_PROFIL}${member.profileSlug}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:underline"
        >
          Profil Sayfası <ExternalLink className="w-3 h-3" />
        </a>
      </div>
    </motion.div>
  );
}

export default function AkademikKadroPage() {
  return (
    <div className="w-full min-h-screen bg-background pb-24">
      {/* Header Banner */}
      <section className="bg-primary pt-32 pb-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary to-primary/80" />
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 50%, white 1px, transparent 1px), radial-gradient(circle at 80% 50%, white 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <div className="flex items-center gap-2 text-white/60 text-sm font-medium mb-4">
              <Link href="/" className="hover:text-white transition-colors">Ana Sayfa</Link>
              <span>/</span>
              <span className="text-white font-semibold">Akademik Kadro</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Akademik Kadro</h1>
            <p className="text-white/70 text-lg max-w-2xl">
              Bölümümüzün deneyimli öğretim üyeleri ve araştırma görevlileri
            </p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-20">

        {/* Öğretim Üyeleri */}
        <section>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-10"
          >
            <div className="flex items-center gap-3 mb-2">
              <GraduationCap className="w-6 h-6 text-primary" />
              <h2 className="text-2xl font-bold text-foreground border-l-4 border-primary pl-4">
                Öğretim Üyeleri
              </h2>
            </div>
            <p className="text-muted-foreground ml-13">{ogretimUyeleri.length} öğretim üyesi</p>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {ogretimUyeleri.map((member, i) => (
              <StaffCard key={member.profileSlug} member={member} index={i} />
            ))}
          </div>
        </section>

        {/* Araştırma Görevlileri */}
        <section>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-10"
          >
            <div className="flex items-center gap-3 mb-2">
              <GraduationCap className="w-6 h-6 text-primary" />
              <h2 className="text-2xl font-bold text-foreground border-l-4 border-primary pl-4">
                Araştırma Görevlileri
              </h2>
            </div>
            <p className="text-muted-foreground ml-13">{arastirmaGorevlileri.length} araştırma görevlisi</p>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {arastirmaGorevlileri.map((member, i) => (
              <StaffCard key={member.profileSlug} member={member} index={i} />
            ))}
          </div>
        </section>

        {/* Source link */}
        <div className="text-center">
          <a
            href="https://profil.samsun.edu.tr/Department/SubUnit/yazilimmuhendisligi"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
          >
            <ExternalLink className="w-4 h-4" />
            Kaynak: profil.samsun.edu.tr · Yazılım Mühendisliği Bölümü
          </a>
        </div>
      </div>
    </div>
  );
}
