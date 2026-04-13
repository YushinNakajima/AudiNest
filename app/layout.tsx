"use client";
import "./globals.css";
import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Play, Pause, SkipBack, SkipForward, Volume2, VolumeX,
  Mic, Search, Upload, Home, User,
} from "lucide-react";
import { LocaleProvider, useLocale } from "@/components/locale-provider";
import { LangToggle } from "@/components/lang-toggle";
import { t } from "@/lib/i18n";

function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { locale } = useLocale();
  const tr = t(locale);

  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(22);
  const [volume, setVolume] = useState(80);
  const [muted, setMuted] = useState(false);
  const nowPlaying = {
    title: "Neural Interfaces Are Here",
    host: "Frontier Signal",
    color: "#4A7FB5",
    accent: "#FAF8F4",
  };

  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  useEffect(() => {
    if (playing) {
      intervalRef.current = setInterval(() => {
        setProgress((p) => (p >= 100 ? 0 : p + 0.05));
      }, 100);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
    }
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [playing]);

  const navItems = [
    { href: "/", icon: Home, label: tr.nav.home },
    { href: "/browse", icon: Search, label: tr.nav.browse },
    { href: "/upload", icon: Upload, label: tr.nav.upload },
    { href: "/account", icon: User, label: tr.nav.account },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-50 bg-paper/90 backdrop-blur-md border-b border-cream">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group">
            <h2 className="font-display font-bold text-2xl tracking-tight">AudiNest</h2>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            {navItems.map(({ href, icon: Icon, label }) => (
              <Link
                key={href}
                href={href}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all ${pathname === href
                  ? "bg-ink text-paper"
                  : "text-ink/60 hover:text-ink hover:bg-cream"
                  }`}
              >
                <Icon size={15} />
                {label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <LangToggle />
            <div className="hidden md:flex items-center gap-2 bg-cream rounded-full px-4 py-2">
              <Search size={14} className="text-ink/40" />
              <input
                type="text"
                placeholder={tr.nav.search}
                className="bg-transparent text-sm outline-none w-40 placeholder:text-ink/30"
              />
            </div>
            <Link href="/account" className="w-8 h-8 bg-coral rounded-full flex items-center justify-center hover:ring-2 ring-coral/40 transition-all">
              <span className="text-paper text-xs font-bold">YO</span>
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1 pb-32">{children}</main>

      <div className="fixed bottom-0 left-0 right-0 z-50">
        <div
          className="mx-4 mb-4 rounded-2xl shadow-2xl overflow-hidden"
          style={{ background: nowPlaying.color }}
        >
          <div className="px-6 py-4">
            <div className="mb-3">
              <input
                type="range" min={0} max={100} value={progress}
                onChange={(e) => setProgress(Number(e.target.value))}
                className="w-full"
                style={{ background: `linear-gradient(to right, ${nowPlaying.accent} ${progress}%, rgba(255,255,255,0.2) ${progress}%)` }}
              />
              <div className="flex justify-between mt-1">
                <span className="text-xs opacity-60 font-mono" style={{ color: nowPlaying.accent }}>
                  {Math.floor((progress / 100) * 44)}:{String(Math.floor(((progress / 100) * 44 * 60) % 60)).padStart(2, "0")}
                </span>
                <span className="text-xs opacity-60 font-mono" style={{ color: nowPlaying.accent }}>44:10</span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex-1 min-w-0 mr-4">
                <p className="font-display font-semibold text-sm truncate" style={{ color: nowPlaying.accent }}>
                  {nowPlaying.title}
                </p>
                <p className="text-xs opacity-60 truncate" style={{ color: nowPlaying.accent }}>
                  {nowPlaying.host}
                </p>
              </div>
              <div className="flex items-center gap-4">
                <button className="opacity-70 hover:opacity-100 transition-opacity" style={{ color: nowPlaying.accent }}>
                  <SkipBack size={18} />
                </button>
                <button
                  onClick={() => setPlaying(!playing)}
                  className="w-11 h-11 rounded-full flex items-center justify-center transition-transform hover:scale-105 active:scale-95"
                  style={{ background: nowPlaying.accent, color: nowPlaying.color }}
                >
                  {playing ? <Pause size={20} /> : <Play size={20} className="ml-0.5" />}
                </button>
                <button className="opacity-70 hover:opacity-100 transition-opacity" style={{ color: nowPlaying.accent }}>
                  <SkipForward size={18} />
                </button>
              </div>
              <div className="hidden md:flex items-center gap-2 ml-4 flex-1 justify-end max-w-32">
                <button
                  onClick={() => setMuted(!muted)}
                  className="opacity-70 hover:opacity-100 transition-opacity"
                  style={{ color: nowPlaying.accent }}
                >
                  {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
                </button>
                <input
                  type="range" min={0} max={100} value={muted ? 0 : volume}
                  onChange={(e) => { setVolume(Number(e.target.value)); setMuted(false); }}
                  className="w-20"
                  style={{ background: `linear-gradient(to right, ${nowPlaying.accent} ${muted ? 0 : volume}%, rgba(255,255,255,0.2) ${muted ? 0 : volume}%)` }}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="md:hidden bg-paper border-t border-cream px-2 pb-safe">
          <div className="flex">
            {navItems.map(({ href, icon: Icon, label }) => (
              <Link
                key={href}
                href={href}
                className={`flex-1 flex flex-col items-center gap-1 py-3 text-xs transition-colors ${pathname === href ? "text-coral" : "text-ink/40"
                  }`}
              >
                <Icon size={20} />
                {label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="noise">
        <LocaleProvider>
          <AppShell>{children}</AppShell>
        </LocaleProvider>
      </body>
    </html>
  );
}
