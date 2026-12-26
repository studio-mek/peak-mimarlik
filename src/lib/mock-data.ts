import { Project, SiteSettings } from "@/types";

export const INITIAL_SITE_SETTINGS: SiteSettings = {
  // 1. Header & Marka
  brand_name_main: "PEAK",
  brand_name_sub: "MİMARLIK",
  nav_projects_label: "Projeler",
  nav_about_label: "Hakkımızda",

  // 2. Ana Sayfa - Hero
  hero_badge: "İstanbul • Mimarlık Ofisi",
  hero_title_html: "İçinde yaşanacak <br class='hidden sm:inline' /><b class='font-bold italic font-serif text-black'>gerçek mekânlar</b> ve <br class='hidden sm:inline' />sade yapılar.",
  hero_description: "Peak Mimarlık'ta arsayı, gün ışığını ve evin içinde geçecek gündelik hayatı dinleyerek başlıyoruz. Kağıt üzerinde iyi görünen değil, yıllar sonra da rahatça yaşanan yapılar çiziyoruz.",
  hero_primary_btn_text: "Projeleri Gör",
  hero_secondary_btn_text: "Ofisimiz & İletişim",

  // 3. Ana Sayfa - Öne Çıkanlar & Manifesto
  featured_section_tag: "Son Dönem İşler",
  featured_section_title: "Seçtiğimiz Projeler",
  featured_view_all_text: "Tüm Arşivi Gör",
  manifesto_tag: "Nasıl Çalışıyoruz?",
  manifesto_quote: "İyi bir bina kendini göstermek için bağırmaz; sabah ışığını doğru yerden alır, yıllar geçtikçe daha da güzelleşir.",
  manifesto_body: "Her projeye boş bir kağıtla değil, arsanın rüzgârını, komşu binaları ve orada yaşayacak insanların alışkanlıklarını anlayarak başlıyoruz. İlk eskizden şantiyedeki son anahtar teslimine kadar işin başından ayrılmıyoruz.",
  manifesto_btn_text: "Bizi Tanıyın",

  // 4. Projeler Sayfası
  projects_page_tag: "Peak Mimarlık Arşivi",
  projects_page_title: "Projeler",

  // 5. Hakkımızda Pop-up
  about_modal_tag: "Peak Mimarlık",
  about_modal_title: "Hakkımızda & İletişim",
  about_tab1_label: "Ofisimiz",
  about_tab2_label: "Neler Yapıyoruz?",
  about_tab3_label: "İletişim & Randevu",
  about_title: "PEAK MİMARLIK",
  about_subtitle: "Gösterişten uzak, bulunduğu yere yakışan ve gerçekten kullanışlı yapılar tasarlıyoruz.",
  about_description_p1:
    "Peak Mimarlık, İstanbul'da kurulmuş bağımsız bir mimarlık ve iç mimarlık ofisi. Konuttan çalışma alanlarına, mevcut yapıların dönüşümünden yeni yerleşimlere kadar farklı ölçeklerde işler üretiyoruz. Bizim için tasarım, müşteriyi dinlemekle ve sahayı yakından tanımakla başlar.",
  about_description_p2:
    "Gereksiz süslemeler yerine doğru oranlara, iyi yaşlanan doğal malzemelere ve işçiliği düzgün detaylara güveniyoruz. Çizdiğimiz her projenin şantiye sürecini de bizzat takip ediyor, kağıttaki fikrin sahada aynı özenle uygulanmasını sağlıyoruz.",
  philosophy: "İyi bir bina kendini göstermek için bağırmaz; sabah ışığını doğru yerden alır, yıllar geçtikçe daha da güzelleşir.",
  stat_1_number: "42",
  stat_1_label: "Teslim Edilen İş",
  stat_2_number: "12",
  stat_2_label: "Yıllık Pratik",
  stat_3_number: "8",
  stat_3_label: "Farklı Şehir",

  // 6. Hizmetlerimiz
  services: [
    {
      title: "Mimari Proje & Konsept",
      description: "Arsa etüdü ve ihtiyaç programından başlayarak konsept, ruhsat ve uygulama projelerini tek elden hazırlıyoruz."
    },
    {
      title: "İç Mekân Tasarımı",
      description: "Mevcut ya da yeni yapılarda gündelik kullanıma uygun planlama, sabit mobilya detayları ve aydınlatma çözümleri üretiyoruz."
    },
    {
      title: "Şantiye & Uygulama Takibi",
      description: "Malzeme seçimi, bütçe kontrolü ve saha koordinasyonunu üstlenerek projenin çizildiği gibi bitmesini sağlıyoruz."
    },
    {
      title: "Yenileme & Dönüşüm",
      description: "Eski apartman dairelerini, tarihi yapıları ve kullanılmayan binaları karakterini bozmadan bugünün ihtiyaçlarına uyarlıyoruz."
    }
  ],

  // 7. İletişim & Sosyal Medya
  contact_email: "info@peakmimarlik.com",
  contact_phone: "+90 (212) 284 62 15",
  contact_address: "Teşvikiye Mah. Ahmet Fetgari Sok. No: 38/4, Şişli / İstanbul",
  contact_hours: "Hafta içi 09:30 – 18:30",
  instagram_url: "https://instagram.com/peakmimarlik",
  linkedin_url: "https://linkedin.com/company/peakmimarlik",
  maps_url: "https://maps.google.com/?q=Tesvikiye+Sisli+Istanbul",

  // 8. Footer
  footer_description: "İstanbul merkezli bağımsız mimarlık ve iç mimarlık ofisi. Sade, kullanışlı ve bulunduğu yere yakışan yapılar tasarlıyoruz.",
  footer_copyright: "Peak Mimarlık. Tüm hakları saklıdır."
};

export const INITIAL_PROJECTS: Project[] = [
  {
    id: "1",
    title: "Ayvalık Taş Evi",
    slug: "ayvalik-tas-evi",
    category: "Villa",
    summary: "Zeytinlik içinde, yaz sıcağını kıran derin saçakları ve avlusuyla dört mevsim yaşanabilen bir ev.",
    description:
      "Ayvalık sırtlarında, rüzgârı bol bir zeytinliğin kenarında konumlanan bu evi sadece yazlık değil, yılın on iki ayı rahatça kullanılacak şekilde planladık. Yöreden çıkan sarımsak taşını yalın beton yüzeylerle bir araya getirdik.\n\nEvin kalbi, kuzey rüzgârından korunan iç avlu. Salonun büyük sürgülü doğramaları açıldığında mutfak, avlu ve havuz kenarı tek bir yaşam alanına dönüşüyor. Derin saçaklar yazın öğle güneşini keserken kışın alçak güneşin içeri girmesine izin veriyor.",
    cover_image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1800&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1800&q=85",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1800&q=85",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1800&q=85",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1800&q=85"
    ],
    location: "Ayvalık, Balıkesir",
    year: "2024",
    area: "410 m²",
    client: "Özel Konut",
    services: ["Mimari Proje", "İç Mekân Tasarımı", "Peyzaj", "Şantiye Takibi"],
    is_featured: true,
    sort_order: 1
  },
  {
    id: "2",
    title: "Cihangir Çatı Dairesi",
    slug: "cihangir-cati-dairesi",
    category: "İç Mimari",
    summary: "1960'lardan kalma bir apartmanın en üst katında, duvarları azaltılıp gün ışığına açılan sade bir yenileme.",
    description:
      "Cihangir'de 1968 yapımı bir apartmanın çatı katında yer alan daire, yıllar içinde eklenen küçük odalar yüzünden karanlık ve sıkışık bir hale gelmişti. Taşıyıcı sisteme dokunmadan gereksiz bölücüleri kaldırdık ve Boğaz tarafındaki ışığı evin arka odalarına kadar taşıdık.\n\nZeminde yağlı meşe parke, mutfakta mat paslanmaz çelik ve yerli mermer kullandık. Tüm depolama alanlarını duvar nişlerinin içine gizleyerek ev sahiplerinin kitaplarına ve günlük eşyalarına rahat bir alan bıraktık.",
    cover_image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1800&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1800&q=85",
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1800&q=85",
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1800&q=85"
    ],
    location: "Beyoğlu, İstanbul",
    year: "2024",
    area: "165 m²",
    client: "Özel Konut",
    services: ["İç Mekân Tasarımı", "Sabit Mobilya", "Uygulama"],
    is_featured: true,
    sort_order: 2
  },
  {
    id: "3",
    title: "Karaköy Tasarım Atölyesi",
    slug: "karakoy-tasarim-atolyesi",
    category: "Ticari",
    summary: "Eski bir han katında, yüksek tavanlı ve doğal havalandırmalı yeni bir çalışma ortamı.",
    description:
      "Karaköy'deki eski bir ticaret hanının iki katını birleştirerek otuz kişilik bir tasarım ve yazılım ekibi için yeniden düzenledik. Alçak asma tavanları söküp binanın özgün betonarme kirişlerini ve dört metrelik kat yüksekliğini ortaya çıkardık.\n\nAçık çalışma masalarının yanına akustik keçe panelli küçük toplantı odaları ve herkesin kahve molası verebildiği ortak bir mutfak ekledik. Gün içinde değişen çalışma biçimlerine uyum sağlayan esnek bir plan kurduk.",
    cover_image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1800&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1800&q=85",
      "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1800&q=85",
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1800&q=85"
    ],
    location: "Karaköy, İstanbul",
    year: "2023",
    area: "780 m²",
    client: "Nokta İletişim",
    services: ["İç Mimari Proje", "Akustik Çözüm", "Uygulama Kontrolü"],
    is_featured: true,
    sort_order: 3
  },
  {
    id: "4",
    title: "Narlıdere Bahçeli Evler",
    slug: "narlidere-bahceli-evler",
    category: "Konut",
    summary: "Eğimli araziye kademeli yerleşen, her dairenin kendi teras bahçesine sahip olduğu sekiz konutluk küçük bir yerleşim.",
    description:
      "Yüksek bloklar yerine mahalle ölçeğinde kalmayı tercih ederek sekiz daireyi arazinin eğimine göre kademelendirdik. Böylece hiçbir daire diğerinin manzarasını ya da güneşini kesmiyor ve her ev kendi toprağa basan terasına açılıyor.\n\nCephede bakım istemeyen doğal sıva ve ahşap güneş kırıcılar tercih ettik. Ortak otoparkı tamamen yer altına alarak bahçe kotunu yayalara ve çocuklara bıraktık.",
    cover_image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1800&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1800&q=85",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1800&q=85",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1800&q=85"
    ],
    location: "Narlıdere, İzmir",
    year: "2023",
    area: "3.200 m²",
    client: "Batı Yapı",
    services: ["Mimari Proje", "Ruhsat & Uygulama", "Peyzaj"],
    is_featured: false,
    sort_order: 4
  },
  {
    id: "5",
    title: "Bozcaada Kitaplık & Avlu",
    slug: "bozcaada-kitaplik-avlu",
    category: "Kültürel & Kamusal",
    summary: "Bağ yolu üzerinde okuma salonu, küçük sergiler ve yaz akşamı söyleşileri için ahşap taşıyıcılı bir yapı.",
    description:
      "Bozcaada'da yıl boyu açık kalacak küçük bir kütüphane ve buluşma mekânı için hafif, sökülüp taşınabilir nitelikte bir ahşap strüktür tasarladık. Yapı, arazideki taş duvar kalıntısının hemen gerisine oturuyor ve önünde rüzgârdan korunan bir okuma avlusu oluşturuyor.\n\nGeniş açılır kanatlar sayesinde yaz aylarında iç mekân tamamen dışarıya katılıyor; kışın ise kuzine sobanın etrafında sıcak bir okuma salonuna dönüşüyor.",
    cover_image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1800&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1800&q=85",
      "https://images.unsplash.com/photo-1519643381401-22c77e60520e?auto=format&fit=crop&w=1800&q=85"
    ],
    location: "Bozcaada, Çanakkale",
    year: "2024",
    area: "290 m²",
    client: "Ada Kültür Girişimi",
    services: ["Konsept Proje", "Ahşap Strüktür Detayı", "Uygulama"],
    is_featured: true,
    sort_order: 5
  },
  {
    id: "6",
    title: "Zekeriyaköy Çamlık Evi",
    slug: "zekeriyakoy-camlik-evi",
    category: "Konut",
    summary: "Arsadaki yaşlı çam ağaçlarını koruyarak etrafına yerleşen, iki katlı sade bir aile evi.",
    description:
      "Dört kişilik bir aile için tasarlanan bu evin planını belirleyen ilk şey, arsanın ortasındaki üç yaşlı fıstık çamı oldu. Tek büyük bir kütle yerine yapıyı L şeklinde kırarak ağaçları avlunun merkezine aldık.\n\nÜst katta çocuk odaları ve ebeveyn bölümü birbirinden ufak bir galeri boşluğuyla ayrılıyor. Dış cephede kireç badana ve doğal ahşap doğramalarla yıllar içinde çevreye iyice karışacak bir görünüm hedefledik.",
    cover_image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1800&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1800&q=85",
      "https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?auto=format&fit=crop&w=1800&q=85"
    ],
    location: "Sarıyer, İstanbul",
    year: "2023",
    area: "440 m²",
    client: "Özel Konut",
    services: ["Mimari Proje", "İç Mekân Tasarımı", "Şantiye Takibi"],
    is_featured: false,
    sort_order: 6
  }
];
