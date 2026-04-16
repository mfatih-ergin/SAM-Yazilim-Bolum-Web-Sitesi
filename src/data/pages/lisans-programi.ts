import type { PageData } from "../types";

export const lisansProgramiPages: Record<string, PageData> = {



  "lisans-programi/staj": {
    title: "Staj",
    subtitle: "Endüstriyel deneyim kazanım süreci",
    sections: [
      {
        heading: "Staj Hakkında",
        text: "Yazılım Mühendisliği bölümü öğrencileri, lisans eğitimleri süresince toplamda 60 iş günü zorunlu staj yapmakla yükümlüdür. Staj, öğrencilerin teorik bilgilerini gerçek dünya uygulamalarıyla pekiştirmesini ve sektörle erken dönemde temas kurmasını sağlar.",
      },
      {
        heading: "Staj Türleri",
        cards: [
          { title: "Yazılım Geliştirme Stajı (30 gün)", description: "3. sınıf sonrasında yapılır. Yazılım geliştirme süreçlerinde aktif yer alınır.", badge: "Zorunlu" },
          { title: "Proje/Araştırma Stajı (30 gün)", description: "4. sınıf öncesinde yapılır. Proje yönetimi veya araştırma odaklı çalışma yapılır.", badge: "Zorunlu" },
          { title: "Ek Gönüllü Staj", description: "Yukarıdaki zorunlu stajlara ek olarak yapılabilir, öğrencinin CV'sine değer katar.", badge: "Gönüllü" },
        ],
      },
      {
        heading: "Staj Başvuru Süreci",
        list: [
          "1. İş yeri bulma: Öğrenci kendi iş yerini bulabilir ya da Kariyer Merkezi listesinden seçim yapabilir",
          "2. Staj başvuru formu doldurulur ve danışman onayına sunulur",
          "3. İşveren ile 'Staj Protokolü' imzalanır",
          "4. Staj dönemi boyunca günlük staj defteri tutulur",
          "5. Staj bitiminde 'Staj Değerlendirme Formu' işveren tarafından doldurulur",
          "6. Staj raporu hazırlanarak Staj Komisyonu'na teslim edilir",
          "7. Komisyon onayı ile staj tamamlanmış sayılır",
        ],
      },
    ],
  },
};
