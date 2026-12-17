import { useEffect, useMemo, useState, type ReactNode } from "react";
import { LangContext, initialLang, saveLang } from "./context";
import { DICTS, type Lang } from "./translations";

const LangProvider = ({ children }: { children: ReactNode }) => {
  const [lang, setLangState] = useState<Lang>(initialLang);
  const t = DICTS[lang];

  useEffect(() => {
    document.documentElement.lang = t.meta.htmlLang;
    document.title = t.meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", t.meta.description);
  }, [t]);

  const value = useMemo(
    () => ({
      lang,
      t,
      setLang: (l: Lang) => {
        saveLang(l);
        setLangState(l);
      },
    }),
    [lang, t]
  );

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
};

export default LangProvider;
