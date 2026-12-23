import { supabase, isSupabaseConfigured } from "./supabase/client";

export const MAX_IMAGE_SIZE_MB = 2;
export const MAX_IMAGE_SIZE_BYTES = MAX_IMAGE_SIZE_MB * 1024 * 1024;
export const IMAGE_TOO_LARGE_ERROR =
  "Görsel boyutu en fazla 2 MB olabilir. Lütfen daha küçük bir dosya seçin.";

/**
 * Resim dosyasını yükler:
 * 1. Supabase bağlı ise: Supabase Storage 'project-images' bucket'ına yükler ve genel URL'yi döndürür.
 *    Hata durumunda sessizce Base64'e düşmez, hatayı fırlatır.
 * 2. Supabase bağlı değilse (Yerel/Demo mod): Resmi Base64 Data URL'e çevirip döndürür.
 */
export async function uploadImageFile(file: File): Promise<string> {
  // Validate file type
  if (!file.type.startsWith("image/")) {
    throw new Error("Lütfen geçerli bir görsel dosyası (PNG, JPG, WEBP) seçin.");
  }

  // Validate file size (max 2 MB)
  if (file.size > MAX_IMAGE_SIZE_BYTES) {
    throw new Error(IMAGE_TOO_LARGE_ERROR);
  }

  // 1. Supabase Storage Upload
  if (isSupabaseConfigured && supabase) {
    const fileExt = file.name.split(".").pop() || "jpg";
    const cleanFileName = `${Date.now()}-${Math.random().toString(36).substring(2, 8)}.${fileExt}`;
    const filePath = `projects/${cleanFileName}`;

    const { data, error } = await supabase.storage
      .from("project-images")
      .upload(filePath, file, {
        cacheControl: "3600",
        upsert: false,
      });

    if (error) {
      throw new Error(
        error.message || "Görsel Supabase Storage'a yüklenirken bir hata oluştu."
      );
    }

    if (!data) {
      throw new Error("Görsel yükleme yanıtı alınamadı.");
    }

    const { data: publicUrlData } = supabase.storage
      .from("project-images")
      .getPublicUrl(filePath);

    if (!publicUrlData?.publicUrl) {
      throw new Error("Yüklenen görselin genel URL adresi oluşturulamadı.");
    }

    return publicUrlData.publicUrl;
  }

  // 2. Local/Demo Fallback (only when Supabase is not configured)
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      if (typeof e.target?.result === "string") {
        resolve(e.target.result);
      } else {
        reject(new Error("Görsel okunamadı"));
      }
    };
    reader.onerror = () => reject(new Error("Dosya yükleme hatası"));
    reader.readAsDataURL(file);
  });
}
