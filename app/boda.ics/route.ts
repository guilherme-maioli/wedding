// The wedding as a calendar file. Served from a URL (not a blob) so iOS Safari
// offers "Add to Calendar" instead of a download.
export const dynamic = "force-dynamic";

const TEXT = {
  es: {
    summary: "Boda de Jessica & Guilherme",
    description: "¡Nos vemos en el Espaço Seringueira! Toda la información en",
    alarm: "Mañana es la boda de Jessica & Guilherme",
  },
  "pt-BR": {
    summary: "Casamento de Jessica & Guilherme",
    description: "Nos vemos no Espaço Seringueira! Todas as informações em",
    alarm: "Amanhã é o casamento de Jessica & Guilherme",
  },
} as const;

// RFC 5545: escape \ ; , and newlines in text values.
const esc = (s: string) => s.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\n/g, "\\n");

export function GET(request: Request) {
  const url = new URL(request.url);
  const lang = url.searchParams.get("lang") === "es" ? "es" : "pt-BR";
  const t = TEXT[lang];
  const site = url.origin;
  const stamp = new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");

  const body = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Jessica & Guilherme//Casamento//PT",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    "UID:casamento-jessica-guilherme-20271002",
    `DTSTAMP:${stamp}`,
    // 2 Oct 2027, 16:00 to midnight in Piracicaba (UTC-3).
    "DTSTART:20271002T190000Z",
    "DTEND:20271003T030000Z",
    `SUMMARY:${esc(t.summary)}`,
    `LOCATION:${esc("Espaço Seringueira, Piracicaba - SP, Brasil")}`,
    "GEO:-22.7939981;-47.6470158",
    `DESCRIPTION:${esc(`${t.description} ${site}`)}`,
    `URL:${site}`,
    "BEGIN:VALARM",
    "TRIGGER:-P1D",
    "ACTION:DISPLAY",
    `DESCRIPTION:${esc(t.alarm)}`,
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  return new Response(body + "\r\n", {
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition": 'inline; filename="casamento-jessica-guilherme.ics"',
      "Cache-Control": "no-store",
    },
  });
}
