import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { createServerClient } from "@backend/supabase/server";

export async function GET(request: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const params = request.nextUrl.searchParams;
    const cursor = params.get("cursor");
    const limit = Math.min(Number(params.get("limit")) || 20, 50);
    const supabase = createServerClient();

    let query = supabase
      .from("notifications")
      .select("*")
      .eq("user_id", session.user.id)
      .order("created_at", { ascending: false })
      .limit(limit + 1);

    if (cursor) {
      const { data: cursorRow } = await supabase
        .from("notifications")
        .select("created_at")
        .eq("id", cursor)
        .single();
      if (cursorRow) {
        query = query.lt("created_at", cursorRow.created_at);
      }
    }

    const { data } = await query;
    const hasMore = (data?.length ?? 0) > limit;
    const items = (data ?? []).slice(0, limit);

    const { count: unreadCount } = await supabase
      .from("notifications")
      .select("id", { count: "exact", head: true })
      .eq("user_id", session.user.id)
      .eq("is_read", false);

    return NextResponse.json({
      data: items,
      nextCursor: hasMore ? items[items.length - 1].id : null,
      unread_count: unreadCount ?? 0,
    });
  } catch {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
