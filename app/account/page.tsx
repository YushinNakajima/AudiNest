"use client";
import { useState } from "react";
import Link from "next/link";
import {
  User, Headphones, BookmarkCheck, Flame, Bell, Zap, Moon,
  ChevronRight, Check, Play, Clock, ArrowRight, Pencil, X,
  Globe,
} from "lucide-react";
import { PODCASTS } from "@/lib/data";
import { useLocale } from "@/components/locale-provider";
import { t, Locale } from "@/lib/i18n";

type Tab = "overview" | "following" | "history" | "settings";

const FOLLOWED_IDS = ["1", "2", "4"];
const HISTORY = [
  { podId: "2", epTitle: "Neural Interfaces Are Here", duration: "44:10", progress: 78, date: "Today" },
  { podId: "3", epTitle: "The 2026 Housing Market Explained", duration: "38:55", progress: 100, date: "Yesterday" },
  { podId: "1", epTitle: "The Ethics of Artificial Companions", duration: "1:02:17", progress: 42, date: "Apr 8" },
  { podId: "4", epTitle: "Why You Wake at 3am", duration: "41:33", progress: 100, date: "Apr 7" },
  { podId: "5", epTitle: "Watching 'Dune: Messiah' (2026)", duration: "1:22:04", progress: 60, date: "Apr 6" },
];

function formatNumber(n: number) {
  if (n >= 1000) return (n / 1000).toFixed(0) + "K";
  return n.toString();
}

export default function AccountPage() {
  const { locale, setLocale } = useLocale();
  const tr = t(locale);

  const [activeTab, setActiveTab] = useState<Tab>("overview");
  const [editing, setEditing] = useState(false);
  const [notifications, setNotifications] = useState(true);
  const [autoplay, setAutoplay] = useState(true);
  const [profile, setProfile] = useState({
    name: "Yoshi Ono",
    email: "yoshi@example.com",
    bio: "Podcast enthusiast. Love tech, culture, and long walks with good audio.",
  });
  const [editBuf, setEditBuf] = useState(profile);

  const followedShows = PODCASTS.filter((p) => FOLLOWED_IDS.includes(p.id));
  const recentShows = HISTORY.slice(0, 3).map((h) => ({
    ...h,
    podcast: PODCASTS.find((p) => p.id === h.podId)!,
  }));

  const tabs: { key: Tab; label: string }[] = [
    { key: "overview", label: tr.account.tabs.overview },
    { key: "following", label: tr.account.tabs.following },
    { key: "history", label: tr.account.tabs.history },
    { key: "settings", label: tr.account.tabs.settings },
  ];

  const Toggle = ({ value, onChange }: { value: boolean; onChange: () => void }) => (
    <button
      onClick={onChange}
      className={`w-11 h-6 rounded-full transition-colors relative ${value ? "bg-ink" : "bg-ink/20"}`}
    >
      <div
        className={`w-4 h-4 bg-paper rounded-full absolute top-1 transition-transform shadow ${value ? "translate-x-6" : "translate-x-1"}`}
      />
    </button>
  );

  return (
    <div className="max-w-5xl mx-auto px-6 py-10">
      {/* Profile header */}
      <div className="flex flex-col md:flex-row md:items-start gap-6 mb-10">
        {/* Avatar */}
        <div className="relative w-fit">
          <div className="w-24 h-24 rounded-2xl bg-coral flex items-center justify-center shadow-lg">
            <span className="text-paper font-display font-black text-3xl">
              {profile.name.charAt(0)}
            </span>
          </div>
          <button
            onClick={() => setEditing(true)}
            className="absolute -bottom-2 -right-2 w-8 h-8 bg-ink text-paper rounded-full flex items-center justify-center hover:bg-coral transition-colors shadow"
          >
            <Pencil size={13} />
          </button>
        </div>

        {/* Info */}
        <div className="flex-1">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h1 className="font-display font-bold text-3xl">{profile.name}</h1>
              <p className="text-ink/40 text-sm mt-0.5">{profile.email}</p>
              {profile.bio && (
                <p className="text-sm text-ink/60 mt-2 max-w-md">{profile.bio}</p>
              )}
            </div>
            <button
              onClick={() => { setEditing(true); setEditBuf(profile); }}
              className="hidden md:flex items-center gap-2 px-4 py-2 rounded-full border border-ink/15 text-sm font-medium hover:bg-cream transition-all"
            >
              <Pencil size={13} />
              {tr.account.editProfile}
            </button>
          </div>
        </div>
      </div>

      {/* Edit modal */}
      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/40 backdrop-blur-sm">
          <div className="bg-paper rounded-3xl shadow-2xl w-full max-w-md p-8 animate-fade-up">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-display font-bold text-xl">{tr.account.editProfile}</h2>
              <button onClick={() => setEditing(false)} className="w-8 h-8 rounded-full bg-cream flex items-center justify-center hover:bg-ink/10 transition-colors">
                <X size={15} />
              </button>
            </div>
            <div className="space-y-4">
              {[
                { key: "name", label: tr.account.profile.name, placeholder: "Your name" },
                { key: "email", label: tr.account.profile.email, placeholder: "you@example.com" },
              ].map(({ key, label, placeholder }) => (
                <div key={key}>
                  <label className="block text-sm font-medium mb-1.5">{label}</label>
                  <input
                    type="text"
                    value={editBuf[key as keyof typeof editBuf]}
                    onChange={(e) => setEditBuf({ ...editBuf, [key]: e.target.value })}
                    placeholder={placeholder}
                    className="w-full bg-cream rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 ring-coral/30"
                  />
                </div>
              ))}
              <div>
                <label className="block text-sm font-medium mb-1.5">{tr.account.profile.bio}</label>
                <textarea
                  value={editBuf.bio}
                  onChange={(e) => setEditBuf({ ...editBuf, bio: e.target.value })}
                  placeholder={tr.account.profile.bioPlaceholder}
                  rows={3}
                  className="w-full bg-cream rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 ring-coral/30 resize-none"
                />
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setEditing(false)}
                className="flex-1 py-3 rounded-xl bg-cream text-sm font-medium hover:bg-ink/10 transition-colors"
              >
                {tr.account.cancel}
              </button>
              <button
                onClick={() => { setProfile(editBuf); setEditing(false); }}
                className="flex-1 py-3 rounded-xl bg-ink text-paper text-sm font-semibold hover:bg-coral transition-colors"
              >
                {tr.account.saveProfile}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Stats bar */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
        {[
          { icon: Headphones, val: String(followedShows.length), label: tr.account.stats.following, color: "bg-sky/10 text-sky" },
          { icon: Clock, val: "124", label: tr.account.stats.hoursListened, color: "bg-coral/10 text-coral" },
          { icon: BookmarkCheck, val: "38", label: tr.account.stats.episodesSaved, color: "bg-sage/10 text-sage" },
          { icon: Flame, val: "12", label: tr.account.stats.streak, color: "bg-gold/10 text-gold" },
        ].map(({ icon: Icon, val, label, color }) => (
          <div key={label} className="bg-white border border-cream rounded-2xl p-5 flex items-center gap-3">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${color}`}>
              <Icon size={18} />
            </div>
            <div>
              <div className="font-display font-bold text-xl">{val}</div>
              <div className="text-xs text-ink/40">{label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-1 border-b border-cream mb-8">
        {tabs.map(({ key, label }) => (
          <button
            key={key}
            onClick={() => setActiveTab(key)}
            className={`px-5 py-3 text-sm font-medium transition-all border-b-2 -mb-px ${
              activeTab === key
                ? "border-ink text-ink"
                : "border-transparent text-ink/40 hover:text-ink"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Overview */}
      {activeTab === "overview" && (
        <div className="space-y-10">
          {/* Recently played */}
          <div>
            <h2 className="font-display font-bold text-xl mb-4">{tr.account.recentlyPlayed}</h2>
            <div className="space-y-3">
              {recentShows.map((item, i) => (
                <Link
                  key={i}
                  href={`/channel/${item.podId}`}
                  className="group flex items-center gap-4 bg-white border border-cream rounded-2xl p-4 hover:shadow-md transition-all"
                >
                  <div
                    className="w-12 h-12 rounded-xl flex-shrink-0 flex items-center justify-center font-display font-black text-lg"
                    style={{ background: item.podcast.color, color: item.podcast.accent }}
                  >
                    {item.podcast.title.charAt(0)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-sm truncate group-hover:text-coral transition-colors">
                      {item.epTitle}
                    </p>
                    <p className="text-xs text-ink/40 mt-0.5">{item.podcast.title} · {item.date}</p>
                    {/* Progress bar */}
                    <div className="mt-2 h-1 bg-cream rounded-full overflow-hidden w-40">
                      <div
                        className="h-full rounded-full transition-all"
                        style={{ width: `${item.progress}%`, background: item.podcast.color }}
                      />
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    {item.progress === 100
                      ? <Check size={15} className="text-sage" />
                      : <span className="text-xs text-ink/30 font-mono">{item.progress}%</span>
                    }
                    <div
                      className="w-9 h-9 rounded-full flex items-center justify-center"
                      style={{ background: item.podcast.color }}
                    >
                      <Play size={13} style={{ color: item.podcast.accent }} className="ml-0.5" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Following preview */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display font-bold text-xl">{tr.account.following}</h2>
              <button
                onClick={() => setActiveTab("following")}
                className="text-sm text-coral flex items-center gap-1 hover:gap-2 transition-all"
              >
                {tr.home.viewAll} <ArrowRight size={13} />
              </button>
            </div>
            <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-none">
              {followedShows.map((p) => (
                <Link
                  key={p.id}
                  href={`/channel/${p.id}`}
                  className="flex-shrink-0 rounded-2xl overflow-hidden hover:-translate-y-0.5 transition-all w-36"
                  style={{ background: p.color }}
                >
                  <div className="p-4 h-28 flex flex-col justify-between">
                    <span className="text-xs opacity-50" style={{ color: p.accent }}>{p.category}</span>
                    <div>
                      <p className="font-display font-bold text-sm leading-tight" style={{ color: p.accent }}>{p.title}</p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Following */}
      {activeTab === "following" && (
        <div>
          <h2 className="font-display font-bold text-xl mb-5">{tr.account.following}</h2>
          {followedShows.length === 0 ? (
            <div className="text-center py-20 text-ink/30">
              <p className="mb-3">{tr.account.noFollowing}</p>
              <Link href="/browse" className="text-coral text-sm flex items-center gap-1 justify-center">
                {tr.account.browseShows} <ArrowRight size={13} />
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {followedShows.map((p) => (
                <Link
                  key={p.id}
                  href={`/channel/${p.id}`}
                  className="group flex items-center gap-4 bg-white border border-cream rounded-2xl p-5 hover:shadow-md hover:-translate-y-0.5 transition-all"
                >
                  <div
                    className="w-16 h-16 rounded-xl flex-shrink-0 flex items-center justify-center font-display font-black text-2xl"
                    style={{ background: p.color, color: p.accent }}
                  >
                    {p.title.charAt(0)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold group-hover:text-coral transition-colors truncate">{p.title}</p>
                    <p className="text-sm text-ink/40 mt-0.5">{p.host}</p>
                    <p className="text-xs text-ink/30 mt-1.5 font-mono">
                      {formatNumber(p.subscribers)} {tr.account.stats.following.toLowerCase()} · {p.totalEpisodes} {tr.channel.totalEpisodes}
                    </p>
                  </div>
                  <ChevronRight size={16} className="text-ink/20 group-hover:text-ink/40 transition-colors" />
                </Link>
              ))}
            </div>
          )}
        </div>
      )}

      {/* History */}
      {activeTab === "history" && (
        <div>
          <h2 className="font-display font-bold text-xl mb-5">{tr.account.history}</h2>
          <div className="space-y-3">
            {HISTORY.map((item, i) => {
              const podcast = PODCASTS.find((p) => p.id === item.podId)!;
              return (
                <div
                  key={i}
                  className="flex items-center gap-4 bg-white border border-cream rounded-2xl p-4"
                >
                  <div
                    className="w-12 h-12 rounded-xl flex-shrink-0 flex items-center justify-center font-display font-black text-lg"
                    style={{ background: podcast.color, color: podcast.accent }}
                  >
                    {podcast.title.charAt(0)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-sm truncate">{item.epTitle}</p>
                    <p className="text-xs text-ink/40 mt-0.5">{podcast.title} · {item.date}</p>
                    <div className="flex items-center gap-3 mt-2">
                      <div className="flex-1 h-1 bg-cream rounded-full overflow-hidden max-w-32">
                        <div
                          className="h-full rounded-full"
                          style={{ width: `${item.progress}%`, background: podcast.color }}
                        />
                      </div>
                      <span className="text-xs text-ink/30 font-mono">{item.duration}</span>
                    </div>
                  </div>
                  {item.progress === 100 && (
                    <span className="flex items-center gap-1 text-xs text-sage font-medium px-2 py-1 rounded-full bg-sage/10">
                      <Check size={11} /> Done
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Settings */}
      {activeTab === "settings" && (
        <div className="max-w-lg space-y-6">
          <h2 className="font-display font-bold text-xl">{tr.account.settings.title}</h2>

          {/* Language */}
          <div className="bg-white border border-cream rounded-2xl p-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-sky/10 flex items-center justify-center">
                  <Globe size={16} className="text-sky" />
                </div>
                <div>
                  <p className="font-medium text-sm">{tr.account.settings.language}</p>
                </div>
              </div>
              <div className="flex items-center gap-1 bg-cream rounded-full p-1">
                {(["en", "ja"] as Locale[]).map((l) => (
                  <button
                    key={l}
                    onClick={() => setLocale(l)}
                    className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
                      locale === l ? "bg-ink text-paper" : "text-ink/50 hover:text-ink"
                    }`}
                  >
                    {l === "en" ? "English" : "日本語"}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Toggle settings */}
          {[
            {
              icon: Bell, color: "bg-gold/10 text-gold",
              label: tr.account.settings.notifications,
              desc: tr.account.settings.notificationsDesc,
              value: notifications, onChange: () => setNotifications(!notifications),
            },
            {
              icon: Zap, color: "bg-coral/10 text-coral",
              label: tr.account.settings.autoplay,
              desc: tr.account.settings.autoplayDesc,
              value: autoplay, onChange: () => setAutoplay(!autoplay),
            },
            {
              icon: Moon, color: "bg-ink/10 text-ink",
              label: tr.account.settings.darkMode,
              desc: tr.account.settings.darkModeDesc,
              value: false, onChange: () => {},
            },
          ].map(({ icon: Icon, color, label, desc, value, onChange }) => (
            <div key={label} className="bg-white border border-cream rounded-2xl p-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${color}`}>
                    <Icon size={16} />
                  </div>
                  <div>
                    <p className="font-medium text-sm">{label}</p>
                    <p className="text-xs text-ink/40 mt-0.5">{desc}</p>
                  </div>
                </div>
                <Toggle value={value} onChange={onChange} />
              </div>
            </div>
          ))}

          {/* Danger zone */}
          <div className="bg-white border border-red-100 rounded-2xl p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-sm text-red-500">{tr.account.settings.deleteAccount}</p>
                <p className="text-xs text-ink/40 mt-0.5">{tr.account.settings.deleteDesc}</p>
              </div>
              <button className="px-4 py-2 rounded-full text-xs font-medium text-red-400 border border-red-200 hover:bg-red-50 transition-colors">
                {tr.account.settings.deleteBtn}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
