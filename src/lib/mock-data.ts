import { Project, SiteSettings } from "@/types";

export const INITIAL_SITE_SETTINGS: SiteSettings = {
  // 1. Header & Marka
  brand_name_main: "ARCH",
  brand_name_sub: "PROJE",
  nav_projects_label: "Projeler",
  nav_about_label: "Hakkımızda",

  // 2. Ana Sayfa - Hero
  hero_badge: "Mimarlık & Tasarım Stüdyosu",
  hero_title_html: "Yalın formlar, <br class='hidden sm:inline' /><b class='font-bold italic font-serif text-black'>zamansız mekânlar</b> ve <br class='hidden sm:inline' />özgün mimari kimlik.",
  hero_description: "Arch Studio; ışık, malzeme ve topoğrafyanın dingin dengesini arayan çağdaş bir mimarlık pratiğidir.",
  hero_primary_btn_text: "Projeleri İncele",
  hero_secondary_btn_text: "Hakkımızda & İletişim",

  // 3. Ana Sayfa - Öne Çıkanlar & Manifesto
  featured_section_tag: "Seçili Çalışmalar",
  featured_section_title: "Öne Çıkan Projeler",
  featured_view_all_text: "Tüm Projeleri Gör",
  manifesto_tag: "Mimarlık Yaklaşımı",
  manifesto_quote: "Mimarlık, sadece yapı inşa etmek değil; insan ruhuna dokunan, zamanla olgunlaşan dingin yaşam alanları kurgulamaktır.",
  manifesto_body: "Tasarım felsefemiz; fazlalıklardan arındırılmış yalın formlar, zamansız malzeme seçkileri ve doğal ışığın heykelsi kullanımı üzerine inşa edilmiştir. Konsept eskizinden anahtar teslim şantiye yönetimine kadar tüm süreçleri titizlikle yürütüyoruz.",
  manifesto_btn_text: "Hakkımızda & Ekibimiz",

  // 4. Projeler Sayfası
  projects_page_tag: "Arch Studio Portfolyosu",
  projects_page_title: "Projeler",

  // 5. Hakkımızda Pop-up
  about_modal_tag: "Arch Studio Mimarlık",
  about_modal_title: "Hakkımızda & İletişim",
  about_tab1_label: "Felsefe & Vizyon",
  about_tab2_label: "Hizmetlerimiz",
  about_tab3_label: "İletişim & Randevu",
  about_title: "ARCH STUDIO MİMARLIK",
  about_subtitle: "Mekânın doğasını, ışık ve malzemenin yalın dengesiyle yeniden tanımlıyoruz.",
  about_description_p1: 
    "Arch Studio; çağdaş mimarlık, iç mekân tasarımı ve kentsel ölçekte yenilikçi mekânsal çözümler üreten bir mimarlık ve tasarım stüdyosudur. Kurulduğumuz günden bu yana, her projenin kendi bağlamı, topoğrafyası ve kullanıcısının yaşam pratikleriyle kurduğu özgün diyaloğa odaklanıyoruz.",
  about_description_p2: 
    "Tasarım felsefemiz; fazlalıklardan arındırılmış yalın formlar, zamansız malzeme seçkileri ve doğal ışığın heykelsi kullanımı üzerine inşa edilmiştir. Konsept eskizinden anahtar teslim şantiye yönetimine kadar tüm süreçleri titizlikle yürütüyoruz.",
  philosophy: "Mimarlık, sadece yapı inşa etmek değil; insan ruhuna dokunan, zamanla olgunlaşan dingin yaşam alanları kurgulamaktır.",
  stat_1_number: "35+",
  stat_1_label: "Tamamlanan Proje",
  stat_2_number: "10+",
  stat_2_label: "Yıllık Deneyim",
  stat_3_number: "100%",
  stat_3_label: "Özgün Mimari",

  // 6. Hizmetlerimiz
  services: [
    {
      title: "Mimari Proje & Konsept Tasarım",
      description: "Konut, ticari ve karma kullanım projelerinde arsa analizinden ruhsat ve uygulama projelerine uzanan bütüncül mimari tasarım."
    },
    {
      title: "İç Mimarlık & Mekân Tasarımı",
      description: "Detay odaklı, özel mobilya tasarımları ve ergonomik mekân kurgularıyla kişiselleştirilmiş iç mekân çözümleri."
    },
    {
      title: "Uygulama & Şantiye Yönetimi",
      description: "Tasarımın sahada birebir hayat bulması için malzeme tedariki, bütçe yönetimi ve titiz şantiye süpervizörlüğü."
    },
    {
      title: "Röleve, Restitüsyon & Restorasyon",
      description: "Tarihi ve tescilli yapıların özgün kimliğini koruyarak çağdaş işlevlerle yeniden kente kazandırılması."
    }
  ],

  // 7. İletişim & Sosyal Medya
  contact_email: "info@archstudio.com",
  contact_phone: "+90 (212) 450 80 90",
  contact_address: "Levent Mah. Cömert Sok. No: 14/2, Beşiktaş / İstanbul",
  contact_hours: "Pazartesi – Cuma: 09:00 – 18:30",
  instagram_url: "https://instagram.com/archstudio",
  linkedin_url: "https://linkedin.com/company/archstudio",
  maps_url: "https://maps.google.com/?q=Levent+Besiktas+Istanbul",

  // 8. Footer
  footer_description: "Mekânın doğasını, ışık ve malzemenin yalın dengesiyle yeniden tanımlayan çağdaş mimarlık ve tasarım stüdyosu.",
  footer_copyright: "Arch Studio Mimarlık. Tüm hakları saklıdır."
};

export const INITIAL_PROJECTS: Project[] = [
  {
    id: "1",
    title: "Villa Monolit",
    slug: "villa-monolit",
    category: "Villa",
    summary: "Ege kıyısında doğal taş, brüt beton ve kesintisiz deniz perspektifinin dingin buluşması.",
    description: 
      "Bodrum'un engebeli sahil topoğrafyasına saygıyla oturan Villa Monolit, yerel kayrak taşları ve brüt beton kütlelerin monolitik dengesi üzerine tasarlandı. Geniş konsollar ve gölgeleme elemanları, Akdeniz ikliminin yoğun güneşini filtrelerken kesintisiz bir deniz manzarası sunar. İç ve dış mekân sınırlarını eriten 4 metrelik kayar cam paneller, avlu kurgusu ve sonsuzluk havuzuyla yapıyı tabiatın doğal bir uzantısı haline getirir.",
    cover_image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1800&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1800&q=85",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1800&q=85",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1800&q=85",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1800&q=85"
    ],
    location: "Bodrum, Muğla",
    year: "2024",
    area: "680 m²",
    client: "Özel Müşteri",
    services: ["Mimari Tasarım", "İç Mimari", "Peyzaj Tasarımı", "Şantiye Denetimi"],
    is_featured: true,
    sort_order: 1
  },
  {
    id: "2",
    title: "Moda Loft & Stüdyo",
    slug: "moda-loft-studyo",
    category: "İç Mimari",
    summary: "Tarihi Moda dokusunda endüstriyel zarafet ve akışkan açık mekân kurgusu.",
    description: 
      "Kadıköy Moda'da yer alan 1970'ler dönemi bir daire, heykelsi bir stüdyo ve yaşam alanına dönüştürüldü. Mevcut bölücü duvarlar kaldırılarak ışığın tüm mekâna homojen dağılması sağlandı. Çıplak tuğla yüzeyler, mikro-çimento zemin kaplamaları ve özel tasarım siyah çelik detaylar, sıcak meşe ahşapla dengelendi.",
    cover_image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1800&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1800&q=85",
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1800&q=85",
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1800&q=85"
    ],
    location: "Kadıköy, İstanbul",
    year: "2023",
    area: "210 m²",
    client: "Sanatçı Rezidansı",
    services: ["İç Mimari Tasarım", "Mobilya Tasarımı", "Aydınlatma Kurgusu"],
    is_featured: true,
    sort_order: 2
  },
  {
    id: "3",
    title: "Studio HQ & Teknoloji Ofisi",
    slug: "studio-hq-teknoloji-ofisi",
    category: "Ticari",
    summary: "Esnek çalışma alanları, biyofilik tasarım ve geometrik avlu mimarisi.",
    description: 
      "Yeni nesil bir teknoloji firması için tasarlanan Studio HQ; hiyerarşik ofis düzenlerini geride bırakıp şeffaflık, sosyalleşme ve konsantrasyon bölgeleri üzerine odaklanmıştır. Yapının merkezindeki cam küp ışıklık, tüm katlara doğal gün ışığı sağlarken çalışanlar için dikey bir buluşma noktası oluşturur.",
    cover_image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1800&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1800&q=85",
      "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1800&q=85",
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1800&q=85"
    ],
    location: "Maslak, İstanbul",
    year: "2024",
    area: "2.400 m²",
    client: "TechVentures Inc.",
    services: ["Mimari Proje", "İç Mimari", "Akustik Projelendirme"],
    is_featured: true,
    sort_order: 3
  },
  {
    id: "4",
    title: "Sera Konut Kompleksi",
    slug: "sera-konut-kompleksi",
    category: "Konut",
    summary: "Düşey bahçeler ve sürdürülebilir mimariyle donatılmış çağdaş şehir yaşamı.",
    description: 
      "Şehrin yoğun kentsel dokusu içerisinde doğayla nefes alan bir vaha yaratma fikrinden yola çıkan Sera Konut Kompleksi, her daireye özel tasarlanan derin teraslar ve dikey bahçeler barındırır. Yağmur suyu hasadı ve güneş kırıcı akıllı cephe panelleriyle LEED Platinum sertifikasyon standartlarına uygun olarak modellenmiştir.",
    cover_image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1800&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1800&q=85",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1800&q=85",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1800&q=85"
    ],
    location: "Çeşme, İzmir",
    year: "2023",
    area: "4.850 m²",
    client: "Ege Gayrimenkul Yatırım",
    services: ["Ana Mimari Tasarım", "Peyzaj Projesi", "Ruhsat & Uygulama"],
    is_featured: false,
    sort_order: 4
  },
  {
    id: "5",
    title: "Pavilyon K2",
    slug: "pavilyon-k2",
    category: "Kültürel & Kamusal",
    summary: "Heykelsi ahşap strüktür ve ışık oyunlarıyla kurgulanan sanat ve sergi pavyonu.",
    description: 
      "Doğal bir park arazisi içinde konumlanan Pavilyon K2; geçici sanat sergileri, atölyeler ve akustik dinletiler için tasarlandı. Lamine ahşap kafes strüktür, yerel orman sertifikalı ağaçlardan üretilmiş olup yapının çevreye sıfır karbon ayak izi bırakması hedeflenmiştir.",
    cover_image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1800&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1800&q=85",
      "https://images.unsplash.com/photo-1519643381401-22c77e60520e?auto=format&fit=crop&w=1800&q=85"
    ],
    location: "Urla, İzmir",
    year: "2024",
    area: "340 m²",
    client: "Urla Çağdaş Sanat Vakfı",
    services: ["Konsept Tasarım", "Strüktürel Mimari", "Uygulama"],
    is_featured: true,
    sort_order: 5
  },
  {
    id: "6",
    title: "Akasya Evi",
    slug: "akasya-evi",
    category: "Konut",
    summary: "Asırlık akasya ağaçlarının etrafında şekillenen, toprak tonlarında avlulu konut.",
    description: 
      "Arazi içerisindeki mevcut asırlık akasya ağaçlarına tek bir zarar vermeden, kütlelerin ağaçların izdüşümüne göre parçalanmasıyla geliştirilen bir plan şemasına sahiptir. Ham meşe, traverten ve doğal kireç sıvalı duvarlar sıcak ve zamansız bir doku yaratır.",
    cover_image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1800&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1800&q=85",
      "https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?auto=format&fit=crop&w=1800&q=85"
    ],
    location: "Göktürk, İstanbul",
    year: "2023",
    area: "520 m²",
    client: "Özel Müşteri",
    services: ["Mimari Tasarım", "İç Mimari", "Şantiye Yönetimi"],
    is_featured: false,
    sort_order: 6
  }
];
