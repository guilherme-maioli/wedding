import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";

export async function GET(req: NextRequest) {
  const q = req.nextUrl.searchParams.get("q") ?? "";
  if (q.length < 2) return NextResponse.json([]);

  const db = supabaseAdmin();
  const { data, error } = await db
    .from("guests")
    .select("id, name, companions_count, rsvp_confirmations(id)")
    .ilike("name", `%${q}%`)
    .order("name")
    .limit(10);

  if (error) return NextResponse.json([], { status: 500 });

  const results = (data ?? []).map((g: any) => ({
    id: g.id,
    name: g.name,
    companions_count: g.companions_count,
    already_confirmed: (g.rsvp_confirmations as any[]).length > 0,
  }));

  return NextResponse.json(results);
}
