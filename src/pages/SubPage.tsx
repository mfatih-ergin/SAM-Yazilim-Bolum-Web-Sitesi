import { useParams } from "wouter";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowLeft } from "lucide-react";
import pages from "@/data/pages";
import type { Section, Card, TableData } from "@/data/types";
import styles from "./SubPage.module.css";

function SectionCard({ card }: { card: Card }) {
  return (
    <div className={styles.sectionCard}>
      <div className={styles.cardHeader}>
        <h4 className={styles.cardTitle}>{card.title}</h4>
        {card.badge && (
          <span className={styles.cardBadge}>
            {card.badge}
          </span>
        )}
      </div>
      <p className={styles.cardDescription}>{card.description}</p>
    </div>
  );
}

function SectionTable({ table }: { table: TableData }) {
  return (
    <div className={styles.tableWrapper}>
      <table className={styles.table}>
        <thead>
          <tr className={styles.tableHeadRow}>
            {table.headers.map((h) => (
              <th key={h} className={styles.tableHeader}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row, i) => (
            <tr key={i} className={styles.tableRow}>
              {row.map((cell, j) => (
                <td key={j} className={styles.tableCell}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function PageSection({ section, index }: { section: Section; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 + index * 0.08 }}
      className={styles.pageSection}
    >
      {section.heading && (
        <h2 className={styles.sectionHeading}>
          {section.heading}
        </h2>
      )}
      {section.text && (
        <p className={styles.sectionText}>{section.text}</p>
      )}
      {section.list && (
        <ul className={styles.sectionList}>
          {section.list.map((item, i) => (
            <li key={i} className={styles.sectionListItem}>
              <span className={styles.sectionListItemDot} />
              <span className={styles.sectionListItemText}>{item}</span>
            </li>
          ))}
        </ul>
      )}
      {section.cards && (
        <div className={styles.sectionCardsGrid}>
          {section.cards.map((card, i) => (
            <SectionCard key={i} card={card} />
          ))}
        </div>
      )}
      {section.table && <SectionTable table={section.table} />}
    </motion.div>
  );
}

export default function SubPage() {
  const params = useParams<{ category: string; slug: string }>();
  const key = `${params.category}/${params.slug}`;
  const page = pages[key];

  if (!page) {
    return (
      <div className={styles.notFoundContainer}>
        <div className={styles.notFoundContent}>
          <p className={styles.notFoundText}>Sayfa bulunamadı.</p>
          <Link href="/" className={styles.notFoundLink}>
            <ArrowLeft className={styles.notFoundLinkIcon} /> Ana Sayfaya Dön
          </Link>
        </div>
      </div>
    );
  }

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
              <span className={styles.breadcrumbCategory}>{params.category?.replace(/-/g, " ")}</span>
              <span>/</span>
              <span className={styles.breadcrumbCurrent}>{page.title}</span>
            </div>
            <h1 className={styles.pageTitle}>{page.title}</h1>
            {page.subtitle && (
              <p className={styles.pageSubtitle}>{page.subtitle}</p>
            )}
          </motion.div>
        </div>
      </section>

      <section className={styles.contentSection}>
        <div className={styles.gridContainer}>
          <div className={styles.mainColumn}>
            {page.sections.map((section, i) => (
              <PageSection key={i} section={section} index={i} />
            ))}
          </div>

          <motion.aside
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className={styles.sidebar}
          >
            <div className={styles.sidebarCard}>
              <h3 className={styles.sidebarTitle}>
                Hızlı Erişim
              </h3>
              <ul className={styles.sidebarList}>
                {[
                  { label: "Tarihçe", href: "/bolum-hakkinda/tarihce" },
                  { label: "Misyon & Vizyon", href: "/bolum-hakkinda/misyon-vizyon" },
                  { label: "Akademik Kadro", href: "/personel/akademik-kadro" },
                  { label: "Ders Programı", href: "/lisans-programi/ders-programi" },
                  { label: "Staj", href: "/lisans-programi/staj" },
                  { label: "Laboratuvarlar", href: "/arastirma/laboratuvarlar" },
                  { label: "Projeler", href: "/arastirma/projeler" },
                  { label: "Yayınlar", href: "/arastirma/yayinlar" },
                  { label: "Haberler", href: "/duyurular/haberler" },
                  { label: "Etkinlikler", href: "/duyurular/etkinlikler" },
                  { label: "Kariyer Merkezi", href: "/ogrenci-isleri/kariyer-merkezi" },
                  { label: "İletişim", href: "/bolum-hakkinda/iletisim" },
                ].map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className={styles.sidebarLink}
                    >
                      <span className={styles.sidebarLinkDot} />
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.contactCard}>
              <h3 className={styles.contactTitle}>İletişim</h3>
              <p className={styles.contactDesc}>Sorularınız için bize ulaşın.</p>
              <a
                href="mailto:muhendislik@samsun.edu.tr"
                className={styles.contactButton}
              >
                E-posta Gönder
              </a>
            </div>
          </motion.aside>
        </div>
      </section>
    </div>
  );
}
