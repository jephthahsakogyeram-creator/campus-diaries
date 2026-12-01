"use server";

import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

export async function uploadPhoto(formData: FormData) {
  const cookieStore = await cookies();
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() { return cookieStore.getAll() },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            )
          } catch {}
        },
      },
    }
  );

  const file = formData.get("file") as File;
  const caption = formData.get("caption") as string;
  const alt = formData.get("alt") as string;

  if (!file) throw new Error("No file provided");

  const fileExt = file.name.split(".").pop();
  const fileName = `${Math.random()}.${fileExt}`;

  // 1. Upload to Storage using the server client
  const { error: uploadError } = await supabase.storage
    .from("gallery")
    .upload(fileName, file, { upsert: false });

  if (uploadError) throw new Error(uploadError.message);

  // 2. Get public URL
  const { data: { publicUrl } } = supabase.storage.from("gallery").getPublicUrl(fileName);

  // 3. Save to database
  const { error: dbError } = await supabase.from("photos").insert({
    url: publicUrl,
    caption,
    alt,
  });

  if (dbError) throw new Error(dbError.message);

  return { success: true };
}
