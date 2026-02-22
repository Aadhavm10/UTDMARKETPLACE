import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { createServerClient } from "@backend/supabase/server";
import { randomUUID } from "crypto";

const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp", "image/heic"];
const MAX_SIZE = 10 * 1024 * 1024; // 10MB

export async function POST(request: Request) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const formData = await request.formData();
    const file = formData.get("file") as File | null;

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    if (!ALLOWED_TYPES.includes(file.type)) {
      return NextResponse.json(
        { error: "Invalid file type. Allowed: JPEG, PNG, WebP, HEIC" },
        { status: 400 }
      );
    }

    if (file.size > MAX_SIZE) {
      return NextResponse.json(
        { error: "File too large. Maximum size is 10MB" },
        { status: 400 }
      );
    }

    const supabase = createServerClient();
    const uuid = randomUUID();
    const ext = file.name.split(".").pop() || "jpg";
    const path = `listings/${session.user.id}/${uuid}.${ext}`;
    const thumbPath = `listings/${session.user.id}/thumb_${uuid}.${ext}`;

    const buffer = Buffer.from(await file.arrayBuffer());

    const { error: uploadError } = await supabase.storage
      .from("listing-images")
      .upload(path, buffer, { contentType: file.type });

    if (uploadError) {
      return NextResponse.json(
        { error: "Failed to upload image" },
        { status: 500 }
      );
    }

    // For MVP, use the same image as thumbnail (proper thumbnail generation can be added later with Sharp on a serverless function)
    const { error: thumbError } = await supabase.storage
      .from("listing-images")
      .upload(thumbPath, buffer, { contentType: file.type });

    if (thumbError) {
      // Non-critical: continue without thumbnail
      console.error("Thumbnail upload failed:", thumbError);
    }

    const { data: urlData } = supabase.storage
      .from("listing-images")
      .getPublicUrl(path);
    const { data: thumbUrlData } = supabase.storage
      .from("listing-images")
      .getPublicUrl(thumbPath);

    const imageUrl = urlData.publicUrl;
    const thumbnailUrl = thumbError ? imageUrl : thumbUrlData.publicUrl;

    const { data: imageRow, error: insertError } = await supabase
      .from("listing_images")
      .insert({
        image_url: imageUrl,
        thumbnail_url: thumbnailUrl,
        listing_id: null as unknown as string,
      })
      .select("id, image_url, thumbnail_url")
      .single();

    if (insertError) {
      return NextResponse.json(
        { error: "Failed to save image record" },
        { status: 500 }
      );
    }

    return NextResponse.json(imageRow, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
