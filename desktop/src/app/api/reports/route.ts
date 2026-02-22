import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { createReportSchema } from "@backend/validations/report";
import { createServerClient } from "@backend/supabase/server";

export async function POST(request: Request) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const parsed = createReportSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid input" }, { status: 400 });
    }

    const supabase = createServerClient();

    const { data: existing } = await supabase
      .from("reports")
      .select("id")
      .eq("reporter_id", session.user.id)
      .eq("target_id", parsed.data.target_id)
      .single();

    if (existing) {
      return NextResponse.json(
        { error: "You already reported this" },
        { status: 409 }
      );
    }

    const { data: report, error } = await supabase
      .from("reports")
      .insert({
        reporter_id: session.user.id,
        ...parsed.data,
      })
      .select("*")
      .single();

    if (error) {
      return NextResponse.json({ error: "Failed to file report" }, { status: 500 });
    }

    return NextResponse.json(report, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
