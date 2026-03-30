import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Menu, X, Mail, Phone, Sun, Moon } from "lucide-react";
import { useTheme } from "next-themes";
import { cn, slugify } from "@/lib/utils";

const topNavItems = [
  { title: "Duyurular", items: ["Haberler", "Etkinlikler", "Sınav Takvimi", "Akademik Takvim"] },
  { title: "Uluslararası İlişkiler", items: ["Erasmus+", "Mevlana", "Partner Üniversiteler", "Yabancı Uyruklu Öğrenciler"] },
  { title: "Mezunlar", items: ["Mezun Topluluk", "Kariyer Hikayeleri", "Staj İmkanları", "Bağış"] },
  { title: "e-Hizmetler", items: ["Öğrenci Bilgi Sistemi", "E-Posta", "Kütüphane", "VPN"] },
];

const mainNavItems = [
  { title: "Bölüm Hakkında", items: ["Tarihçe", "Misyon & Vizyon", "Yönetim", "Akreditasyon", "İletişim"] },
  { title: "Akademik Kadro", items: ["Öğretim Üyeleri", "Araştırma Görevlileri", "Emeritus Öğretim Üyeleri"] },
  { title: "Lisans Programı", items: ["Ders Planı", "Ders Katalog", "Staj", "Mezuniyet Şartları", "Çift Anadal"] },
  { title: "Lisansüstü", items: ["Yüksek Lisans", "Doktora", "Başvuru Koşulları", "Burslar"] },
  { title: "Araştırma", items: ["Laboratuvarlar", "Projeler", "Yayınlar", "Ar-Ge Merkezi"] },
  { title: "Öğrenci İşleri", items: ["Danışmanlık", "Kulüpler", "Değişim Programları", "Kariyer Merkezi"] },
];

function DropdownMenu({ title, items, isScrolled, isTopBar = false }: { title: string, items: string[], isScrolled: boolean, isTopBar?: boolean }) {
  const [isOpen, setIsOpen] = useState(false);
  const [location] = useLocation();

  // Close dropdown on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <div 
      className="relative group"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      <button 
        className={cn(
          "flex items-center gap-1.5 transition-colors duration-200",
          isTopBar ? "text-xs font-medium py-2" : "text-sm font-semibold py-4",
          isScrolled || isTopBar 
            ? "text-foreground/80 hover:text-primary" 
            : "text-white/90 hover:text-white"
        )}
      >
        {title}
        <ChevronDown className={cn("w-3.5 h-3.5 transition-transform duration-200", isOpen && "rotate-180")} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            className="absolute top-full left-0 w-56 bg-white/90 backdrop-blur-xl border border-white/20 rounded-xl shadow-2xl overflow-hidden z-50 origin-top-left"
          >
            <div className="py-2">
              {items.map((item) => (
                <Link 
                  key={item} 
                  href={`/${slugify(title)}/${slugify(item)}`}
                  className="block px-5 py-2.5 text-sm font-medium text-foreground/70 hover:text-primary hover:bg-primary/5 transition-colors"
                >
                  {item}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [location] = useLocation();
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  return (
    <>
      <header 
        className={cn(
          "fixed top-0 inset-x-0 z-50 transition-all duration-300",
          scrolled 
            ? "bg-white/80 backdrop-blur-lg border-b border-border shadow-sm" 
            : "bg-gradient-to-b from-black/50 to-transparent"
        )}
      >
        {/* Top Utility Bar (Hidden on Mobile) */}
        <div className={cn(
          "hidden lg:block border-b transition-colors duration-300",
          scrolled ? "border-border/50" : "border-white/10"
        )}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-10">
              <div className="flex items-center gap-6">
                <a href="mailto:yazilim@samsun.edu.tr" className={cn("flex items-center gap-2 text-xs transition-colors", scrolled ? "text-muted-foreground hover:text-primary" : "text-white/70 hover:text-white")}>
                  <Mail className="w-3.5 h-3.5" /> yazilim@samsun.edu.tr
                </a>
                <a href="tel:+903623130055" className={cn("flex items-center gap-2 text-xs transition-colors", scrolled ? "text-muted-foreground hover:text-primary" : "text-white/70 hover:text-white")}>
                  <Phone className="w-3.5 h-3.5" /> +90 (362) 313 0055
                </a>
              </div>
              <div className="flex items-center gap-6">
                {topNavItems.map((nav) => (
                  <DropdownMenu key={nav.title} title={nav.title} items={nav.items} isScrolled={scrolled} isTopBar />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Main Navigation */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group relative z-50">
              <div className="w-14 h-14 rounded-full bg-white p-1 flex items-center justify-center transition-transform group-hover:scale-105 shadow-md">
                <img src={`${import.meta.env.BASE_URL}images/logo.png`} alt="Samsun Üniversitesi Logo" className="w-full h-full object-contain" />
              </div>
              <div className="flex flex-col">
                <span className={cn("text-lg font-display font-bold leading-tight transition-colors", scrolled ? "text-primary" : "text-white")}>
                  Yazılım Mühendisliği
                </span>
                <span className={cn("text-xs font-medium uppercase tracking-wider transition-colors", scrolled ? "text-muted-foreground" : "text-white/70")}>
                  Samsun Üniversitesi
                </span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-8">
              {mainNavItems.map((nav) => (
                <DropdownMenu key={nav.title} title={nav.title} items={nav.items} isScrolled={scrolled} />
              ))}
            </nav>

            {/* Theme Toggle */}
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className={cn(
                "flex items-center justify-center w-9 h-9 rounded-lg transition-colors duration-200 border",
                scrolled || mobileMenuOpen
                  ? "border-border text-foreground hover:bg-muted"
                  : "border-white/20 text-white hover:bg-white/10"
              )}
              aria-label="Tema değiştir"
            >
              {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Mobile Menu Toggle */}
            <button 
              className={cn("lg:hidden p-2 rounded-lg transition-colors relative z-50", scrolled || mobileMenuOpen ? "text-foreground" : "text-white")}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-background overflow-y-auto pt-28 pb-10 px-4"
          >
            <div className="space-y-6">
              {[...mainNavItems, ...topNavItems].map((nav, i) => (
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  key={nav.title} 
                  className="border-b border-border pb-4"
                >
                  <h3 className="text-lg font-display font-bold text-primary mb-3">{nav.title}</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {nav.items.map(item => (
                      <Link 
                        key={item} 
                        href={`/${slugify(nav.title)}/${slugify(item)}`}
                        className="text-muted-foreground hover:text-primary transition-colors py-1 px-2 -mx-2 rounded-md hover:bg-primary/5"
                      >
                        {item}
                      </Link>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
