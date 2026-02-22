import { NextResponse } from "next/server";
import { createServerClient } from "@backend/supabase/server";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const supabase = createServerClient();

    const { data: reviews, error } = await supabase
      .from("reviews")
      .select(
        `id, listing_id, rating, comment, created_at,
         reviewer:users!reviewer_id(id, display_name, avatar_url)`
      )
      .eq("reviewee_id", id)
      .order("created_at", { ascending: false });

    if (error) {
      return NextResponse.json(
        { error: "Failed to fetch reviews" },
        { status: 500 }
      );
    }

    return NextResponse.json(reviews ?? []);
  } catch {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
