import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowLeft, Target, History, Users, MapPin, Search } from "lucide-react";
import pages from "@/data/pages";
import styles from "./BolumHakkindaPage.module.css";

const sections = [
  { id: "tarihce", icon: History, data: pages["bolum-hakkinda/tarihce"] },
  { id: "misyon-vizyon", icon: Target, data: pages["bolum-hakkinda/misyon-vizyon"] },
  { id: "yonetim", icon: Users, data: pages["bolum-hakkinda/yonetim"] },
  { id: "iletisim", icon: MapPin, data: pages["bolum-hakkinda/iletisim"] },
];

export default function BolumHakkindaPage() {
  return (
    <div className={styles.container}>

      <section className={styles.headerSection}>
        <div className={styles.headerBgImage} />
        <div className={styles.headerGradient} />

        <div className={styles.headerContent}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className={styles.headerAnimation}
          >
            <div className={styles.iconWrapper}>
              <Search className={styles.icon} />
            </div>
            <div className={styles.breadcrumb}>
              <Link href="/" className={styles.breadcrumbLink}>Ana Sayfa</Link>
              <span>/</span>
              <span className={styles.breadcrumbCurrent}>Bölüm Hakkında</span>
            </div>

            <h1 className={styles.pageTitle}>
              Bölüm Hakkında <br /> A'dan Z'ye Her Şey
            </h1>
            <p className={styles.pageDescription}>
              Tarihçemizden misyonumuza, yönetim kadromuzdan iletişim bilgilerimize kadar aradığınız her şeye bu sayfadan ulaşabilirsiniz.
            </p>
          </motion.div>
        </div>
      </section>

      <section className={styles.contentSection}>
        <div className={styles.gridContainer}>
          {sections.map((section, index) => {
            const data = section.data;
            if (!data) return null;

            return (
              <motion.div
                key={section.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className={(styles.sectionCard + " group")}
              >

                <div className={styles.cardBgGlow} />

                <div className={styles.cardIconWrapper}>
                  <section.icon className={styles.cardIcon} />
                </div>
                <h2 className={styles.cardTitle}>
                  {data.title}
                </h2>
                <p className={styles.cardSubtitle}>
                  {data.subtitle}
                </p>

                <div className={styles.cardContent}>
                  {data.sections.slice(0, 2).map((sub, i) => (
                    <div key={i} className={styles.subSection}>
                      <h3 className={styles.subSectionHeading}>
                        <span className={styles.subSectionHeadingDot} />
                        {sub.heading}
                      </h3>
                      {sub.text && (
                        <p className={styles.subSectionText}>
                          {sub.text}
                        </p>
                      )}
                      {sub.list && (
                        <ul className={styles.subSectionList}>
                          {sub.list.slice(0, 3).map((item, j) => (
                            <li key={j} className={styles.subSectionListItem}>
                              <div className={styles.subSectionListItemDot} />
                              <span className={styles.subSectionListItemText}>{item}</span>
                            </li>
                          ))}
                          {sub.list.length > 3 && (
                            <li className={styles.subSectionListMore}>ve daha fazlası...</li>
                          )}
                        </ul>
                      )}
                      {sub.cards && (
                        <div className={styles.cardsContainer}>
                          {sub.cards.slice(0, 2).map((card, j) => (
                            <div key={j} className={styles.smallCard}>
                              <div className={styles.smallCardTitle}>{card.title}</div>
                              <div className={styles.smallCardDesc}>{card.description}</div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                <div className={styles.cardFooter}>
                  <Link
                    href={`/bolum-hakkinda/${section.id}`}
                    className={styles.detailsLink}
                  >
                    Detaylı İncele <ArrowLeft className={styles.detailsLinkIcon} />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.5 }}
          className={styles.backButtonContainer}
        >
          <Link href="/" className={styles.backButton}>
            <ArrowLeft className={styles.backButtonIcon} />
            Ana Sayfaya Dön
          </Link>
        </motion.div>

      </section>
    </div>
  );
}
