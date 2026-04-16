import { motion } from "framer-motion";
import { Link } from "wouter";
import { Mail, Phone } from "lucide-react";
import styles from "./YonetimPage.module.css";
import React from "react";

const managementData = [
  {
    role: "Bölüm Başkanı",
    name: "Doç. Dr. Muammer TÜRKOĞLU",
    email: "muammer.turkoglu@samsun.edu.tr",
    phone: "+90 (362) 313 0055 (Dahili: 2024)",
    image: "https://ui-avatars.com/api/?name=Muammer+Türkoğlu&background=1e3a8a&color=fff&size=256&bold=true&format=png",
  },
  {
    role: "Bölüm Başkan Yardımcısı",
    name: "Dr. Öğr. Üyesi Emel SOYLU",
    email: "emel.soylu@samsun.edu.tr",
    phone: "+90 (362) 313 0055",
    image: "https://ui-avatars.com/api/?name=Emel+Soylu&background=1e3a8a&color=fff&size=256&bold=true&format=png",
  },
  {
    role: "Bölüm Başkan Yardımcısı",
    name: "Dr. Öğr. Üyesi Özgür TONKAL",
    email: "ozgur.tonkal@samsun.edu.tr",
    phone: "+90 (362) 313 0055 (Dahili: 2044)",
    image: "https://ui-avatars.com/api/?name=Özgür+Tonkal&background=1e3a8a&color=fff&size=256&bold=true&format=png",
  },
];

export default function YonetimPage() {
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
              <span className={styles.breadcrumbCategory}>Bölüm Hakkında</span>
              <span>/</span>
              <span className={styles.breadcrumbCurrent}>Yönetim</span>
            </div>
            <h1 className={styles.pageTitle}>Yönetim Kadrosu</h1>
            <p className={styles.pageSubtitle}>SAMÜ Yazılım Mühendisliği Bölüm Başkanlığı</p>
          </motion.div>
        </div>
      </section>

      <section className={styles.contentSection}>
        <div className={styles.innerContainer}>

          <h2 className={styles.sectionTitle}>Akademik Yönetim</h2>
          <div className={styles.cardsGrid}>
            {managementData.map((person, index) => (
              <motion.div
                key={person.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={styles.profileCard + " group"}
              >
                <div className={styles.profileHeader}>
                  <div className={styles.profileRoleBadge}>{person.role}</div>
                  <div className={styles.profileAvatarWrapper}>
                    <img src={person.image} alt={person.name} className={styles.profileAvatar} />
                  </div>
                </div>

                <div className={styles.profileInfo}>
                  <h3 className={styles.profileName}>{person.name}</h3>
                  <div className={styles.profileTitle}>Yazılım Mühendisliği Bölümü</div>

                  <ul className={styles.contactList}>
                    <li className={styles.contactItem}>
                      <Mail className={styles.contactIcon} />
                      <a href={`mailto:${person.email}`}>{person.email}</a>
                    </li>
                    <li className={styles.contactItem}>
                      <Phone className={styles.contactIcon} />
                      <a href={`tel:${person.phone.split(' ')[0]}`}>{person.phone}</a>
                    </li>
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className={styles.orgSection}
          >
            <h2 className={styles.orgTitle}>Organizasyon Şeması</h2>
            <div className={styles.orgChart}>
              <div className={styles.orgNode + " group hover:-translate-y-1 transition-transform"}>
                Doç. Dr. Muammer TÜRKOĞLU<br /><span className="text-sm font-normal text-white/80">Bölüm Başkanı</span>
              </div>
              <div className={styles.orgLineVertical} />
              <div className={styles.orgRow}>
                <div className={styles.orgSubNode + " group hover:bg-secondary/20 transition-colors"}>
                  Dr. Öğr. Üyesi Emel SOYLU<br /><span className="text-sm font-normal opacity-80">Bölüm Bşk. Yrd.</span>
                </div>
                <div className={styles.orgSubNode + " group hover:bg-secondary/20 transition-colors"}>
                  Dr. Öğr. Üyesi Özgür TONKAL<br /><span className="text-sm font-normal opacity-80">Bölüm Bşk. Yrd.</span>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </section>
    </div>
  );
}
