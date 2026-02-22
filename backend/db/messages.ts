import { createServerClient } from "../supabase/server";

export async function getConversations(userId: string) {
  const supabase = createServerClient();

  const { data, error } = await supabase
    .from("conversations")
    .select(
      `id, listing_id, buyer_id, seller_id, last_message_at,
       listing:listings!listing_id(id, title, status,
         listing_images(thumbnail_url, display_order)
       ),
       buyer:users!buyer_id(id, display_name, avatar_url),
       seller:users!seller_id(id, display_name, avatar_url)`
    )
    .or(`buyer_id.eq.${userId},seller_id.eq.${userId}`)
    .order("last_message_at", { ascending: false });

  if (error) throw error;

  const formatted = await Promise.all(
    (data ?? []).map(async (conv: Record<string, unknown>) => {
      const otherUser = conv.buyer_id === userId ? conv.seller : conv.buyer;

      const { data: lastMsg } = await supabase
        .from("messages")
        .select("body, created_at, sender_id")
        .eq("conversation_id", conv.id as string)
        .order("created_at", { ascending: false })
        .limit(1)
        .single();

      const { count } = await supabase
        .from("messages")
        .select("id", { count: "exact", head: true })
        .eq("conversation_id", conv.id as string)
        .eq("is_read", false)
        .neq("sender_id", userId);

      const listing = conv.listing as Record<string, unknown>;
      const images = listing?.listing_images as { thumbnail_url: string; display_order: number }[] | null;
      const cover = images?.find((img) => img.display_order === 0) ?? images?.[0];

      return {
        id: conv.id,
        listing: {
          id: listing?.id,
          title: listing?.title,
          thumbnail: cover?.thumbnail_url ?? null,
          status: listing?.status,
        },
        other_user: otherUser,
        last_message: lastMsg ?? null,
        unread_count: count ?? 0,
      };
    })
  );

  return formatted;
}

export async function getConversationMessages(conversationId: string, userId: string) {
  const supabase = createServerClient();

  const { data: conv } = await supabase
    .from("conversations")
    .select(
      `id, listing_id, buyer_id, seller_id,
       listing:listings!listing_id(id, title, status, price,
         listing_images(thumbnail_url, display_order)
       ),
       buyer:users!buyer_id(id, display_name, avatar_url),
       seller:users!seller_id(id, display_name, avatar_url)`
    )
    .eq("id", conversationId)
    .single();

  if (!conv) return null;
  if (conv.buyer_id !== userId && conv.seller_id !== userId) return null;

  const { data: messages } = await supabase
    .from("messages")
    .select("*")
    .eq("conversation_id", conversationId)
    .order("created_at", { ascending: true });

  await supabase
    .from("messages")
    .update({ is_read: true })
    .eq("conversation_id", conversationId)
    .eq("is_read", false)
    .neq("sender_id", userId);

  const otherUser = conv.buyer_id === userId ? conv.seller : conv.buyer;
  const listing = conv.listing as unknown as Record<string, unknown>;
  const images = listing?.listing_images as { thumbnail_url: string; display_order: number }[] | null;
  const cover = images?.find((img) => img.display_order === 0) ?? images?.[0];

  return {
    conversation: {
      id: conv.id,
      listing: {
        id: listing?.id,
        title: listing?.title,
        status: listing?.status,
        price: listing?.price,
        thumbnail: cover?.thumbnail_url ?? null,
      },
      other_user: otherUser,
    },
    messages: messages ?? [],
  };
}
