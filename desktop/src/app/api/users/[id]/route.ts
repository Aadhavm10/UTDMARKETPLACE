import { NextResponse } from "next/server";
import { getPublicUser } from "@backend/db/users";
import { createServerClient } from "@backend/supabase/server";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const user = await getPublicUser(id);
    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    const supabase = createServerClient();
    const { data: listings } = await supabase
      .from("listings")
      .select(
        `id, title, price, is_negotiable, is_trade, condition, category, course_number, created_at,
         listing_images!inner(thumbnail_url, display_order)`
      )
      .eq("seller_id", id)
      .eq("status", "active")
      .order("created_at", { ascending: false })
      .limit(20);

    const formattedListings = (listings ?? []).map((l: Record<string, unknown>) => {
      const images = l.listing_images as { thumbnail_url: string; display_order: number }[] | null;
      const cover = images?.find((img) => img.display_order === 0);
      return {
        ...l,
        listing_images: undefined,
        thumbnail: cover?.thumbnail_url ?? null,
        seller: {
          id: user.id,
          display_name: user.display_name,
          avatar_url: user.avatar_url,
          avg_rating: user.avg_rating,
        },
      };
    });

    return NextResponse.json({ user, listings: formattedListings });
  } catch {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
