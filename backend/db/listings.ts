import { createServerClient } from "../supabase/server";
import type { ListingCategory } from "../types";

interface FeedParams {
  category?: ListingCategory;
  q?: string;
  sort?: "newest" | "price_asc" | "price_desc";
  cursor?: string;
  limit?: number;
}

export async function getListingsFeed({
  category,
  q,
  sort = "newest",
  cursor,
  limit = 20,
}: FeedParams) {
  const supabase = createServerClient();

  let query = supabase
    .from("listings")
    .select(
      `id, title, price, is_negotiable, is_trade, condition, category, course_number, created_at,
       seller:users!seller_id(id, display_name, avatar_url, avg_rating),
       listing_images!inner(thumbnail_url, display_order)`
    )
    .eq("status", "active")
    .limit(limit + 1);

  if (category) {
    query = query.eq("category", category);
  }

  if (q) {
    query = query.or(`title.ilike.%${q}%,description.ilike.%${q}%`);
  }

  switch (sort) {
    case "price_asc":
      query = query.order("price", { ascending: true });
      break;
    case "price_desc":
      query = query.order("price", { ascending: false });
      break;
    default:
      query = query.order("created_at", { ascending: false });
  }

  if (cursor) {
    const { data: cursorListing } = await supabase
      .from("listings")
      .select("created_at, price")
      .eq("id", cursor)
      .single();

    if (cursorListing) {
      switch (sort) {
        case "price_asc":
          query = query.gt("price", cursorListing.price);
          break;
        case "price_desc":
          query = query.lt("price", cursorListing.price);
          break;
        default:
          query = query.lt("created_at", cursorListing.created_at);
      }
    }
  }

  const { data, error } = await query;
  if (error) throw error;

  const hasMore = (data?.length ?? 0) > limit;
  const items = (data ?? []).slice(0, limit);

  const formatted = items.map((l: Record<string, unknown>) => {
    const images = l.listing_images as { thumbnail_url: string; display_order: number }[] | null;
    const cover = images?.find((img) => img.display_order === 0) ?? images?.[0];
    return {
      id: l.id,
      title: l.title,
      price: l.price,
      is_negotiable: l.is_negotiable,
      is_trade: l.is_trade,
      condition: l.condition,
      category: l.category,
      course_number: l.course_number,
      created_at: l.created_at,
      seller: l.seller,
      thumbnail: cover?.thumbnail_url ?? null,
    };
  });

  return {
    data: formatted,
    nextCursor: hasMore ? (items[items.length - 1] as Record<string, unknown>).id as string : null,
  };
}

export async function getListingById(id: string, userId?: string) {
  const supabase = createServerClient();

  const { data: listing, error } = await supabase
    .from("listings")
    .select(
      `*,
       seller:users!seller_id(id, display_name, avatar_url, bio, avg_rating, review_count, listing_count, created_at),
       listing_images(id, image_url, thumbnail_url, display_order)`
    )
    .eq("id", id)
    .neq("status", "removed")
    .single();

  if (error || !listing) return null;

  let is_saved = false;
  if (userId) {
    const { data: saved } = await supabase
      .from("saved_items")
      .select("id")
      .eq("user_id", userId)
      .eq("listing_id", id)
      .single();
    is_saved = !!saved;
  }

  supabase
    .from("listings")
    .update({ view_count: (listing.view_count as number) + 1 })
    .eq("id", id)
    .then();

  const images = listing.listing_images as { id: string; image_url: string; thumbnail_url: string; display_order: number }[];
  images.sort((a, b) => a.display_order - b.display_order);

  return { ...listing, images, listing_images: undefined, is_saved };
}
