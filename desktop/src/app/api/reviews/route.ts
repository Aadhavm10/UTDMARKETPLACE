import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { createReviewSchema } from "@backend/validations/review";
import { createServerClient } from "@backend/supabase/server";

export async function POST(request: Request) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const parsed = createReviewSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid input" }, { status: 400 });
    }

    const supabase = createServerClient();

    const { data: listing } = await supabase
      .from("listings")
      .select("status, seller_id, sold_to")
      .eq("id", parsed.data.listing_id)
      .single();

    if (!listing || listing.status !== "sold") {
      return NextResponse.json(
        { error: "Listing must be sold before reviewing" },
        { status: 400 }
      );
    }

    const isBuyer = listing.sold_to === session.user.id;
    const isSeller = listing.seller_id === session.user.id;
    if (!isBuyer && !isSeller) {
      return NextResponse.json(
        { error: "Only buyer or seller can leave a review" },
        { status: 403 }
      );
    }

    const { data: existing } = await supabase
      .from("reviews")
      .select("id")
      .eq("listing_id", parsed.data.listing_id)
      .eq("reviewer_id", session.user.id)
      .single();

    if (existing) {
      return NextResponse.json(
        { error: "You already reviewed this listing" },
        { status: 409 }
      );
    }

    const { data: review, error } = await supabase
      .from("reviews")
      .insert({
        listing_id: parsed.data.listing_id,
        reviewer_id: session.user.id,
        reviewee_id: parsed.data.reviewee_id,
        rating: parsed.data.rating,
        comment: parsed.data.comment ?? "",
      })
      .select("*")
      .single();

    if (error) {
      return NextResponse.json({ error: "Failed to create review" }, { status: 500 });
    }

    await supabase.from("notifications").insert({
      user_id: parsed.data.reviewee_id,
      type: "review_received",
      title: "New review",
      body: `You received a ${parsed.data.rating}-star review`,
      link: `/profile/${parsed.data.reviewee_id}`,
    });

    return NextResponse.json(review, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
