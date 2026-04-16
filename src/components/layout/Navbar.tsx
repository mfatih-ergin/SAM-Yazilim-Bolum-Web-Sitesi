import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ChevronLeft, Menu, X, Mail, Phone, Sun, Moon } from "lucide-react";
import { useTheme } from "next-themes";
import { cn, slugify } from "@/lib/utils";
import styles from "./Navbar.module.css";

type NavItem = {
  title: string;
  items?: string[];
  subcategories?: {
    title: string;
    path?: string;
    items: string[];
  }[];
};

const mainNavItems: NavItem[] = [
  { title: "Bölüm Hakkında", items: ["Tarihçe", "Misyon & Vizyon", "Yönetim", "İletişim"] },
  { title: "Personel", items: ["Akademik Kadro"] },
  {
    title: "Eğitim",
    items: ["Erasmus Programı"],
    subcategories: [
      { title: "Lisans", path: "lisans-programi", items: ["Ders Programı", "Staj"] },
      { title: "Lisansüstü", path: "lisansustu", items: ["Yüksek Lisans", "Doktora"] }
    ]
  },
  { title: "Araştırma", items: ["Laboratuvarlar", "Projeler", "Yayınlar"] },
  { title: "Öğrenci İşleri", items: ["Kulüpler", "Kariyer Merkezi"] },
];

function NestedDropdown({ parentTitle, category }: { parentTitle: string, category: { title: string, path?: string, items: string[] } }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className={styles.nestedDropdownContainer}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className={cn(styles.dropdownMenuItem, styles.nestedDropdownTrigger)}>
        {category.title}
        <ChevronLeft className={styles.nestedDropdownIcon} />
      </div>

      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 10 }}
            transition={{ duration: 0.15 }}
            className={styles.nestedDropdownMenu}
          >
            <div className={styles.dropdownMenuInner}>
              {category.items.map(subItem => (
                <Link
                  key={subItem}
                  href={`/${category.path || slugify(category.title)}/${slugify(subItem)}`}
                  className={styles.dropdownMenuItem}
                >
                  {subItem}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function DropdownMenu({ item, isScrolled, isTopBar = false }: { item: NavItem, isScrolled: boolean, isTopBar?: boolean }) {
  const [isOpen, setIsOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <div
      className={(styles.dropdownContainer + " group")}
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      <button
        className={cn(
          styles.dropdownButton,
          isTopBar ? styles.dropdownButtonTopBar : styles.dropdownButtonMain,
          isScrolled || isTopBar
            ? styles.dropdownButtonScrolled
            : styles.dropdownButtonTransparent
        )}
      >
        {item.title}
        <ChevronDown className={cn(styles.dropdownIcon, isOpen && styles.dropdownIconOpen)} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            className={styles.dropdownMenu}
          >
            <div className={styles.dropdownMenuInner}>
              {item.subcategories && item.subcategories.map((subCat) => (
                <NestedDropdown key={subCat.title} parentTitle={item.title} category={subCat} />
              ))}
              {item.items && item.items.map((subItem) => (
                <Link
                  key={subItem}
                  href={`/${slugify(item.title)}/${slugify(subItem)}`}
                  className={styles.dropdownMenuItem}
                >
                  {subItem}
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
          styles.header,
          scrolled
            ? styles.headerScrolled
            : styles.headerTransparent
        )}
      >

        <div className={styles.navContainer}>
          <div className={styles.navContent}>

            <Link href="/" className={(styles.logoLink + " group")}>
              <div className={styles.logoWrapper}>
                <img src={`${import.meta.env.BASE_URL}images/logo.png`} alt="Samsun Üniversitesi Logo" className={styles.logoImage} />
              </div>
              <div className={styles.logoTextWrapper}>
                <span className={cn(styles.logoTitle, scrolled ? styles.logoTitleScrolled : styles.logoTitleTransparent)}>
                  Yazılım Mühendisliği
                </span>
                <span className={cn(styles.logoSubtitle, scrolled ? styles.logoSubtitleScrolled : styles.logoSubtitleTransparent)}>
                  Samsun Üniversitesi
                </span>
              </div>
            </Link>

            <nav className={styles.desktopNav}>
              {mainNavItems.map((nav) => (
                <DropdownMenu key={nav.title} item={nav} isScrolled={scrolled} />
              ))}
            </nav>

            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className={cn(
                styles.themeToggle,
                scrolled || mobileMenuOpen
                  ? styles.themeToggleScrolled
                  : styles.themeToggleTransparent
              )}
              aria-label="Tema değiştir"
            >
              {theme === "dark" ? <Sun className={styles.themeToggleIcon} /> : <Moon className={styles.themeToggleIcon} />}
            </button>

            <button
              className={cn(styles.mobileMenuToggle, scrolled || mobileMenuOpen ? styles.mobileMenuToggleScrolled : styles.mobileMenuToggleTransparent)}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className={styles.mobileMenuIcon} /> : <Menu className={styles.mobileMenuIcon} />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className={styles.mobileMenuContainer}
          >
            <div className={styles.mobileMenuSpace}>
              {mainNavItems.map((nav, i) => (
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  key={nav.title}
                  className={styles.mobileMenuSection}
                >
                  <h3 className={styles.mobileMenuTitle}>{nav.title}</h3>
                  <div className={styles.mobileMenuGrid}>
                    {nav.subcategories && nav.subcategories.map(subCat => (
                      <div key={subCat.title} className="col-span-1 sm:col-span-2 mt-2">
                        <h4 className="text-sm font-semibold text-foreground/80 mb-1 border-b border-border/50 pb-1">{subCat.title}</h4>
                        <div className={styles.mobileMenuGrid}>
                          {subCat.items.map(item => (
                            <Link
                              key={item}
                              href={`/${subCat.path || slugify(subCat.title)}/${slugify(item)}`}
                              className={styles.mobileMenuItem}
                            >
                              {item}
                            </Link>
                          ))}
                        </div>
                      </div>
                    ))}
                    {nav.items && nav.items.map(item => (
                      <Link
                        key={item}
                        href={`/${slugify(nav.title)}/${slugify(item)}`}
                        className={styles.mobileMenuItem}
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
