import Navbar from "@/components/Navbar";
import Link from "next/link";
import { getSupabase } from "@/lib/supabase";

export const metadata = {
  title: "Obrigado! — Jessica & Guilherme",
};

export const dynamic = "force-dynamic";

async function getContribution(paymentIntentId: string | null) {
  if (!paymentIntentId) return null;
  const supabase = getSupabase();
  const { data } = await supabase
    .from("contributions")
    .select("*, gift:gifts(name)")
    .eq("stripe_payment_intent_id", paymentIntentId)
    .single();
  return data;
}

export default async function ObrigadoPage({
  searchParams,
}: {
  searchParams: { payment_intent?: string };
}) {
  const contribution = await getContribution(searchParams.payment_intent ?? null);

  return (
    <>
      <Navbar />
      <main className="min-h-screen flex items-center justify-center px-6 bg-stone-50">
        <div className="text-center max-w-md">
          <div className="w-16 h-16 rounded-full border border-brand flex items-center justify-center mx-auto mb-6 font-serif text-3xl text-brand">
            ♡
          </div>

          <h1 className="font-serif text-4xl text-stone-700 mb-4">Muito Obrigado!</h1>

          {contribution ? (
            <p className="font-sans text-stone-500 text-sm leading-relaxed mb-8">
              <strong className="text-stone-700">{contribution.contributor_name}</strong>,
              sua contribuição para{" "}
              <strong className="text-brand">{(contribution.gift as any)?.name}</strong>{" "}
              foi recebida com todo o nosso amor. Vocês fazem parte do nosso dia especial!
            </p>
          ) : (
            <p className="font-sans text-stone-500 text-sm leading-relaxed mb-8">
              Sua contribuição foi recebida com todo o nosso amor. Vocês fazem parte do nosso dia especial!
            </p>
          )}

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/lista" className="btn-outline">Ver mais presentes</Link>
            <Link href="/" className="btn-brand">Voltar ao início</Link>
          </div>
        </div>
      </main>
    </>
  );
}
