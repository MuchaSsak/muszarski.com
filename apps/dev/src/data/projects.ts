import type { Lang } from "./i18n";

/**
 * The side projects on dev.muszarski.com, newest first. Add one = add an entry; the card's thumbnail is the live
 * site in a scaled-down iframe, so the site must allow framing (no `X-Frame-Options: DENY` / `frame-ancestors`).
 */
export interface SideProject {
  /** Per language (en source; es unreviewed). */
  name: Record<Lang, string>;
  /** One short line per language, in the owner's words (en source; es unreviewed). */
  description: Record<Lang, string>;
  url: string;
  /** Languages the project serves at `url` + `<lang>` (same pattern as here). Other languages get the bare url. */
  locales?: Lang[];
  /** Not live yet: the card shows "coming soon" with no link or iframe. */
  soon?: boolean;
  /** Starred and listed first. */
  recommended?: boolean;
}

/** The project's link for a language: its own locale path when it has one. */
export const projectUrl = (p: SideProject, lang: Lang) =>
  p.locales?.includes(lang) ? new URL(lang, p.url).href : p.url;

const all: SideProject[] = [
  {
    name: { en: "Philosophy Compass", pl: "Kompas filozoficzny", es: "Brújula filosófica" },
    description: {
      en: "Like the Denominations Compass, but for philosophy.",
      pl: "Jak Kompas denominacji, tylko dla filozofii.",
      es: "Como la Brújula de denominaciones, pero de filosofía.",
    },
    url: "https://philosophy.muszarski.com/",
    locales: ["en", "pl"],
    recommended: true,
  },
  {
    // Polish only. A quick 1-3 hour project for fun.
    name: { en: "Project Starogard", pl: "Project Starogard", es: "Project Starogard" },
    description: {
      en: "A quick browser crime game set in Starogard Gdański, made for fun. In Polish.",
      pl: "Szybka przeglądarkowa gra kryminalna w Starogardzie Gdańskim, zrobiona dla zabawy.",
      es: "Un juego criminal rápido para el navegador en Starogard Gdański, hecho por diversión. En polaco.",
    },
    url: "https://gta.muszarski.com/",
  },
  {
    // Polish only. A quick 1-3 hour project for fun.
    name: { en: "NOWA GRA AAA", pl: "NOWA GRA AAA", es: "NOWA GRA AAA" },
    description: {
      en: "A quick parody of an AAA game, made for fun. In Polish.",
      pl: "Szybka parodia gry AAA, zrobiona dla zabawy.",
      es: "Una parodia rápida de un juego AAA, hecha por diversión. En polaco.",
    },
    url: "https://aaa.muszarski.com/",
  },
  {
    // Polish only: every language links to the bare url.
    name: { en: "Tanie loty", pl: "Tanie loty", es: "Tanie loty" },
    description: {
      en: "Searches for last-minute flights. In Polish.",
      pl: "Wyszukuje loty last minute.",
      es: "Busca vuelos de última hora. En polaco.",
    },
    url: "https://tanie-loty-krolu-zloty.vercel.app/",
  },
  {
    name: { en: "Denominations Compass", pl: "Kompas denominacji", es: "Brújula de denominaciones" },
    description: {
      en: "A quick Christian quiz to find which denomination you fit into most.",
      pl: "Szybki chrześcijański quiz, który pokaże, do którego wyznania pasujesz najbardziej.",
      es: "Un test cristiano rápido para descubrir con qué denominación encajas más.",
    },
    url: "https://denoms.muszarski.com/",
    recommended: true,
    locales: ["en", "pl"],
  },
];

/** Recommended first (leftmost), otherwise newest first. */
export const projects = [...all].sort((a, b) => Number(!!b.recommended) - Number(!!a.recommended));
