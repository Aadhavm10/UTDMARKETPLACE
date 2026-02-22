import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { createServerClient } from "@backend/supabase/server";

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ listingId: string }> }
) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { listingId } = await params;
    const supabase = createServerClient();

    await supabase
      .from("saved_items")
      .delete()
      .eq("user_id", session.user.id)
      .eq("listing_id", listingId);

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
