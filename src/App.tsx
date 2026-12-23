import { useCallback, useEffect, useState } from "react";
import { ContactFooter } from "./components/ContactFooter";
import { CredentialsLedger } from "./components/CredentialsLedger";
import { ExperienceAndStack } from "./components/ExperienceAndStack";
import { HeroSpread } from "./components/HeroSpread";
import { InteractiveLightbox, type LightboxSession } from "./components/InteractiveLightbox";
import { Navbar } from "./components/Navbar";
import { ProjectShowcase } from "./components/ProjectShowcase";
import { SakugaPreloader } from "./components/SakugaPreloader";
import type { Lang } from "./data/types";
import { UI_COPY } from "./data/uiCopy";

function getInitialTheme(): "light" | "dark" {
  if (typeof document !== "undefined" && document.documentElement.classList.contains("dark")) {
    return "dark";
  }
  return "light";
}

function getInitialLang(): Lang {
  try {
    const saved = localStorage.getItem("azh-lang");
    if (saved === "en" || saved === "id") return saved;
  } catch {
    // Continue with the browser language when storage is unavailable.
  }
  return navigator.language.toLowerCase().startsWith("id") ? "id" : "en";
}

export default function App() {
  const [lang, setLang] = useState<Lang>(getInitialLang);
  const [theme, setTheme] = useState<"light" | "dark">(getInitialTheme);
  const [lightboxSession, setLightboxSession] = useState<LightboxSession | null>(null);
  const [preloaderDone, setPreloaderDone] = useState(false);

  const copy = UI_COPY[lang];
  const handlePreloaderFinish = useCallback(() => {
    setPreloaderDone(true);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem("azh-lang", lang);
    } catch {
      // Ignore restricted storage contexts.
    }
  }, [lang]);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    try {
      localStorage.setItem("azh-theme", theme);
    } catch {
      // Ignore restricted storage contexts
    }
  }, [theme]);

  return (
    <div className="min-h-dvh bg-[var(--surface-paper)] text-[var(--ink-primary)]">
      <SakugaPreloader copy={copy} onFinish={handlePreloaderFinish} />

      <Navbar
        lang={lang}
        onToggleLang={() => setLang((cur) => (cur === "en" ? "id" : "en"))}
        theme={theme}
        onToggleTheme={() => setTheme((cur) => (cur === "light" ? "dark" : "light"))}
        copy={copy}
      />

      <main id="main-content">
        <HeroSpread lang={lang} copy={copy} ready={preloaderDone} />
        <ProjectShowcase
          lang={lang}
          copy={copy}
          onOpenLightbox={(session) => setLightboxSession(session)}
        />
        <ExperienceAndStack lang={lang} copy={copy} />
        <CredentialsLedger
          lang={lang}
          copy={copy}
          onOpenLightbox={(session) => setLightboxSession(session)}
        />
        <ContactFooter lang={lang} copy={copy} />
      </main>

      <InteractiveLightbox
        session={lightboxSession}
        lang={lang}
        copy={copy}
        onClose={() => setLightboxSession(null)}
      />
    </div>
  );
}
