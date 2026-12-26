import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ObrigadoContent from "@/components/ObrigadoContent";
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
    .select("contributor_name, gift:gifts(name)")
    .eq("stripe_payment_intent_id", paymentIntentId)
    .single();
  return data as { contributor_name: string; gift: { name: string } | null } | null;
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
      <main className="px-6 pb-24 pt-32">
        <ObrigadoContent contribution={contribution} />
      </main>
      <Footer />
    </>
  );
}
