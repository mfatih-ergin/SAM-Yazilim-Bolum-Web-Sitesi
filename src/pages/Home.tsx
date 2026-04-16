import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, Users, GraduationCap, FolderKanban, Award, BookOpen, Handshake, Target, Calendar, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import styles from "./Home.module.css";

const FadeIn = ({ children, delay = 0, className }: { children: React.ReactNode, delay?: number, className?: string }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.7, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
    className={className}
  >
    {children}
  </motion.div>
);

const stats = [
  { icon: Users, value: "500+", label: "Öğrenci" },
  { icon: GraduationCap, value: "25+", label: "Akademisyen" },
  { icon: FolderKanban, value: "50+", label: "Ar-Ge Projesi" },
  { icon: Award, value: "1000+", label: "Mezun" },
];

const news = [
  {
    id: 1,
    date: "15 Ekim 2024",
    category: "Duyuru",
    title: "TÜBİTAK 2209-A Projeleri Kabul Edilen Öğrencilerimiz",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=800&auto=format&fit=crop", // programming desk
    abstract: "Bölümümüz öğrencilerinin danışman hocaları eşliğinde sunduğu 12 proje TÜBİTAK tarafından desteklenmeye hak kazandı."
  },
  {
    id: 2,
    date: "10 Ekim 2024",
    category: "Etkinlik",
    title: "Sektör Günleri: Yapay Zeka ve Gelecek",
    image: "https://images.unsplash.com/photo-1591453089816-0fbb971b454c?q=80&w=800&auto=format&fit=crop", // AI tech abstract
    abstract: "Önde gelen teknoloji firmalarının yöneticileri ile öğrencilerimizi buluşturduğumuz Sektör Günleri etkinliğimiz başlıyor."
  },
  {
    id: 3,
    date: "05 Ekim 2024",
    category: "Haber",
    title: "Uluslararası Yazılım Testleri Konferansına Ev Sahipliği Yaptık",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=800&auto=format&fit=crop", // conference
    abstract: "Dünyanın dört bir yanından akademisyenlerin katıldığı konferans üniversitemiz ev sahipliğinde gerçekleştirildi."
  }
];

const projects = [
  {
    id: 1,
    title: "Otonom İHA Sürüsü Kontrol Yazılımı",
    tags: ["Yapay Zeka", "Robotics", "C++"],
    description: "Savunma sanayine yönelik geliştirilen, birden fazla İHA'nın koordineli hareketini sağlayan yapay zeka tabanlı kontrol sistemi."
  },
  {
    id: 2,
    title: "Medikal Görüntü Analiz Platformu",
    tags: ["Derin Öğrenme", "Sağlık", "Python"],
    description: "MR ve Tomografi görüntülerinden anomali tespiti yapan, hastanelerde kullanıma uygun yüksek doğruluklu teşhis asistanı."
  },
  {
    id: 3,
    title: "Akıllı Şehir Trafik Optimizasyonu",
    tags: ["IoT", "Büyük Veri", "Node.js"],
    description: "Kavşaklardaki sensörlerden gelen anlık verilerle sinyalizasyon sürelerini optimize eden akıllı sistem."
  }
];

export default function Home() {
  return (
    <div className={styles.container}>

      <section className={styles.heroSection}>

        <div className={styles.heroBg}>
          <div className={styles.heroBgLayer1} />
          <div className={styles.heroBgLayer2} />
          <div className={styles.heroBgLayer3} />
        </div>

        <div className={styles.heroContent}>
          <div className={styles.heroInner}>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className={styles.heroTitle}
            >
              Yazılım<br />Mühendisliği
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className={styles.heroDescription}
            >
              Yenilikçi teknolojiler ışığında, küresel standartlarda yazılım mühendisleri yetiştirerek geleceği şekillendiriyoruz. Sınırları aşan bir eğitim deneyimi sizi bekliyor.
            </motion.p>
          </div>
        </div>
      </section>

      <section className={styles.statsSection}>
        <div className={styles.statsGrid}>
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
              className={(styles.statCard + " group")}
            >
              <div className={styles.statIconWrapper}>
                <stat.icon className={styles.statIcon} />
              </div>
              <div>
                <h4 className={styles.statValue}>{stat.value}</h4>
                <p className={styles.statLabel}>{stat.label}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className={styles.aboutSection}>
        <div className={styles.aboutContainer}>
          <div className={styles.aboutGrid}>
            <FadeIn>
              <div className={styles.aboutImageContainer}>

                <div className={styles.aboutImageGlow} />
                <div className={styles.aboutImageWrapper}>

                  <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200&auto=format&fit=crop" alt="Öğrenciler" className={styles.aboutImage} />
                </div>

                <div className={styles.aboutBadge}>
                  <div className={styles.aboutBadgeFlex}>
                    <div className={styles.aboutBadgeIconWrapper}>
                      <Target className={styles.aboutBadgeIcon} />
                    </div>
                    <div>
                      <h5 className={styles.aboutBadgeTitle}>Yenilikçi Vizyon</h5>
                      <p className={styles.aboutBadgeDesc}>Sektörün ihtiyaçlarına yönelik uygulamalı eğitim modeli.</p>
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={0.2} className={styles.aboutContent}>
              <div className={styles.sectionTag}>
                <span className={styles.sectionTagDot} />
                Hakkımızda
              </div>
              <h2 className={styles.aboutTitle}>
                Geleceğin Yazılım <br />
                <span className={styles.highlightText}>
                  Liderlerini Yetiştiriyoruz
                </span>
              </h2>
              <p className={styles.aboutText}>
                Samsun Üniversitesi Yazılım Mühendisliği Bölümü olarak, hızla değişen teknoloji dünyasında sadece teknolojiyi kullanan değil, teknolojiyi üreten ve yönlendiren mühendisler yetiştirmeyi hedefliyoruz.
              </p>
              <p className={styles.aboutSubText}>
                Modern laboratuvarlarımız, güçlü akademik kadromuz ve sanayi işbirliklerimiz ile öğrencilerimize teorik bilginin ötesinde, pratik uygulama ve proje geliştirme imkanları sunuyoruz.
              </p>

              <div className={styles.aboutAction}>
                <Link href="/bolum-hakkinda/misyon-vizyon" className={(styles.primaryButton + " group")}>
                  Daha Fazla Bilgi
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <section className={styles.whyUsSection}>
        <div className={styles.whyUsBgImage} />

        <div className={styles.whyUsContainer}>
          <FadeIn className={styles.whyUsHeader}>
            <h2 className={styles.whyUsTitle}>Neden Biz?</h2>
            <p className={styles.whyUsDesc}>Kariyer yolculuğunuzda size rehberlik edecek güçlü yönlerimiz ve avantajlarımız.</p>
          </FadeIn>

          <div className={styles.whyUsGrid}>
            {[
              { icon: BookOpen, title: "Modern Eğitim Müfredatı", desc: "Sektörün güncel ihtiyaçları doğrultusunda sürekli güncellenen, proje tabanlı ve uygulamalı ders planı." },
              { icon: Handshake, title: "Güçlü Sanayi İşbirlikleri", desc: "Önde gelen teknoloji firmaları ile yapılan protokoller sayesinde gerçek hayat projelerinde yer alma fırsatı." },
              { icon: Target, title: "Kapsamlı Kariyer Desteği", desc: "Staj bulma, mülakat hazırlığı ve kariyer planlama süreçlerinde uzman kadromuzla birebir destek." }
            ].map((feature, i) => (
              <FadeIn key={feature.title} delay={i * 0.1}>
                <div className={styles.whyUsCard}>
                  <div className={styles.whyUsCardIconWrapper}>
                    <feature.icon className={styles.whyUsCardIcon} />
                  </div>
                  <h3 className={styles.whyUsCardTitle}>{feature.title}</h3>
                  <p className={styles.whyUsCardDesc}>{feature.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.projectsSection}>
        <div className={styles.projectsContainer}>
          <div className={styles.projectsHeader}>
            <FadeIn>
              <div className={styles.sectionTagMargin}>
                <span className={styles.sectionTagDot} />
                Ar-Ge & İnovasyon
              </div>
              <h2 className={styles.sectionTitle}>Öne Çıkan Projeler</h2>
            </FadeIn>
            <FadeIn delay={0.2} className={styles.projectsLinkWrapper}>
              <Link href="/arastirma/projeler" className={(styles.viewAllLink + " group")}>
                Tüm Projeler
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </FadeIn>
          </div>

          <div className={styles.projectsGrid}>
            {projects.map((project, i) => (
              <FadeIn key={project.id} delay={i * 0.1}>
                <div className={styles.projectCard}>
                  <div className={styles.projectTags}>
                    {project.tags.map(tag => (
                      <span key={tag} className={styles.projectTag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h3 className={styles.projectTitle}>{project.title}</h3>
                  <p className={styles.projectDesc}>{project.description}</p>

                  <Link href={`/arastirma/projeler/${project.id}`} className={(styles.projectLink + " group")}>
                    Detayları İncele
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.newsSection}>
        <div className={styles.newsContainer}>
          <FadeIn className={styles.newsHeader}>
            <div className={styles.sectionTagMargin}>
              <span className={styles.sectionTagDot} />
              Güncel
            </div>
            <h2 className={styles.sectionTitle}>Haberler & Duyurular</h2>
          </FadeIn>

          <div className={styles.newsGrid}>
            {news.map((item, i) => (
              <FadeIn key={item.id} delay={i * 0.1}>
                <div className={(styles.newsCard + " group")}>
                  <div className={styles.newsImageWrapper}>
                    <div className={styles.newsCategory}>
                      {item.category}
                    </div>
                    <img
                      src={item.image}
                      alt={item.title}
                      className={styles.newsImage}
                    />
                  </div>
                  <div className={styles.newsContent}>
                    <div className={styles.newsDate}>
                      <Calendar className={styles.newsDateIcon} />
                      {item.date}
                    </div>
                    <h3 className={styles.newsTitle}>
                      {item.title}
                    </h3>
                    <p className={styles.newsDesc}>
                      {item.abstract}
                    </p>
                    <Link href={`/duyurular/${item.id}`} className={styles.newsLink}>
                      Devamını Oku <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>

          <FadeIn delay={0.4} className={styles.newsButtonWrapper}>
            <Link href="/duyurular" className={styles.secondaryButton}>
              Tüm Duyuruları Gör
            </Link>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
