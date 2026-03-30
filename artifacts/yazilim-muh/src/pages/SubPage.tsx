import { useParams } from "wouter";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowLeft } from "lucide-react";
import pages from "@/data/pages";
import type { Section, Card, TableData } from "@/data/pages";

function SectionCard({ card }: { card: Card }) {
  return (
    <div className="bg-card border border-border rounded-xl p-5 flex flex-col gap-2 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between gap-2">
        <h4 className="text-base font-semibold text-foreground">{card.title}</h4>
        {card.badge && (
          <span className="shrink-0 text-xs font-medium px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20">
            {card.badge}
          </span>
        )}
      </div>
      <p className="text-sm text-muted-foreground leading-relaxed">{card.description}</p>
    </div>
  );
}

function SectionTable({ table }: { table: TableData }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-border">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-muted/50">
            {table.headers.map((h) => (
              <th key={h} className="text-left px-4 py-3 font-semibold text-foreground border-b border-border">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row, i) => (
            <tr key={i} className="even:bg-muted/20 hover:bg-muted/30 transition-colors">
              {row.map((cell, j) => (
                <td key={j} className="px-4 py-3 text-muted-foreground border-b border-border/50">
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
      className="space-y-4"
    >
      {section.heading && (
        <h2 className="text-xl font-bold text-foreground border-l-4 border-primary pl-4">
          {section.heading}
        </h2>
      )}
      {section.text && (
        <p className="text-muted-foreground leading-relaxed text-base">{section.text}</p>
      )}
      {section.list && (
        <ul className="space-y-2">
          {section.list.map((item, i) => (
            <li key={i} className="flex items-start gap-3 text-muted-foreground">
              <span className="mt-2 w-2 h-2 rounded-full bg-primary shrink-0" />
              <span className="leading-relaxed">{item}</span>
            </li>
          ))}
        </ul>
      )}
      {section.cards && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
      <div className="w-full min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <p className="text-muted-foreground">Sayfa bulunamadı.</p>
          <Link href="/" className="mt-4 inline-flex items-center gap-2 text-primary font-medium hover:underline">
            <ArrowLeft className="w-4 h-4" /> Ana Sayfaya Dön
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full min-h-screen bg-background pb-24">
      {/* Header Banner */}
      <section className="bg-primary pt-32 pb-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary to-primary/80" />
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: "radial-gradient(circle at 20% 50%, white 1px, transparent 1px), radial-gradient(circle at 80% 50%, white 1px, transparent 1px)", backgroundSize: "60px 60px" }} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <div className="flex items-center gap-2 text-white/60 text-sm font-medium mb-4 flex-wrap">
              <Link href="/" className="hover:text-white transition-colors">Ana Sayfa</Link>
              <span>/</span>
              <span className="text-white/80 capitalize">{params.category?.replace(/-/g, " ")}</span>
              <span>/</span>
              <span className="text-white font-semibold">{page.title}</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">{page.title}</h1>
            {page.subtitle && (
              <p className="text-white/70 text-lg max-w-2xl">{page.subtitle}</p>
            )}
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
          <div className="lg:col-span-3 space-y-12">
            {page.sections.map((section, i) => (
              <PageSection key={i} section={section} index={i} />
            ))}
          </div>

          {/* Sidebar */}
          <motion.aside
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="lg:col-span-1 space-y-6"
          >
            <div className="bg-muted/30 border border-border rounded-2xl p-6">
              <h3 className="text-base font-bold text-foreground mb-4 pb-3 border-b border-border">
                Hızlı Erişim
              </h3>
              <ul className="space-y-2">
                {[
                  { label: "Tarihçe", href: "/bolum-hakkinda/tarihce" },
                  { label: "Misyon & Vizyon", href: "/bolum-hakkinda/misyon-vizyon" },
                  { label: "Akademik Kadro", href: "/akademik-kadro/ogretim-uyeleri" },
                  { label: "Ders Planı", href: "/lisans-programi/ders-plani" },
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
                      className="text-sm text-muted-foreground hover:text-primary transition-colors flex items-center gap-2 py-1"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-primary/50 shrink-0" />
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-primary/5 border border-primary/20 rounded-2xl p-6">
              <h3 className="text-base font-bold text-foreground mb-3">İletişim</h3>
              <p className="text-sm text-muted-foreground mb-4">Sorularınız için bize ulaşın.</p>
              <a
                href="mailto:yazilim@samsun.edu.tr"
                className="block w-full text-center text-sm font-semibold px-4 py-2.5 rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
              >
                E-posta Gönder
              </a>
            </div>

            <Link
              href="/"
              className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Ana Sayfaya Dön
            </Link>
          </motion.aside>
        </div>
      </section>
    </div>
  );
}
