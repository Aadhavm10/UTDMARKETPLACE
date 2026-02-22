import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { getListingsFeed } from "@backend/db/listings";
import { createListingSchema } from "@backend/validations/listing";
import { createServerClient } from "@backend/supabase/server";
import type { ListingCategory } from "@backend/types";

export async function GET(request: NextRequest) {
  try {
    const params = request.nextUrl.searchParams;
    const category = params.get("category") as ListingCategory | null;
    const q = params.get("q") || undefined;
    const sort = (params.get("sort") as "newest" | "price_asc" | "price_desc") || "newest";
    const cursor = params.get("cursor") || undefined;
    const limit = Math.min(Number(params.get("limit")) || 20, 50);

    const result = await getListingsFeed({
      category: category || undefined,
      q,
      sort,
      cursor,
      limit,
    });

    return NextResponse.json(result);
  } catch {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const parsed = createListingSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid input", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const { image_ids, ...listingData } = parsed.data;
    const supabase = createServerClient();

    const { data: listing, error } = await supabase
      .from("listings")
      .insert({ ...listingData, seller_id: session.user.id })
      .select("*")
      .single();

    if (error || !listing) {
      return NextResponse.json(
        { error: "Failed to create listing" },
        { status: 500 }
      );
    }

    if (image_ids.length > 0) {
      await supabase
        .from("listing_images")
        .update({ listing_id: listing.id })
        .in("id", image_ids);

      const imageUpdates = image_ids.map((imgId, idx) =>
        supabase
          .from("listing_images")
          .update({ listing_id: listing.id, display_order: idx })
          .eq("id", imgId)
      );
      await Promise.all(imageUpdates);
    }

    return NextResponse.json(listing, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
