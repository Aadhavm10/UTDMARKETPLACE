import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { sendMessageSchema } from "@backend/validations/message";
import { createServerClient } from "@backend/supabase/server";

export async function POST(request: Request) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const parsed = sendMessageSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid input" }, { status: 400 });
    }

    const supabase = createServerClient();

    const { data: conv } = await supabase
      .from("conversations")
      .select("buyer_id, seller_id")
      .eq("id", parsed.data.conversation_id)
      .single();

    if (!conv) {
      return NextResponse.json({ error: "Conversation not found" }, { status: 404 });
    }
    if (conv.buyer_id !== session.user.id && conv.seller_id !== session.user.id) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const { data: message, error } = await supabase
      .from("messages")
      .insert({
        conversation_id: parsed.data.conversation_id,
        sender_id: session.user.id,
        body: parsed.data.body,
      })
      .select("*")
      .single();

    if (error) {
      return NextResponse.json({ error: "Failed to send message" }, { status: 500 });
    }

    const recipientId = conv.buyer_id === session.user.id ? conv.seller_id : conv.buyer_id;
    await supabase.from("notifications").insert({
      user_id: recipientId,
      type: "new_message",
      title: "New message",
      body: parsed.data.body.slice(0, 100),
      link: `/messages/${parsed.data.conversation_id}`,
    });

    return NextResponse.json(message, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
