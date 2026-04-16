import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowLeft, Megaphone, Calendar, ChevronRight, Bell } from "lucide-react";
import pages from "@/data/pages";
import styles from "./DuyurularPage.module.css";

const haberlerData = pages["duyurular/haberler"]?.sections[0]?.cards || [];
const etkinliklerDataYaklasan = pages["duyurular/etkinlikler"]?.sections[0]?.cards || [];
const etkinliklerDataGecmis = pages["duyurular/etkinlikler"]?.sections[1]?.cards || [];

export default function DuyurularPage() {
  return (
    <div className={styles.container}>

      <section className={styles.headerSection}>
        <div className={styles.headerBg} />
        <div className={styles.headerGradient} />

        <div className={styles.headerContent}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className={styles.headerAnimation}
          >
            <div className={styles.bellIconWrapper}>
              <Bell className={styles.bellIcon} />
            </div>
            <div className={styles.breadcrumb}>
              <Link href="/" className={styles.breadcrumbLink}>Ana Sayfa</Link>
              <span>/</span>
              <span className={styles.breadcrumbCurrent}>Duyurular</span>
            </div>

            <h1 className={styles.pageTitle}>
              Haberler & Etkinlikler
            </h1>
            <p className={styles.pageDescription}>
              Bölümümüzle ilgili son gelişmeleri, akademik başarıları ve yaklaşan etkinlikleri buradan takip edebilirsiniz.
            </p>
          </motion.div>
        </div>
      </section>

      <section className={styles.contentSection}>
        <div className={styles.gridContainer}>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className={styles.column}
          >
            <div className={styles.columnHeader}>
              <div className={styles.haberlerIconWrapper}>
                <Megaphone className={styles.icon} />
              </div>
              <div>
                <h2 className={styles.columnTitle}>Haberler</h2>
                <p className={styles.columnSubtitle}>Bölümümüzden son gelişmeler</p>
              </div>
            </div>

            <div className={styles.cardsContainer}>
              {haberlerData.map((haber, idx) => (
                <div key={idx} className={(styles.haberCard + " group")}>
                  <div className={styles.haberCardBgGlow} />

                  <div className={styles.cardHeader}>
                    <h3 className={styles.haberTitle}>
                      {haber.title}
                    </h3>
                    <span className={styles.haberBadge}>
                      {haber.badge}
                    </span>
                  </div>
                  <p className={styles.haberDescription}>
                    {haber.description}
                  </p>

                  <button className={styles.readMoreBtn}>
                    Devamını Oku <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className={styles.column}
          >
            <div className={styles.columnHeader}>
              <div className={styles.etkinliklerIconWrapper}>
                <Calendar className={styles.etkinliklerIcon} />
              </div>
              <div>
                <h2 className={styles.columnTitle}>Etkinlikler</h2>
                <p className={styles.columnSubtitle}>Yaklaşan ve geçmiş programlar</p>
              </div>
            </div>

            <div className={styles.etkinliklerContainer}>

              <div className={styles.cardsContainer}>
                <h3 className={styles.etkinlikSectionTitleYaklasan}>
                  Yaklaşan Etkinlikler
                </h3>
                {etkinliklerDataYaklasan.map((etkinlik, idx) => (
                  <div key={idx} className={(styles.yaklasanEtkinlikCard + " group")}>
                    <div className={styles.yaklasanIndicator} />
                    <div className={styles.etkinlikCardContent}>
                      <div className={styles.etkinlikTitleContainer}>
                        <h4 className={styles.yaklasanTitle}>
                          {etkinlik.title}
                        </h4>
                        <span className={etkinlik.badge === 'Kayıt Açık' ? styles.badgeKayitAcik : styles.badgeNormal}>
                          {etkinlik.badge}
                        </span>
                      </div>
                      <p className={styles.etkinlikDescription}>
                        {etkinlik.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className={styles.cardsContainer}>
                <h3 className={styles.etkinlikSectionTitleGecmis}>
                  Geçmiş Etkinlikler
                </h3>
                {etkinliklerDataGecmis.map((etkinlik, idx) => (
                  <div key={idx} className={styles.gecmisEtkinlikCard}>
                    <div className={styles.gecmisIndicator} />
                    <div className={styles.etkinlikCardContent}>
                      <div className={styles.etkinlikTitleContainer}>
                        <h4 className={styles.gecmisTitle}>
                          {etkinlik.title}
                        </h4>
                        <span className={styles.gecmisBadge}>
                          {etkinlik.badge}
                        </span>
                      </div>
                      <p className={styles.gecmisDescription}>
                        {etkinlik.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </motion.div>

        </div>

      </section>
    </div>
  );
}
