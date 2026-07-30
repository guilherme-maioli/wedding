"use client";

import { useState } from "react";
import { loadStripe } from "@stripe/stripe-js";
import {
  Elements,
  PaymentElement,
  useStripe,
  useElements,
} from "@stripe/react-stripe-js";
import { formatCurrency } from "@/lib/utils";
import type { GiftWithProgress } from "@/lib/types";
import { useLanguage } from "@/context/LanguageContext";
import { localizedGift } from "@/lib/i18n";

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!);

interface Props {
  gift: GiftWithProgress;
}

function PaymentForm({ amount, t }: { amount: number; t: (k: string) => string }) {
  const stripe = useStripe();
  const elements = useElements();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!stripe || !elements) return;
    setLoading(true);
    setError(null);

    const { error: submitError } = await stripe.confirmPayment({
      elements,
      confirmParams: { return_url: `${window.location.origin}/obrigado` },
    });

    if (submitError) {
      setError(submitError.message ?? t("giftDetail.form.errorProcessing"));
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <PaymentElement options={{ layout: "tabs" }} />
      {error && <p className="text-red-500 font-sans text-xs mt-3">{error}</p>}
      <button
        type="submit"
        disabled={!stripe || loading}
        className="btn-brand w-full mt-6"
      >
        {loading ? t("payment.processing") : `${t("gifts.contribute")} ${formatCurrency(amount)}`}
      </button>
    </form>
  );
}

export default function ContributionForm({ gift }: Props) {
  const { t, locale } = useLanguage();
  const localGift = localizedGift(gift, locale);

  const [step, setStep] = useState<"form" | "payment">("form");
  const [clientSecret, setClientSecret] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
    amount: gift.remaining > 0 ? Math.min(50, gift.remaining) : 50,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const maxAmount = gift.remaining > 0 ? gift.remaining : gift.target_amount;

  async function handleFormSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const res = await fetch("/api/payment-intent", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        giftId: gift.id,
        amount: formData.amount,
        contributorName: formData.name,
        contributorEmail: formData.email,
        message: formData.message,
      }),
    });

    const data = await res.json();

    if (!res.ok) {
      setError(data.error ?? t("giftDetail.form.errorUnexpected"));
      setLoading(false);
      return;
    }

    setClientSecret(data.clientSecret);
    setStep("payment");
    setLoading(false);
  }

  if (step === "payment" && clientSecret) {
    return (
      <Elements
        stripe={stripePromise}
        options={{
          clientSecret,
          appearance: {
            theme: "stripe",
            variables: {
              colorPrimary: "#c9a48e",
              fontFamily: "Lato, system-ui, sans-serif",
              borderRadius: "0px",
            },
          },
        }}
      >
        <div className="mb-4">
          <p className="font-sans text-xs text-stone-400">
            {t("giftDetail.form.contributing")} {formatCurrency(formData.amount)}{" "}
            {t("giftDetail.form.for")}{" "}
            <strong className="text-stone-600">{localGift.name}</strong>
          </p>
          <button
            onClick={() => setStep("form")}
            className="font-sans text-xs text-brand hover:underline mt-1"
          >
            {t("giftDetail.form.changeAmount")}
          </button>
        </div>
        <PaymentForm amount={formData.amount} t={t} />
      </Elements>
    );
  }

  return (
    <form onSubmit={handleFormSubmit} className="space-y-4">
      <div>
        <label className="font-sans text-xs tracking-widest uppercase text-stone-400 block mb-1">
          {t("giftDetail.form.name")}
        </label>
        <input
          type="text"
          required
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          className="w-full border border-stone-200 px-4 py-2 font-sans text-sm text-stone-700 focus:outline-none focus:border-brand"
          placeholder={t("giftDetail.form.name").replace(" *", "")}
        />
      </div>

      <div>
        <label className="font-sans text-xs tracking-widest uppercase text-stone-400 block mb-1">
          {t("giftDetail.form.email")}
        </label>
        <input
          type="email"
          required
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          className="w-full border border-stone-200 px-4 py-2 font-sans text-sm text-stone-700 focus:outline-none focus:border-brand"
          placeholder="seu@email.com"
        />
      </div>

      <div>
        <label className="font-sans text-xs tracking-widest uppercase text-stone-400 block mb-1">
          {t("giftDetail.form.amount")}
        </label>
        <input
          type="number"
          required
          min={1}
          max={maxAmount}
          step={1}
          value={formData.amount}
          onChange={(e) => setFormData({ ...formData, amount: Number(e.target.value) })}
          className="w-full border border-stone-200 px-4 py-2 font-sans text-sm text-stone-700 focus:outline-none focus:border-brand"
        />
        <p className="font-sans text-[10px] text-stone-400 mt-1">
          {t("giftDetail.form.amountHint")} {formatCurrency(maxAmount)}
        </p>
      </div>

      <div>
        <label className="font-sans text-xs tracking-widest uppercase text-stone-400 block mb-1">
          {t("giftDetail.form.message")}
        </label>
        <textarea
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          className="w-full border border-stone-200 px-4 py-2 font-sans text-sm text-stone-700 focus:outline-none focus:border-brand resize-none"
          rows={3}
          placeholder={t("giftDetail.form.messagePlaceholder")}
        />
      </div>

      {error && <p className="text-red-500 font-sans text-xs">{error}</p>}

      <button type="submit" disabled={loading} className="btn-brand w-full">
        {loading ? t("giftDetail.form.submitting") : t("giftDetail.form.submit")}
      </button>
    </form>
  );
}
