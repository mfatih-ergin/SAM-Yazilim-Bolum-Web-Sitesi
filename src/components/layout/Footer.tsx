import { Link } from "wouter";
import { MapPin, Phone, Mail, Instagram, Twitter, Linkedin, Facebook } from "lucide-react";
import { slugify } from "@/lib/utils";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>

      <div className={styles.decorativeLine} />
      <div className={styles.decorativeGlow} />

      <div className={styles.container}>
        <div className={styles.grid}>

          <div className={styles.brandSection}>
            <div className={styles.brandHeader}>
              <div className={styles.logoWrapper}>
                <img src={`${import.meta.env.BASE_URL}images/logo.png`} alt="Logo" className={styles.logo} />
              </div>
              <div>
                <h3 className={styles.brandTitle}>Yazılım Mühendisliği</h3>
                <p className={styles.brandSubtitle}>Samsun Üniversitesi</p>
              </div>
            </div>
            <p className={styles.brandDescription}>
              Geleceğin teknolojilerini üreten, yenilikçi ve araştırmacı yazılım mühendisleri yetiştiriyoruz.
            </p>
            <div className={styles.socialIcons}>
              {[Instagram, Twitter, Linkedin, Facebook].map((Icon, i) => (
                <a key={i} href="#" className={styles.socialIcon}>
                  <Icon className={styles.socialIconSvg} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className={styles.linksTitle}>Hızlı Bağlantılar</h4>
            <ul className={styles.linksList}>
              {['Bölüm Hakkında', 'Akademik Kadro', 'Duyurular'].map((item) => (
                <li key={item}>
                  <Link href={item === 'Akademik Kadro' ? '/personel/akademik-kadro' : `/${slugify(item)}`} className={styles.linkItem}>
                    <div className={styles.linkItemDot} />
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className={styles.linksTitle}>Öğrenci & Mezun</h4>
            <ul className={styles.linksList}>
              {['Öğrenci İşleri', 'Uluslararası İlişkiler', 'Mezunlar', 'Kariyer Merkezi'].map((item) => (
                <li key={item}>
                  <Link href={`/${slugify(item)}`} className={styles.linkItem}>
                    <div className={styles.linkItemDot} />
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className={styles.linksTitle}>İletişim</h4>
            <ul className={styles.contactList}>
              <li className={styles.contactItem}>
                <MapPin className={styles.contactIcon} />
                <span className={styles.contactText}>
                  Samsun Üniversitesi Mühendislik Fakültesi Ballıca Kampüsü, İstiklal Mh. Tekel Cd. 55420, 19 Mayıs, Samsun
                </span>
              </li>
              <li className={styles.contactItemCenter}>
                <Phone className={styles.contactIconCenter} />
                <a href="tel:+903623130055" className={styles.contactLink}>
                  +90 (362) 313 00 55
                </a>
              </li>
              <li className={styles.contactItemCenter}>
                <Mail className={styles.contactIconCenter} />
                <a href="mailto:muhendislik@samsun.edu.tr" className={styles.contactLink}>
                  muhendislik@samsun.edu.tr
                </a>
              </li>
            </ul>
          </div>

        </div>

        <div className={styles.bottomBar}>
          <p>© {new Date().getFullYear()} Samsun Üniversitesi Yazılım Mühendisliği Bölümü. Tüm hakları saklıdır.</p>
          <div className={styles.bottomLinks}>
            <Link href="/gizlilik" className={styles.bottomLink}>Gizlilik Politikası</Link>
            <Link href="/kvkk" className={styles.bottomLink}>KVKK Aydınlatma Metni</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
