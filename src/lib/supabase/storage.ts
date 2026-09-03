import { createClient } from "@/lib/supabase/client";

const ALLOWED = new Set(["image/jpeg", "image/png", "image/webp"]);
const MAX_BYTES = 5 * 1024 * 1024;

export async function uploadMedia(file: File, folder: string) {
  if (!ALLOWED.has(file.type)) {
    throw new Error("Use a JPEG, PNG, or WebP photo.");
  }
  if (file.size > MAX_BYTES) {
    throw new Error("Photo must be under 5MB.");
  }

  const supabase = createClient();
  const safe = file.name.replace(/[^a-zA-Z0-9._-]/g, "-");
  const path = `${folder}/${Date.now()}-${safe}`;
  const { error } = await supabase.storage.from("media").upload(path, file, {
    contentType: file.type,
    upsert: false,
  });
  if (error) {
    throw new Error(error.message || "Could not upload. Check the media bucket.");
  }
  const { data } = supabase.storage.from("media").getPublicUrl(path);
  return data.publicUrl;
}
