import { Link } from "wouter";
import { MapPin, Phone, Mail, Instagram, Twitter, Linkedin, Facebook } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground relative overflow-hidden">
      {/* Decorative abstract shapes */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
      <div className="absolute -top-[50%] -right-[10%] w-[80%] h-[150%] bg-white/5 rounded-full blur-3xl pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* Brand Info */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white rounded-xl p-2 flex items-center justify-center">
                <img src={`${import.meta.env.BASE_URL}images/logo.png`} alt="Logo" className="w-full h-full object-contain" />
              </div>
              <div>
                <h3 className="text-lg font-display font-bold">Yazılım Mühendisliği</h3>
                <p className="text-xs text-white/70">Samsun Üniversitesi</p>
              </div>
            </div>
            <p className="text-sm text-white/70 leading-relaxed">
              Geleceğin teknolojilerini üreten, yenilikçi ve araştırmacı yazılım mühendisleri yetiştiriyoruz.
            </p>
            <div className="flex items-center gap-4">
              {[Instagram, Twitter, Linkedin, Facebook].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 hover:-translate-y-1 transition-all duration-300">
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links 1 */}
          <div>
            <h4 className="text-lg font-display font-bold mb-6">Hızlı Bağlantılar</h4>
            <ul className="space-y-3">
              {['Bölüm Hakkında', 'Akademik Kadro', 'Lisans Programı', 'Duyurular'].map((item) => (
                <li key={item}>
                  <Link href={`/${item.toLowerCase().replace(/\s+/g, '-')}`} className="text-sm text-white/70 hover:text-white transition-colors flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-secondary" />
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links 2 */}
          <div>
            <h4 className="text-lg font-display font-bold mb-6">Öğrenci & Mezun</h4>
            <ul className="space-y-3">
              {['Öğrenci İşleri', 'Uluslararası İlişkiler', 'Mezunlar', 'Kariyer Merkezi'].map((item) => (
                <li key={item}>
                  <Link href={`/${item.toLowerCase().replace(/\s+/g, '-')}`} className="text-sm text-white/70 hover:text-white transition-colors flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-secondary" />
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-display font-bold mb-6">İletişim</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                <span className="text-sm text-white/70 leading-relaxed">
                  Samsun Üniversitesi Ballıca Kampüsü, Ondokuzmayıs / Samsun
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-secondary shrink-0" />
                <a href="tel:+903623130055" className="text-sm text-white/70 hover:text-white transition-colors">
                  +90 (362) 313 00 55
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-secondary shrink-0" />
                <a href="mailto:yazilim@samsun.edu.tr" className="text-sm text-white/70 hover:text-white transition-colors">
                  yazilim@samsun.edu.tr
                </a>
              </li>
            </ul>
          </div>

        </div>

        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/50">
          <p>© {new Date().getFullYear()} Samsun Üniversitesi Yazılım Mühendisliği Bölümü. Tüm hakları saklıdır.</p>
          <div className="flex gap-4">
            <Link href="/gizlilik" className="hover:text-white transition-colors">Gizlilik Politikası</Link>
            <Link href="/kvkk" className="hover:text-white transition-colors">KVKK Aydınlatma Metni</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
