import { useParams } from "wouter";
import { motion } from "framer-motion";
import { FileText, ArrowLeft } from "lucide-react";
import { Link } from "wouter";
import { slugify } from "@/lib/utils";
import styles from "./Page.module.css";

function formatTitle(slug: string) {
  return slug
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

export default function GenericPage() {
  const params = useParams();

  const currentSlug = params.slug || params.category || "Sayfa Bulunamadı";
  const title = formatTitle(currentSlug);
  const categoryTitle = params.category ? formatTitle(params.category) : "Bölüm";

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
          >
            <div className={styles.breadcrumb}>
              <Link href="/" className={styles.breadcrumbLink}>Ana Sayfa</Link>
              <span>/</span>
              {params.category && (
                <>
                  <span className={styles.breadcrumbCategory}>{categoryTitle}</span>
                  <span>/</span>
                </>
              )}
              <span className={styles.breadcrumbCurrent}>{title}</span>
            </div>

            <h1 className={styles.pageTitle}>
              {title}
            </h1>
          </motion.div>
        </div>
      </section>

      <section className={styles.contentSection}>
        <div className={styles.gridContainer}>

          <div className={styles.mainColumn}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className={styles.placeholderCard}
            >
              <div className={styles.placeholderContent}>
                <div className={styles.placeholderIconWrapper}>
                  <FileText className={styles.placeholderIcon} />
                </div>
                <h2 className={styles.placeholderTitle}>Bu sayfa yapım aşamasındadır</h2>
                <p className={styles.placeholderText}>
                  "{title}" sayfası için içerik hazırlıkları devam etmektedir. Bölümümüzle ilgili detaylı bilgi için duyuruları takip edebilirsiniz.
                </p>
                <Link href="/" className={styles.returnButton}>
                  <ArrowLeft className={styles.returnButtonIcon} />
                  Ana Sayfaya Dön
                </Link>
              </div>
            </motion.div>
          </div>

          <div className={styles.sidebarColumn}>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className={styles.sidebarCard}
            >
              <h3 className={styles.sidebarTitle}>İlgili Bağlantılar</h3>
              <ul className={styles.sidebarList}>
                {['Tarihçe', 'İletişim', 'Akademik Takvim', 'Öğrenci Bilgi Sistemi'].map((item) => (
                  <li key={item}>
                    <Link href={`/${slugify(item)}`} className={styles.sidebarListItemLink}>
                      <span className={styles.sidebarListItemDot} />
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

        </div>
      </section>
    </div>
  );
}
