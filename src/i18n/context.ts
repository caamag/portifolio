import { createContext, useContext } from "react";
import { DICTS, type Dict, type Lang } from "./translations";

type LangState = { lang: Lang; setLang: (l: Lang) => void; t: Dict };

export const LangContext = createContext<LangState>({ lang: "pt", setLang: () => {}, t: DICTS.pt });

export const useLang = () => useContext(LangContext);

const STORAGE_KEY = "lang";

/** Saved choice first; otherwise Portuguese for pt-* browsers, English for everyone else. */
export const initialLang = (): Lang => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "pt" || saved === "en") return saved;
  } catch {
    /* storage unavailable */
  }
  const nav = (navigator.languages?.[0] ?? navigator.language ?? "pt").toLowerCase();
  return nav.startsWith("pt") ? "pt" : "en";
};

export const saveLang = (l: Lang) => {
  try {
    localStorage.setItem(STORAGE_KEY, l);
  } catch {
    /* storage unavailable */
  }
};
