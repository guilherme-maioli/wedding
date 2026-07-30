import { ptBR } from "./pt-BR";
import { es } from "./es";
import type { Gift } from "@/lib/types";

export type Locale = "pt-BR" | "es";
export const LOCALES: Locale[] = ["pt-BR", "es"];

const translations: Record<Locale, typeof ptBR> = { "pt-BR": ptBR, es };

export function getT(locale: Locale) {
  const dict = translations[locale] as Record<string, unknown>;
  return function t(key: string): string {
    const result = key.split(".").reduce<unknown>((acc, k) => {
      if (acc && typeof acc === "object") return (acc as Record<string, unknown>)[k];
      return undefined;
    }, dict);
    return typeof result === "string" ? result : key;
  };
}

export function localizedGift<T extends Gift>(gift: T, locale: Locale): T {
  if (locale !== "es") return gift;
  return {
    ...gift,
    name: gift.name_es ?? gift.name,
    description: gift.description_es ?? gift.description,
    category: gift.category_es ?? gift.category,
  };
}
