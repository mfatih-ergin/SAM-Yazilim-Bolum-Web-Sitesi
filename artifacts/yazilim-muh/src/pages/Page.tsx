import { useParams } from "wouter";
import { motion } from "framer-motion";
import { FileText, ArrowLeft } from "lucide-react";
import { Link } from "wouter";
import { slugify } from "@/lib/utils";

// Helper to format slug to title case text
function formatTitle(slug: string) {
  return slug
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

export default function GenericPage() {
  const params = useParams();
  
  // Extract the most specific slug for the title
  const currentSlug = params.slug || params.category || "Sayfa Bulunamadı";
  const title = formatTitle(currentSlug);
  const categoryTitle = params.category ? formatTitle(params.category) : "Bölüm";

  return (
    <div className="w-full min-h-screen bg-background pb-24">
      {/* Page Header Banner */}
      <section className="bg-primary pt-32 pb-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2000&auto=format&fit=crop')] opacity-5 mix-blend-overlay bg-cover bg-center" />
        <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/80 to-transparent" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center gap-2 text-white/60 text-sm font-medium mb-4">
              <Link href="/" className="hover:text-white transition-colors">Ana Sayfa</Link>
              <span>/</span>
              {params.category && (
                <>
                  <span className="text-white/80">{categoryTitle}</span>
                  <span>/</span>
                </>
              )}
              <span className="text-secondary">{title}</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">
              {title}
            </h1>
          </motion.div>
        </div>
      </section>

      {/* Page Content Placeholder */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
          
          {/* Main Content Area */}
          <div className="lg:col-span-3">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-card border border-border/50 rounded-2xl p-8 md:p-12 shadow-sm"
            >
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mb-6">
                  <FileText className="w-10 h-10 text-muted-foreground" />
                </div>
                <h2 className="text-2xl font-bold text-foreground mb-4">Bu sayfa yapım aşamasındadır</h2>
                <p className="text-muted-foreground max-w-md mx-auto mb-8">
                  "{title}" sayfası için içerik hazırlıkları devam etmektedir. Bölümümüzle ilgili detaylı bilgi için duyuruları takip edebilirsiniz.
                </p>
                <Link href="/" className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-semibold rounded-xl hover:bg-primary/90 transition-all shadow-md">
                  <ArrowLeft className="w-4 h-4" />
                  Ana Sayfaya Dön
                </Link>
              </div>
            </motion.div>
          </div>

          {/* Sidebar / Quick Links */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="bg-muted/30 border border-border rounded-2xl p-6"
            >
              <h3 className="text-lg font-bold text-foreground mb-4 pb-4 border-b border-border">İlgili Bağlantılar</h3>
              <ul className="space-y-3">
                {['Tarihçe', 'İletişim', 'Akademik Takvim', 'Öğrenci Bilgi Sistemi'].map((item) => (
                  <li key={item}>
                    <Link href={`/${slugify(item)}`} className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary/50" />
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
