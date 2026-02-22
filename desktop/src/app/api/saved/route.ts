import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { createServerClient } from "@backend/supabase/server";

export async function GET() {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const supabase = createServerClient();
    const { data } = await supabase
      .from("saved_items")
      .select(
        `listing_id,
         listing:listings!listing_id(
           id, title, price, is_negotiable, is_trade, condition, category, course_number, created_at, status,
           seller:users!seller_id(id, display_name, avatar_url, avg_rating),
           listing_images(thumbnail_url, display_order)
         )`
      )
      .eq("user_id", session.user.id)
      .order("created_at", { ascending: false });

    const formatted = (data ?? []).map((item: Record<string, unknown>) => {
      const listing = item.listing as Record<string, unknown>;
      const images = listing?.listing_images as { thumbnail_url: string; display_order: number }[] | null;
      const cover = images?.find((img) => img.display_order === 0) ?? images?.[0];
      return {
        ...listing,
        listing_images: undefined,
        thumbnail: cover?.thumbnail_url ?? null,
      };
    });

    return NextResponse.json(formatted);
  } catch {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { listing_id } = await request.json();
    if (!listing_id) {
      return NextResponse.json({ error: "listing_id required" }, { status: 400 });
    }

    const supabase = createServerClient();
    await supabase
      .from("saved_items")
      .upsert({ user_id: session.user.id, listing_id }, { onConflict: "user_id,listing_id" });

    return NextResponse.json({ success: true }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
