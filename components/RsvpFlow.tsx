"use client";

import { useState, useEffect } from "react";
import { useLanguage } from "@/context/LanguageContext";

type Step = "search" | "count" | "names" | "success";

interface SearchResult {
  id: string;
  name: string;
  companions_count: number;
  already_confirmed: boolean;
}

const RSVP_DEADLINE = new Date("2027-08-02");

export default function RsvpFlow() {
  const { t } = useLanguage();
  const [step, setStep] = useState<Step>("search");
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [searching, setSearching] = useState(false);
  const [selected, setSelected] = useState<SearchResult | null>(null);
  const [confirmedCount, setConfirmedCount] = useState(1);
  const [phone, setPhone] = useState("");
  const [confirmedNames, setConfirmedNames] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isClosed = new Date() > RSVP_DEADLINE;

  useEffect(() => {
    if (query.length < 2) {
      setResults([]);
      return;
    }
    setSearching(true);
    const timer = setTimeout(async () => {
      const res = await fetch(`/api/rsvp/search?q=${encodeURIComponent(query)}`);
      const data = await res.json();
      setResults(data);
      setSearching(false);
    }, 300);
    return () => clearTimeout(timer);
  }, [query]);

  function handleSelect(guest: SearchResult) {
    if (guest.already_confirmed) return;
    setSelected(guest);
    setConfirmedCount(guest.companions_count);
    setError(null);
    setStep("count");
  }

  function handleCountNext(e: React.FormEvent) {
    e.preventDefault();
    const names = Array(confirmedCount).fill("");
    names[0] = selected!.name;
    setConfirmedNames(names);
    setError(null);
    setStep("names");
  }

  async function handleConfirm(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const res = await fetch("/api/rsvp", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        guestId: selected!.id,
        confirmedNames,
        phone,
        confirmedCount,
      }),
    });

    const data = await res.json();
    if (!res.ok) {
      setError(data.error ?? t("rsvp.genericError"));
      setLoading(false);
      return;
    }
    setStep("success");
    setLoading(false);
  }

  if (isClosed) {
    return (
      <div className="text-center py-20 max-w-md mx-auto">
        <p className="font-serif text-xl text-stone-500">{t("rsvp.closed")}</p>
      </div>
    );
  }

  /* ── STEP: success ── */
  if (step === "success") {
    const message = t("rsvp.successMessage").replace("{name}", selected!.name);
    return (
      <div className="text-center max-w-md mx-auto">
        <div className="w-16 h-16 rounded-full border border-brand flex items-center justify-center mx-auto mb-6 font-serif text-3xl text-brand">
          ✓
        </div>
        <h2 className="font-serif text-3xl text-stone-700 mb-4">{t("rsvp.successTitle")}</h2>
        <p className="font-sans text-stone-500 text-sm leading-relaxed mb-6">{message}</p>
        <div className="font-sans text-xs text-stone-400 space-y-1 text-left bg-stone-50 p-4 border border-stone-100">
          <p><strong className="text-stone-600">{t("rsvp.phoneLabel").replace(" *", "")}:</strong> {phone}</p>
          {confirmedNames.map((name, i) => (
            <p key={i}><strong className="text-stone-600">{t("rsvp.guestLabel")} {i + 1}:</strong> {name}</p>
          ))}
        </div>
      </div>
    );
  }

  /* ── STEP: names ── */
  if (step === "names") {
    return (
      <div className="max-w-md mx-auto">
        <button onClick={() => setStep("count")} className="font-sans text-xs text-brand hover:underline mb-6 block">
          {t("rsvp.back")}
        </button>
        <p className="font-sans text-xs tracking-[0.3em] uppercase text-brand mb-2">{t("rsvp.step3Title")}</p>
        <h2 className="font-serif text-2xl text-stone-700 mb-6">{selected!.name}</h2>
        <form onSubmit={handleConfirm} className="space-y-3">
          {confirmedNames.map((name, i) => (
            <div key={i}>
              <label className="font-sans text-xs tracking-widest uppercase text-stone-400 block mb-1">
                {t("rsvp.guestLabel")} {i + 1} *
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => {
                  const next = [...confirmedNames];
                  next[i] = e.target.value;
                  setConfirmedNames(next);
                }}
                className="w-full border border-stone-200 px-4 py-2 font-sans text-sm text-stone-700 focus:outline-none focus:border-brand"
              />
            </div>
          ))}
          {error && <p className="text-red-500 font-sans text-xs">{error}</p>}
          <button type="submit" disabled={loading} className="btn-brand w-full mt-4">
            {loading ? t("rsvp.submitting") : t("rsvp.confirmButton")}
          </button>
        </form>
      </div>
    );
  }

  /* ── STEP: count ── */
  if (step === "count") {
    return (
      <div className="max-w-md mx-auto">
        <button onClick={() => setStep("search")} className="font-sans text-xs text-brand hover:underline mb-6 block">
          {t("rsvp.back")}
        </button>
        <p className="font-sans text-xs tracking-[0.3em] uppercase text-brand mb-2">{t("rsvp.step2Title")}</p>
        <h2 className="font-serif text-2xl text-stone-700 mb-6">{selected!.name}</h2>
        <form onSubmit={handleCountNext} className="space-y-4">
          <div>
            <label className="font-sans text-xs tracking-widest uppercase text-stone-400 block mb-1">
              {t("rsvp.people")} *
            </label>
            <select
              value={confirmedCount}
              onChange={(e) => setConfirmedCount(Number(e.target.value))}
              className="w-full border border-stone-200 px-4 py-2 font-sans text-sm text-stone-700 focus:outline-none focus:border-brand bg-white"
            >
              {Array.from({ length: selected!.companions_count }, (_, i) => i + 1).map((n) => (
                <option key={n} value={n}>{n} {t("rsvp.people")}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="font-sans text-xs tracking-widest uppercase text-stone-400 block mb-1">
              {t("rsvp.phoneLabel")}
            </label>
            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full border border-stone-200 px-4 py-2 font-sans text-sm text-stone-700 focus:outline-none focus:border-brand"
              placeholder="+55 19 99999-9999"
            />
          </div>
          <button type="submit" className="btn-brand w-full">
            {t("rsvp.next")}
          </button>
        </form>
      </div>
    );
  }

  /* ── STEP: search (default) ── */
  return (
    <div className="max-w-md mx-auto">
      <div>
        <label className="font-sans text-xs tracking-widest uppercase text-stone-400 block mb-2">
          {t("rsvp.searchPlaceholder")}
        </label>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full border border-stone-200 px-4 py-3 font-sans text-sm text-stone-700 focus:outline-none focus:border-brand"
          placeholder={t("rsvp.searchPlaceholder")}
          autoFocus
        />
        {query.length > 0 && query.length < 2 && (
          <p className="font-sans text-xs text-stone-400 mt-2">{t("rsvp.searchMinChars")}</p>
        )}
      </div>

      {query.length >= 2 && (
        <div className="mt-4 space-y-2">
          {searching && (
            <p className="font-sans text-xs text-stone-400 text-center py-4">...</p>
          )}
          {!searching && results.length === 0 && (
            <p className="font-sans text-sm text-stone-400 text-center py-4">{t("rsvp.notFound")}</p>
          )}
          {!searching && results.map((guest) => (
            <button
              key={guest.id}
              onClick={() => handleSelect(guest)}
              disabled={guest.already_confirmed}
              className={`w-full text-left border px-4 py-3 transition-colors ${
                guest.already_confirmed
                  ? "border-stone-100 bg-stone-50 cursor-default"
                  : "border-stone-200 hover:border-brand hover:bg-stone-50 cursor-pointer"
              }`}
            >
              <span className="font-serif text-stone-700 block">{guest.name}</span>
              <span className="font-sans text-xs text-stone-400">
                {guest.companions_count} {t("rsvp.people")}
                {guest.already_confirmed && (
                  <span className="ml-2 text-brand font-medium">{t("rsvp.alreadyConfirmed")}</span>
                )}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
