"use client";
import { useLocale } from "@/components/locale-provider";

export function LangToggle() {
  const { locale, setLocale } = useLocale();
  return (
    <button
      onClick={() => setLocale(locale === "en" ? "ja" : "en")}
      className="flex items-center gap-1 px-3 py-1.5 rounded-full border border-ink/15 text-xs font-medium hover:bg-cream transition-all"
      title={locale === "en" ? "日本語に切替" : "Switch to English"}
    >
      <span className={locale === "en" ? "opacity-100" : "opacity-35"}>EN</span>
      <span className="text-ink/20">|</span>
      <span className={locale === "ja" ? "opacity-100" : "opacity-35"}>日本語</span>
    </button>
  );
}
