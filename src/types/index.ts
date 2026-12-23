export interface Project {
  id: string;
  title: string;
  slug: string;
  category: ProjectCategory;
  summary: string;
  description: string;
  cover_image: string;
  gallery: string[];
  location: string;
  year: string;
  area: string;
  client?: string;
  services: string[];
  is_featured: boolean;
  sort_order: number;
  created_at?: string;
}

export type ProjectCategory = 
  | "Tümü"
  | "Konut"
  | "Ticari"
  | "İç Mimari"
  | "Villa"
  | "Kültürel & Kamusal";

export interface SiteSettings {
  // 1. Header & Marka
  brand_name_main: string;
  brand_name_sub: string;
  nav_projects_label: string;
  nav_about_label: string;

  // 2. Ana Sayfa - Hero
  hero_badge: string;
  hero_title_html: string;
  hero_description: string;
  hero_primary_btn_text: string;
  hero_secondary_btn_text: string;

  // 3. Ana Sayfa - Öne Çıkanlar & Manifesto
  featured_section_tag: string;
  featured_section_title: string;
  featured_view_all_text: string;
  manifesto_tag: string;
  manifesto_quote: string;
  manifesto_body: string;
  manifesto_btn_text: string;

  // 4. Projeler Sayfası
  projects_page_tag: string;
  projects_page_title: string;

  // 5. Hakkımızda Pop-up
  about_modal_tag: string;
  about_modal_title: string;
  about_tab1_label: string;
  about_tab2_label: string;
  about_tab3_label: string;
  about_title: string;
  about_subtitle: string;
  about_description_p1: string;
  about_description_p2: string;
  philosophy: string;
  stat_1_number: string;
  stat_1_label: string;
  stat_2_number: string;
  stat_2_label: string;
  stat_3_number: string;
  stat_3_label: string;

  // 6. Hizmetlerimiz
  services: {
    title: string;
    description: string;
  }[];

  // 7. İletişim & Sosyal Medya
  contact_email: string;
  contact_phone: string;
  contact_address: string;
  contact_hours: string;
  instagram_url?: string;
  linkedin_url?: string;
  maps_url?: string;

  // 8. Footer
  footer_description: string;
  footer_copyright: string;
}

export interface ContactMessage {
  id?: string;
  name: string;
  email: string;
  phone?: string;
  subject?: string;
  message: string;
  is_read?: boolean;
  created_at?: string;
}
