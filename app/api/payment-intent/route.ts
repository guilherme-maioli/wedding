import { NextRequest, NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";
import { supabaseAdmin } from "@/lib/supabase";

export async function POST(req: NextRequest) {
  try {
    const { giftId, amount, contributorName, contributorEmail, message } =
      await req.json();

    if (!giftId || !amount || !contributorName || !contributorEmail) {
      return NextResponse.json({ error: "Campos obrigatórios ausentes." }, { status: 400 });
    }

    const amountCents = Math.round(Number(amount) * 100);
    if (amountCents < 100) {
      return NextResponse.json({ error: "Valor mínimo é R$1,00." }, { status: 400 });
    }

    const db = supabaseAdmin();

    // Verifica se o presente existe
    const { data: gift, error: giftError } = await db
      .from("gifts")
      .select("id, name, target_amount")
      .eq("id", giftId)
      .single();

    if (giftError || !gift) {
      return NextResponse.json({ error: "Presente não encontrado." }, { status: 404 });
    }

    // Cria o PaymentIntent no Stripe
    const paymentIntent = await stripe.paymentIntents.create({
      amount: amountCents,
      currency: "brl",
      automatic_payment_methods: { enabled: true },
      metadata: {
        giftId,
        giftName: gift.name,
        contributorName,
        contributorEmail,
      },
      description: `Contribuição para: ${gift.name} — Casamento Jessica & Guilherme`,
    });

    // Salva a contribuição com status pending
    const { error: insertError } = await db.from("contributions").insert({
      gift_id: giftId,
      contributor_name: contributorName,
      contributor_email: contributorEmail,
      amount: Number(amount),
      message: message || null,
      stripe_payment_intent_id: paymentIntent.id,
      status: "pending",
    });

    if (insertError) {
      await stripe.paymentIntents.cancel(paymentIntent.id);
      return NextResponse.json({ error: "Erro ao registrar contribuição." }, { status: 500 });
    }

    return NextResponse.json({ clientSecret: paymentIntent.client_secret });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Erro interno." }, { status: 500 });
  }
}
