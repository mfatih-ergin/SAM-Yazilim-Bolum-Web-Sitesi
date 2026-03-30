import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, Users, GraduationCap, FolderKanban, Award, BookOpen, Handshake, Target, Calendar, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

const FadeIn = ({ children, delay = 0, className }: { children: React.ReactNode, delay?: number, className?: string }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.7, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
    className={className}
  >
    {children}
  </motion.div>
);

const stats = [
  { icon: Users, value: "500+", label: "Öğrenci" },
  { icon: GraduationCap, value: "25+", label: "Akademisyen" },
  { icon: FolderKanban, value: "50+", label: "Ar-Ge Projesi" },
  { icon: Award, value: "1000+", label: "Mezun" },
];

const news = [
  {
    id: 1,
    date: "15 Ekim 2024",
    category: "Duyuru",
    title: "TÜBİTAK 2209-A Projeleri Kabul Edilen Öğrencilerimiz",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=800&auto=format&fit=crop", // programming desk
    abstract: "Bölümümüz öğrencilerinin danışman hocaları eşliğinde sunduğu 12 proje TÜBİTAK tarafından desteklenmeye hak kazandı."
  },
  {
    id: 2,
    date: "10 Ekim 2024",
    category: "Etkinlik",
    title: "Sektör Günleri: Yapay Zeka ve Gelecek",
    image: "https://images.unsplash.com/photo-1591453089816-0fbb971b454c?q=80&w=800&auto=format&fit=crop", // AI tech abstract
    abstract: "Önde gelen teknoloji firmalarının yöneticileri ile öğrencilerimizi buluşturduğumuz Sektör Günleri etkinliğimiz başlıyor."
  },
  {
    id: 3,
    date: "05 Ekim 2024",
    category: "Haber",
    title: "Uluslararası Yazılım Testleri Konferansına Ev Sahipliği Yaptık",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=800&auto=format&fit=crop", // conference
    abstract: "Dünyanın dört bir yanından akademisyenlerin katıldığı konferans üniversitemiz ev sahipliğinde gerçekleştirildi."
  }
];

const projects = [
  {
    id: 1,
    title: "Otonom İHA Sürüsü Kontrol Yazılımı",
    tags: ["Yapay Zeka", "Robotics", "C++"],
    description: "Savunma sanayine yönelik geliştirilen, birden fazla İHA'nın koordineli hareketini sağlayan yapay zeka tabanlı kontrol sistemi."
  },
  {
    id: 2,
    title: "Medikal Görüntü Analiz Platformu",
    tags: ["Derin Öğrenme", "Sağlık", "Python"],
    description: "MR ve Tomografi görüntülerinden anomali tespiti yapan, hastanelerde kullanıma uygun yüksek doğruluklu teşhis asistanı."
  },
  {
    id: 3,
    title: "Akıllı Şehir Trafik Optimizasyonu",
    tags: ["IoT", "Büyük Veri", "Node.js"],
    description: "Kavşaklardaki sensörlerden gelen anlık verilerle sinyalizasyon sürelerini optimize eden akıllı sistem."
  }
];

export default function Home() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center pt-20 overflow-hidden">
        {/* Background Image & Overlays */}
        <div className="absolute inset-0 z-0">
          <img 
            src={`${import.meta.env.BASE_URL}images/hero-bg.png`} 
            alt="Samsun Üniversitesi Kampüs" 
            className="w-full h-full object-cover scale-105"
          />
          {/* Complex gradient overlay for premium feel */}
          <div className="absolute inset-0 bg-primary/70 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/50 to-transparent" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="w-20 h-20 bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-4 mb-8 shadow-2xl"
            >
              <img src={`${import.meta.env.BASE_URL}images/logo.png`} alt="Logo" className="w-full h-full object-contain" />
            </motion.div>
            
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-secondary font-semibold tracking-wider uppercase mb-4"
            >
              Samsun Üniversitesi
            </motion.h2>
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="text-5xl md:text-7xl font-display font-bold text-white leading-tight mb-6"
            >
              Yazılım<br/>Mühendisliği
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="text-lg md:text-xl text-white/80 leading-relaxed mb-10 max-w-2xl"
            >
              Yenilikçi teknolojiler ışığında, küresel standartlarda yazılım mühendisleri yetiştirerek geleceği şekillendiriyoruz. Sınırları aşan bir eğitim deneyimi sizi bekliyor.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="flex flex-wrap gap-4"
            >
              <Link href="/lisans-programi" className="px-8 py-4 bg-secondary text-primary font-bold rounded-xl shadow-lg shadow-secondary/25 hover:shadow-xl hover:shadow-secondary/40 hover:-translate-y-1 transition-all duration-300 flex items-center gap-2">
                Programları Keşfet
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link href="/iletisim" className="px-8 py-4 bg-white/10 backdrop-blur-md border border-white/20 text-white font-semibold rounded-xl hover:bg-white/20 hover:-translate-y-1 transition-all duration-300">
                Bize Katıl
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative z-20 -mt-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
              className="bg-card border border-border/50 rounded-2xl p-6 shadow-xl shadow-black/5 flex items-center gap-4 hover:-translate-y-1 hover:shadow-2xl transition-all duration-300 group"
            >
              <div className="w-12 h-12 bg-primary/5 rounded-xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                <stat.icon className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-3xl font-display font-bold text-foreground">{stat.value}</h4>
                <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-background overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <FadeIn>
              <div className="relative">
                {/* Decorative elements behind image */}
                <div className="absolute -inset-4 bg-gradient-to-tr from-primary/20 to-secondary/20 rounded-3xl blur-2xl z-0" />
                <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl border border-border/50 aspect-[4/3]">
                  {/* "students studying computer programming" */}
                  <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200&auto=format&fit=crop" alt="Öğrenciler" className="w-full h-full object-cover" />
                </div>
                {/* Floating badge */}
                <div className="absolute -bottom-6 -right-6 bg-card p-6 rounded-2xl shadow-xl border border-border/50 z-20 max-w-xs animate-in slide-in-from-bottom-8 duration-700 delay-300">
                  <div className="flex gap-4 items-start">
                    <div className="w-10 h-10 rounded-full bg-secondary/20 flex items-center justify-center shrink-0">
                      <Target className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h5 className="font-bold text-foreground">Yenilikçi Vizyon</h5>
                      <p className="text-xs text-muted-foreground mt-1">Sektörün ihtiyaçlarına yönelik uygulamalı eğitim modeli.</p>
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={0.2} className="space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/5 text-primary text-sm font-semibold">
                <span className="w-2 h-2 rounded-full bg-secondary" />
                Hakkımızda
              </div>
              <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground leading-tight">
                Geleceğin Yazılım <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                  Liderlerini Yetiştiriyoruz
                </span>
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Samsun Üniversitesi Yazılım Mühendisliği Bölümü olarak, hızla değişen teknoloji dünyasında sadece teknolojiyi kullanan değil, teknolojiyi üreten ve yönlendiren mühendisler yetiştirmeyi hedefliyoruz.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Modern laboratuvarlarımız, güçlü akademik kadromuz ve sanayi işbirliklerimiz ile öğrencilerimize teorik bilginin ötesinde, pratik uygulama ve proje geliştirme imkanları sunuyoruz.
              </p>
              
              <div className="pt-6">
                <Link href="/bolum-hakkinda" className="group inline-flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-xl font-semibold hover:bg-primary/90 transition-all shadow-lg hover:shadow-primary/30 hover:-translate-y-0.5">
                  Daha Fazla Bilgi
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Why Us Section */}
      <section className="py-24 bg-primary text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2000&auto=format&fit=crop')] opacity-5 mix-blend-overlay bg-cover bg-center" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <FadeIn className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Neden Biz?</h2>
            <p className="text-white/70">Kariyer yolculuğunuzda size rehberlik edecek güçlü yönlerimiz ve avantajlarımız.</p>
          </FadeIn>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: BookOpen, title: "Modern Eğitim Müfredatı", desc: "Sektörün güncel ihtiyaçları doğrultusunda sürekli güncellenen, proje tabanlı ve uygulamalı ders planı." },
              { icon: Handshake, title: "Güçlü Sanayi İşbirlikleri", desc: "Önde gelen teknoloji firmaları ile yapılan protokoller sayesinde gerçek hayat projelerinde yer alma fırsatı." },
              { icon: Target, title: "Kapsamlı Kariyer Desteği", desc: "Staj bulma, mülakat hazırlığı ve kariyer planlama süreçlerinde uzman kadromuzla birebir destek." }
            ].map((feature, i) => (
              <FadeIn key={feature.title} delay={i * 0.1}>
                <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-8 rounded-2xl hover:bg-white/10 transition-colors duration-300">
                  <div className="w-14 h-14 bg-secondary text-primary rounded-xl flex items-center justify-center mb-6 shadow-lg shadow-secondary/20">
                    <feature.icon className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                  <p className="text-white/70 leading-relaxed">{feature.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="py-24 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <FadeIn>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/5 text-primary text-sm font-semibold mb-4">
                <span className="w-2 h-2 rounded-full bg-secondary" />
                Ar-Ge & İnovasyon
              </div>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground">Öne Çıkan Projeler</h2>
            </FadeIn>
            <FadeIn delay={0.2} className="hidden md:block">
              <Link href="/arastirma/projeler" className="text-primary font-semibold hover:text-primary/80 flex items-center gap-2 group">
                Tüm Projeler
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </FadeIn>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {projects.map((project, i) => (
              <FadeIn key={project.id} delay={i * 0.1}>
                <div className="bg-card rounded-2xl p-8 shadow-lg shadow-black/5 border border-border/50 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 h-full flex flex-col">
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map(tag => (
                      <span key={tag} className="px-3 py-1 bg-muted text-muted-foreground text-xs font-semibold rounded-md">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-4 line-clamp-2">{project.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-8 flex-grow">{project.description}</p>
                  
                  <Link href={`/arastirma/projeler/${project.id}`} className="mt-auto inline-flex items-center gap-2 text-sm font-bold text-primary group">
                    Detayları İncele
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* News & Events Section */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="text-center max-w-2xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/5 text-primary text-sm font-semibold mb-4">
              <span className="w-2 h-2 rounded-full bg-secondary" />
              Güncel
            </div>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground">Haberler & Duyurular</h2>
          </FadeIn>

          <div className="grid md:grid-cols-3 gap-8">
            {news.map((item, i) => (
              <FadeIn key={item.id} delay={i * 0.1}>
                <div className="group bg-card rounded-2xl overflow-hidden border border-border/50 shadow-md hover:shadow-xl transition-all duration-300">
                  <div className="aspect-[16/10] overflow-hidden relative">
                    <div className="absolute top-4 left-4 z-10 px-3 py-1 bg-white/90 backdrop-blur-sm text-primary text-xs font-bold rounded-md shadow-sm">
                      {item.category}
                    </div>
                    <img 
                      src={item.image} 
                      alt={item.title} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground font-medium mb-3">
                      <Calendar className="w-4 h-4" />
                      {item.date}
                    </div>
                    <h3 className="text-lg font-bold text-foreground mb-3 line-clamp-2 group-hover:text-primary transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-sm text-muted-foreground line-clamp-3 mb-6">
                      {item.abstract}
                    </p>
                    <Link href={`/duyurular/${item.id}`} className="text-sm font-bold text-primary flex items-center gap-1 hover:gap-2 transition-all">
                      Devamını Oku <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>

          <FadeIn delay={0.4} className="mt-12 text-center">
            <Link href="/duyurular" className="inline-flex items-center gap-2 px-6 py-3 bg-muted text-foreground font-semibold rounded-xl hover:bg-muted/80 transition-colors">
              Tüm Duyuruları Gör
            </Link>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
