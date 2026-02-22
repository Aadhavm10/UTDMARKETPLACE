import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { createServerClient } from "@backend/supabase/server";

export async function GET() {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const supabase = createServerClient();
    const { data: adminUser } = await supabase
      .from("users")
      .select("is_admin")
      .eq("id", session.user.id)
      .single();

    if (!adminUser?.is_admin) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const weekAgo = new Date(today);
    weekAgo.setDate(weekAgo.getDate() - 7);

    const [users, active, listingsToday, listingsWeek, messages, pendingReports, sold] =
      await Promise.all([
        supabase.from("users").select("id", { count: "exact", head: true }),
        supabase.from("listings").select("id", { count: "exact", head: true }).eq("status", "active"),
        supabase.from("listings").select("id", { count: "exact", head: true }).gte("created_at", today.toISOString()),
        supabase.from("listings").select("id", { count: "exact", head: true }).gte("created_at", weekAgo.toISOString()),
        supabase.from("messages").select("id", { count: "exact", head: true }),
        supabase.from("reports").select("id", { count: "exact", head: true }).eq("status", "pending"),
        supabase.from("listings").select("id", { count: "exact", head: true }).eq("status", "sold"),
      ]);

    return NextResponse.json({
      total_users: users.count ?? 0,
      active_listings: active.count ?? 0,
      listings_today: listingsToday.count ?? 0,
      listings_this_week: listingsWeek.count ?? 0,
      total_messages: messages.count ?? 0,
      pending_reports: pendingReports.count ?? 0,
      total_sold: sold.count ?? 0,
    });
  } catch {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
