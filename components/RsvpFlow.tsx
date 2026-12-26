"use client";

import { useState, useEffect } from "react";
import Monogram from "./Monogram";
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
        <p className="font-sans text-xl font-light text-ink-soft">{t("rsvp.closed")}</p>
      </div>
    );
  }

  /* ── STEP: success ── */
  if (step === "success") {
    const message = t("rsvp.successMessage").replace("{name}", selected!.name);
    return (
      <div className="text-center max-w-md mx-auto">
        <Monogram className="mb-6 text-6xl text-brand" />
        <h2 className="font-serif text-4xl text-ink mb-4">{t("rsvp.successTitle")}</h2>
        <p className="font-sans text-ink-soft text-sm leading-relaxed mb-6">{message}</p>
        <div className="text-sm text-ink-soft space-y-1 text-left bg-limestone p-4 border border-line">
          <p><strong className="text-ink">{t("rsvp.phoneLabel").replace(" *", "")}:</strong> {phone}</p>
          {confirmedNames.map((name, i) => (
            <p key={i}><strong className="text-ink">{t("rsvp.guestLabel")} {i + 1}:</strong> {name}</p>
          ))}
        </div>
      </div>
    );
  }

  /* ── STEP: names ── */
  if (step === "names") {
    return (
      <div className="max-w-md mx-auto">
        <button onClick={() => setStep("count")} className="link py-2 text-sm mb-6 block">
          {t("rsvp.back")}
        </button>
        <p className="mb-1 text-base text-ink-soft">{t("rsvp.step3Title")}</p>
        <h2 className="font-serif text-3xl text-ink mb-6">{selected!.name}</h2>
        <form onSubmit={handleConfirm} className="space-y-3">
          {confirmedNames.map((name, i) => (
            <div key={i}>
              <label className="label">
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
                className="field"
              />
            </div>
          ))}
          {error && <p className="text-base text-red-700">{error}</p>}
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
        <button onClick={() => setStep("search")} className="link py-2 text-sm mb-6 block">
          {t("rsvp.back")}
        </button>
        <p className="mb-1 text-base text-ink-soft">{t("rsvp.step2Title")}</p>
        <h2 className="font-serif text-3xl text-ink mb-6">{selected!.name}</h2>
        <form onSubmit={handleCountNext} className="space-y-4">
          <div>
            <label className="label">
              {t("rsvp.people")} *
            </label>
            <select
              value={confirmedCount}
              onChange={(e) => setConfirmedCount(Number(e.target.value))}
              className="field"
            >
              {Array.from({ length: selected!.companions_count }, (_, i) => i + 1).map((n) => (
                <option key={n} value={n}>{n} {t("rsvp.people")}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="label">
              {t("rsvp.phoneLabel")}
            </label>
            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="field"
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
        <label htmlFor="rsvp-search" className="label">
          {t("rsvp.searchLabel")}
        </label>
        <input
          id="rsvp-search"
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="field"
          autoFocus
        />
        {query.length > 0 && query.length < 2 && (
          <p className="text-sm text-ink-soft mt-2">{t("rsvp.searchMinChars")}</p>
        )}
      </div>

      {query.length >= 2 && (
        <div className="mt-4 space-y-2">
          {searching && (
            <p className="text-sm text-ink-soft text-center py-4">...</p>
          )}
          {!searching && results.length === 0 && (
            <p className="font-sans text-sm text-ink-soft text-center py-4">{t("rsvp.notFound")}</p>
          )}
          {!searching && results.map((guest) => (
            <button
              key={guest.id}
              onClick={() => handleSelect(guest)}
              disabled={guest.already_confirmed}
              className={`w-full text-left border px-4 py-3 transition-colors ${
                guest.already_confirmed
                  ? "border-line bg-limestone cursor-default"
                  : "border-line hover:border-brick hover:bg-limestone cursor-pointer"
              }`}
            >
              <span className="block font-serif text-xl font-medium text-ink">{guest.name}</span>
              <span className="text-sm text-ink-soft">
                {guest.companions_count} {t("rsvp.people")}
                {guest.already_confirmed && (
                  <span className="ml-2 text-brick font-medium">{t("rsvp.alreadyConfirmed")}</span>
                )}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
