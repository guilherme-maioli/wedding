import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";

export async function POST(req: NextRequest) {
  try {
    const { guestId, confirmedNames, phone, confirmedCount } = await req.json();

    if (!guestId || !confirmedNames || !phone || !confirmedCount) {
      return NextResponse.json({ error: "Campos obrigatórios ausentes." }, { status: 400 });
    }

    if (!Array.isArray(confirmedNames) || confirmedNames.length !== Number(confirmedCount)) {
      return NextResponse.json({ error: "Dados inválidos." }, { status: 400 });
    }

    if (Number(confirmedCount) < 1) {
      return NextResponse.json({ error: "Mínimo de 1 pessoa." }, { status: 400 });
    }

    const db = supabaseAdmin();

    const { data: guest, error: guestError } = await db
      .from("guests")
      .select("id, companions_count")
      .eq("id", guestId)
      .single();

    if (guestError || !guest) {
      return NextResponse.json({ error: "Convidado não encontrado." }, { status: 404 });
    }

    if (Number(confirmedCount) > guest.companions_count) {
      return NextResponse.json({ error: "Número de confirmados excede o limite." }, { status: 400 });
    }

    const { data: existing } = await db
      .from("rsvp_confirmations")
      .select("id")
      .eq("guest_id", guestId)
      .maybeSingle();

    if (existing) {
      return NextResponse.json({ error: "Esta confirmação já foi registrada." }, { status: 409 });
    }

    const { error: insertError } = await db.from("rsvp_confirmations").insert({
      guest_id: guestId,
      confirmed_names: confirmedNames,
      phone,
      confirmed_count: Number(confirmedCount),
    });

    if (insertError) {
      return NextResponse.json({ error: "Erro ao registrar confirmação." }, { status: 500 });
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Erro interno." }, { status: 500 });
  }
}
