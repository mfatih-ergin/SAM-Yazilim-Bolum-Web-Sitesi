import { Link } from "wouter";
import { AlertCircle, ArrowLeft } from "lucide-react";
import styles from "./not-found.module.css";

export default function NotFound() {
  return (
    <div className={styles.container}>
      <div className={styles.contentWrapper}>
        <div className={styles.iconWrapper}>
          <AlertCircle className={styles.icon} />
        </div>
        <h1 className={styles.errorCode}>404</h1>
        <h2 className={styles.errorTitle}>Sayfa Bulunamadı</h2>
        <p className={styles.errorMessage}>
          Aradığınız sayfa taşınmış, silinmiş veya geçici olarak ulaşılamıyor olabilir.
        </p>
        <Link href="/" className={styles.backButton}>
          <ArrowLeft className={styles.backButtonIcon} />
          Ana Sayfaya Dön
        </Link>
      </div>
    </div>
  );
}
