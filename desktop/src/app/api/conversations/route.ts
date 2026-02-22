import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { getConversations } from "@backend/db/messages";
import { startConversationSchema } from "@backend/validations/message";
import { createServerClient } from "@backend/supabase/server";

export async function GET() {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    const conversations = await getConversations(session.user.id);
    return NextResponse.json(conversations);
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

    const body = await request.json();
    const parsed = startConversationSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid input" }, { status: 400 });
    }

    const supabase = createServerClient();

    const { data: listing } = await supabase
      .from("listings")
      .select("seller_id")
      .eq("id", parsed.data.listing_id)
      .single();

    if (!listing) {
      return NextResponse.json({ error: "Listing not found" }, { status: 404 });
    }
    if (listing.seller_id === session.user.id) {
      return NextResponse.json(
        { error: "Cannot message your own listing" },
        { status: 400 }
      );
    }

    let { data: conv } = await supabase
      .from("conversations")
      .select("id")
      .eq("listing_id", parsed.data.listing_id)
      .eq("buyer_id", session.user.id)
      .single();

    let status = 200;
    if (!conv) {
      const { data: newConv, error } = await supabase
        .from("conversations")
        .insert({
          listing_id: parsed.data.listing_id,
          buyer_id: session.user.id,
          seller_id: listing.seller_id,
        })
        .select("id")
        .single();

      if (error || !newConv) {
        return NextResponse.json({ error: "Failed to create conversation" }, { status: 500 });
      }
      conv = newConv;
      status = 201;
    }

    await supabase.from("messages").insert({
      conversation_id: conv.id,
      sender_id: session.user.id,
      body: parsed.data.message,
    });

    return NextResponse.json(conv, { status });
  } catch {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
