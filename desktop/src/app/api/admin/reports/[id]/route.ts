import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { createServerClient } from "@backend/supabase/server";

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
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

    const { id } = await params;
    const { status, action } = await request.json();

    if (!["dismissed", "action_taken"].includes(status)) {
      return NextResponse.json({ error: "Invalid status" }, { status: 400 });
    }

    await supabase
      .from("reports")
      .update({
        status,
        resolved_by: session.user.id,
        resolved_at: new Date().toISOString(),
      })
      .eq("id", id);

    if (action === "remove_listing") {
      const { data: report } = await supabase
        .from("reports")
        .select("target_id, target_type")
        .eq("id", id)
        .single();

      if (report?.target_type === "listing") {
        await supabase
          .from("listings")
          .update({ status: "removed" })
          .eq("id", report.target_id);
      }
    }

    if (action === "ban_user") {
      const { data: report } = await supabase
        .from("reports")
        .select("target_id, target_type")
        .eq("id", id)
        .single();

      if (report?.target_type === "user") {
        await supabase
          .from("users")
          .update({ is_banned: true })
          .eq("id", report.target_id);
      }
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
