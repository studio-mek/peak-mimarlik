import { Project, SiteSettings, ContactMessage } from "@/types";
import { INITIAL_PROJECTS, INITIAL_SITE_SETTINGS } from "./mock-data";
import { supabase, isSupabaseConfigured } from "./supabase/client";

const LOCAL_STORAGE_PROJECTS_KEY = "peak_mimarlik_local_projects";
const LOCAL_STORAGE_SETTINGS_KEY = "peak_mimarlik_local_settings";
const LOCAL_STORAGE_MESSAGES_KEY = "peak_mimarlik_local_messages";

// --- PROJELER SERVİSİ ---

export async function getProjects(): Promise<Project[]> {
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase
        .from("projects")
        .select("*")
        .order("sort_order", { ascending: true })
        .order("created_at", { ascending: false });

      if (!error && Array.isArray(data)) {
        return data as Project[];
      }
      if (error) {
        console.warn("Supabase fetch error, falling back to local/mock:", error);
      }
    } catch (e) {
      console.warn("Supabase fetch failed, falling back to local/mock:", e);
    }
  }

  // Fallback / Standalone mode
  if (typeof window !== "undefined") {
    try {
      const stored = localStorage.getItem(LOCAL_STORAGE_PROJECTS_KEY);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (e) {
      console.error("Local storage read error", e);
    }
  }

  return INITIAL_PROJECTS;
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  const projects = await getProjects();
  return projects.find((p) => p.slug === slug) || null;
}

export async function getFeaturedProjects(): Promise<Project[]> {
  const projects = await getProjects();
  return projects.filter((p) => p.is_featured);
}

export async function saveProject(project: Partial<Project>): Promise<Project> {
  const projects = await getProjects();
  let updatedProject: Project;

  if (project.id) {
    // Update
    if (isSupabaseConfigured && supabase) {
      const { data, error } = await supabase
        .from("projects")
        .update(project)
        .eq("id", project.id)
        .select()
        .single();

      if (error) {
        throw new Error(error.message || "Proje güncellenirken bir hata oluştu.");
      }
      if (!data) {
        throw new Error("Güncellenen proje verisi alınamadı.");
      }
      return data as Project;
    }

    updatedProject = {
      ...(projects.find(p => p.id === project.id) || INITIAL_PROJECTS[0]),
      ...project
    } as Project;

    const newProjects = projects.map(p => p.id === project.id ? updatedProject : p);
    if (typeof window !== "undefined") {
      localStorage.setItem(LOCAL_STORAGE_PROJECTS_KEY, JSON.stringify(newProjects));
    }
  } else {
    // Insert
    const newId = typeof crypto !== "undefined" && crypto.randomUUID ? crypto.randomUUID() : String(Date.now());
    const newProj: Project = {
      id: newId,
      title: project.title || "Yeni Proje",
      slug: project.slug || `proje-${Date.now()}`,
      category: project.category || "Konut",
      summary: project.summary || "",
      description: project.description || "",
      cover_image: project.cover_image || "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1800&q=85",
      gallery: project.gallery || [],
      location: project.location || "İstanbul",
      year: project.year || String(new Date().getFullYear()),
      area: project.area || "200 m²",
      client: project.client || "",
      services: project.services || ["Mimari Tasarım"],
      is_featured: project.is_featured ?? false,
      sort_order: project.sort_order ?? (projects.length + 1),
      created_at: new Date().toISOString()
    };

    if (isSupabaseConfigured && supabase) {
      const { data, error } = await supabase
        .from("projects")
        .insert([newProj])
        .select()
        .single();

      if (error) {
        throw new Error(error.message || "Proje kaydedilirken bir hata oluştu.");
      }
      if (!data) {
        throw new Error("Kaydedilen proje verisi alınamadı.");
      }
      return data as Project;
    }

    updatedProject = newProj;
    const newProjects = [newProj, ...projects];
    if (typeof window !== "undefined") {
      localStorage.setItem(LOCAL_STORAGE_PROJECTS_KEY, JSON.stringify(newProjects));
    }
  }

  return updatedProject;
}

export async function deleteProject(id: string): Promise<boolean> {
  if (isSupabaseConfigured && supabase) {
    const { error } = await supabase.from("projects").delete().eq("id", id);
    if (error) {
      console.error("Supabase delete error", error);
      return false;
    }
  }

  if (typeof window !== "undefined") {
    const projects = await getProjects();
    const filtered = projects.filter(p => p.id !== id);
    localStorage.setItem(LOCAL_STORAGE_PROJECTS_KEY, JSON.stringify(filtered));
  }
  return true;
}

export async function resetProjectsToInitial(): Promise<void> {
  if (typeof window !== "undefined") {
    localStorage.setItem(LOCAL_STORAGE_PROJECTS_KEY, JSON.stringify(INITIAL_PROJECTS));
  }
}

// --- SİTE AYARLARI SERVİSİ ---

export async function getSiteSettings(): Promise<SiteSettings> {
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase
        .from("site_settings")
        .select("value")
        .eq("key", "main_settings")
        .maybeSingle();

      if (!error && data?.value) {
        return data.value as SiteSettings;
      }
    } catch (e) {
      console.warn("Supabase fetch site settings failed:", e);
    }
  }

  if (typeof window !== "undefined") {
    try {
      const stored = localStorage.getItem(LOCAL_STORAGE_SETTINGS_KEY);
      if (stored) return JSON.parse(stored);
    } catch (e) {
      console.error("Local storage error", e);
    }
  }

  return INITIAL_SITE_SETTINGS;
}

export async function saveSiteSettings(settings: SiteSettings): Promise<SiteSettings> {
  if (isSupabaseConfigured && supabase) {
    const { error } = await supabase
      .from("site_settings")
      .upsert(
        { key: "main_settings", value: settings, updated_at: new Date().toISOString() },
        { onConflict: "key" }
      );

    if (error) {
      throw new Error(error.message || "Site ayarları kaydedilirken bir hata oluştu.");
    }
    return settings;
  }

  if (typeof window !== "undefined") {
    localStorage.setItem(LOCAL_STORAGE_SETTINGS_KEY, JSON.stringify(settings));
  }
  return settings;
}

// --- İLETİŞİM MESAJLARI SERVİSİ ---

export async function submitContactMessage(message: ContactMessage): Promise<boolean> {
  if (isSupabaseConfigured && supabase) {
    const { error } = await supabase.from("messages").insert([
      {
        name: message.name,
        email: message.email,
        phone: message.phone || null,
        subject: message.subject || null,
        message: message.message,
      },
    ]);
    if (error) {
      throw new Error(error.message || "Mesajınız gönderilirken bir hata oluştu.");
    }
    return true;
  }

  // Local storage fallback
  if (typeof window !== "undefined") {
    try {
      const existing = JSON.parse(localStorage.getItem(LOCAL_STORAGE_MESSAGES_KEY) || "[]");
      existing.unshift({
        ...message,
        id: String(Date.now()),
        is_read: false,
        created_at: new Date().toISOString()
      });
      localStorage.setItem(LOCAL_STORAGE_MESSAGES_KEY, JSON.stringify(existing));
      return true;
    } catch (e) {
      console.error("Local storage message error", e);
    }
  }
  return true;
}

export async function getContactMessages(): Promise<ContactMessage[]> {
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase
        .from("messages")
        .select("*")
        .order("created_at", { ascending: false });

      if (!error && data) return data as ContactMessage[];
    } catch (e) {
      console.error("Supabase messages fetch error", e);
    }
  }

  if (typeof window !== "undefined") {
    try {
      return JSON.parse(localStorage.getItem(LOCAL_STORAGE_MESSAGES_KEY) || "[]");
    } catch (e) {
      console.error("Local storage error", e);
    }
  }
  return [];
}

export async function markContactMessageRead(id: string): Promise<void> {
  if (isSupabaseConfigured && supabase) {
    const { error } = await supabase
      .from("messages")
      .update({ is_read: true })
      .eq("id", id);

    if (error) {
      throw new Error(error.message || "Mesaj okundu olarak işaretlenemedi.");
    }
    return;
  }

  if (typeof window !== "undefined") {
    const existing: ContactMessage[] = JSON.parse(
      localStorage.getItem(LOCAL_STORAGE_MESSAGES_KEY) || "[]"
    );
    const updated = existing.map((m) =>
      m.id === id ? { ...m, is_read: true } : m
    );
    localStorage.setItem(LOCAL_STORAGE_MESSAGES_KEY, JSON.stringify(updated));
  }
}

export async function deleteContactMessage(id: string): Promise<void> {
  if (isSupabaseConfigured && supabase) {
    const { error } = await supabase.from("messages").delete().eq("id", id);
    if (error) {
      throw new Error(error.message || "Mesaj silinemedi.");
    }
    return;
  }

  if (typeof window !== "undefined") {
    const existing: ContactMessage[] = JSON.parse(
      localStorage.getItem(LOCAL_STORAGE_MESSAGES_KEY) || "[]"
    );
    const filtered = existing.filter((m) => m.id !== id);
    localStorage.setItem(LOCAL_STORAGE_MESSAGES_KEY, JSON.stringify(filtered));
  }
}
