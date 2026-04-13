"use client";
import { use, useState } from "react";
import Link from "next/link";
import {
  Play, Pause, Heart, Share2, Bell, Clock, ArrowLeft,
  Headphones, ChevronDown, Radio, BarChart2, Calendar,
} from "lucide-react";
import { PODCASTS } from "@/lib/data";
import { useLocale } from "@/components/locale-provider";
import { t } from "@/lib/i18n";

function formatNumber(n: number) {
  if (n >= 1000000) return (n / 1000000).toFixed(1) + "M";
  if (n >= 1000) return (n / 1000).toFixed(0) + "K";
  return n.toString();
}

function totalPlays(podcast: (typeof PODCASTS)[0]) {
  return podcast.episodes.reduce((s, e) => s + e.plays, 0);
}

export default function ChannelPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const podcast = PODCASTS.find((p) => p.id === id);
  const { locale } = useLocale();
  const tr = t(locale);

  const [playingId, setPlayingId] = useState<string | null>(null);
  const [liked, setLiked] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const [activeTab, setActiveTab] = useState<"episodes" | "about">("episodes");

  if (!podcast) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-20 text-center">
        <p className="font-display text-2xl text-ink/40">Channel not found</p>
        <Link href="/browse" className="text-coral text-sm mt-4 inline-block">← {tr.channel.back}</Link>
      </div>
    );
  }

  const displayedEpisodes = showAll ? podcast.episodes : podcast.episodes.slice(0, 4);
  const showAllLabel = tr.channel.showAll.replace("{count}", String(podcast.totalEpisodes));
  const plays = totalPlays(podcast);

  // Related channels (same category first, then others)
  const related = PODCASTS
    .filter((p) => p.id !== podcast.id)
    .sort((a, b) => (b.category === podcast.category ? 1 : 0) - (a.category === podcast.category ? 1 : 0))
    .slice(0, 3);

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      {/* Back */}
      <Link
        href="/browse"
        className="inline-flex items-center gap-2 text-sm text-ink/40 hover:text-ink mb-8 transition-colors"
      >
        <ArrowLeft size={15} />
        {tr.channel.back}
      </Link>

      {/* Channel Hero — wide banner */}
      <div
        className="relative rounded-3xl overflow-hidden mb-8"
        style={{ background: podcast.color }}
      >
        {/* Background decoration */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "radial-gradient(circle at 85% 10%, white 0%, transparent 50%), radial-gradient(circle at 5% 90%, white 0%, transparent 40%)",
          }}
        />
        {/* Decorative circles */}
        <div
          className="absolute -right-16 -top-16 w-64 h-64 rounded-full opacity-10"
          style={{ background: "white" }}
        />
        <div
          className="absolute -left-8 -bottom-8 w-48 h-48 rounded-full opacity-5"
          style={{ background: "white" }}
        />

        <div className="relative p-10 md:p-14">
          <div className="flex flex-col md:flex-row md:items-end gap-8">
            {/* Avatar */}
            <div
              className="w-28 h-28 rounded-2xl flex items-center justify-center text-4xl font-display font-black flex-shrink-0 shadow-2xl"
              style={{ background: "rgba(255,255,255,0.15)", color: podcast.accent }}
            >
              {podcast.title.charAt(0)}
            </div>

            {/* Info */}
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-3">
                <span
                  className="text-xs font-medium px-3 py-1 rounded-full"
                  style={{ background: "rgba(255,255,255,0.2)", color: podcast.accent }}
                >
                  {tr.categories[podcast.category as keyof typeof tr.categories] ?? podcast.category}
                </span>
                <span className="flex items-center gap-1.5 text-xs opacity-60" style={{ color: podcast.accent }}>
                  <Radio size={11} />
                  {tr.channel.hostedBy} {podcast.host}
                </span>
              </div>
              <h1
                className="font-display font-black text-4xl md:text-5xl lg:text-6xl leading-none mb-3"
                style={{ color: podcast.accent }}
              >
                {podcast.title}
              </h1>
              <p className="opacity-60 max-w-xl text-sm leading-relaxed" style={{ color: podcast.accent }}>
                {podcast.description}
              </p>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-3 md:flex-col md:items-end">
              <button
                onClick={() => setSubscribed(!subscribed)}
                className="flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold transition-all"
                style={{
                  background: subscribed ? "rgba(255,255,255,0.15)" : podcast.accent,
                  color: subscribed ? podcast.accent : podcast.color,
                  border: subscribed ? `1px solid ${podcast.accent}40` : "none",
                }}
              >
                <Bell size={15} />
                {subscribed ? tr.channel.following : tr.channel.follow}
              </button>
              <div className="flex gap-2">
                <button
                  onClick={() => setLiked(!liked)}
                  className="w-11 h-11 rounded-full flex items-center justify-center transition-all hover:scale-105"
                  style={{ background: "rgba(255,255,255,0.15)", color: podcast.accent }}
                >
                  <Heart size={17} fill={liked ? "currentColor" : "none"} />
                </button>
                <button
                  className="w-11 h-11 rounded-full flex items-center justify-center hover:scale-105 transition-all"
                  style={{ background: "rgba(255,255,255,0.15)", color: podcast.accent }}
                >
                  <Share2 size={17} />
                </button>
              </div>
            </div>
          </div>

          {/* Stats strip */}
          <div className="mt-8 flex items-center gap-8 flex-wrap">
            {[
              { icon: Headphones, val: formatNumber(podcast.subscribers), label: tr.channel.followers },
              { icon: BarChart2, val: formatNumber(plays), label: tr.channel.totalPlays },
              { icon: Radio, val: String(podcast.totalEpisodes), label: tr.channel.totalEpisodes },
              { icon: Calendar, val: "2022", label: tr.channel.since },
            ].map(({ icon: Icon, val, label }) => (
              <div key={label} className="flex items-center gap-2">
                <Icon size={14} style={{ color: podcast.accent }} className="opacity-50" />
                <span className="font-display font-bold" style={{ color: podcast.accent }}>{val}</span>
                <span className="text-xs opacity-40" style={{ color: podcast.accent }}>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tab bar */}
      <div className="flex items-center gap-1 mb-8 border-b border-cream">
        {(["episodes", "about"] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-5 py-3 text-sm font-medium transition-all border-b-2 -mb-px ${
              activeTab === tab
                ? "border-ink text-ink"
                : "border-transparent text-ink/40 hover:text-ink"
            }`}
          >
            {tab === "episodes" ? tr.channel.allEpisodes : tr.channel.about}
          </button>
        ))}
      </div>

      {/* Episodes Tab */}
      {activeTab === "episodes" && (
        <div className="space-y-3">
          {displayedEpisodes.map((ep, idx) => (
            <div
              key={ep.id}
              className={`group rounded-2xl border transition-all ${
                playingId === ep.id
                  ? "border-coral/30 bg-coral/5"
                  : "border-cream bg-white hover:border-ink/10 hover:shadow-md"
              }`}
            >
              <div className="p-5 flex items-center gap-5">
                {/* Episode number */}
                <span className="hidden md:block text-xs font-mono text-ink/20 w-6 text-right flex-shrink-0">
                  {String(idx + 1).padStart(2, "0")}
                </span>

                {/* Play button */}
                <button
                  onClick={() => setPlayingId(playingId === ep.id ? null : ep.id)}
                  className="w-12 h-12 rounded-full flex-shrink-0 flex items-center justify-center transition-all"
                  style={{
                    background: playingId === ep.id ? podcast.color : "#F0EBE1",
                    color: playingId === ep.id ? podcast.accent : "#0D0D0D",
                  }}
                >
                  {playingId === ep.id ? <Pause size={18} /> : <Play size={18} className="ml-0.5" />}
                </button>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-sm mb-1">{ep.title}</p>
                  <p className="text-sm text-ink/50 line-clamp-1">{ep.description}</p>
                  <div className="flex items-center gap-4 mt-2">
                    <span className="flex items-center gap-1.5 text-xs text-ink/40 font-mono">
                      <Clock size={11} />{ep.duration}
                    </span>
                    <span className="flex items-center gap-1.5 text-xs text-ink/40 font-mono">
                      <Headphones size={11} />{formatNumber(ep.plays)}
                    </span>
                    <span className="text-xs text-ink/30">{ep.publishedAt}</span>
                  </div>
                </div>

                {/* Playing animation */}
                {playingId === ep.id && (
                  <div className="flex items-end gap-0.5 h-5 mr-1">
                    {[0, 1, 2, 3].map((j) => (
                      <div
                        key={j}
                        className="w-1 rounded-full animate-pulse"
                        style={{
                          background: podcast.color,
                          height: `${40 + j * 15}%`,
                          animationDelay: `${j * 0.15}s`,
                        }}
                      />
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}

          {podcast.episodes.length > 4 && (
            <button
              onClick={() => setShowAll(!showAll)}
              className="mt-4 w-full py-4 rounded-2xl border border-dashed border-ink/20 text-sm text-ink/50 hover:border-ink/40 hover:text-ink flex items-center justify-center gap-2 transition-all"
            >
              {showAll ? tr.channel.showLess : showAllLabel}
              <ChevronDown size={14} className={showAll ? "rotate-180" : ""} />
            </button>
          )}
        </div>
      )}

      {/* About Tab */}
      {activeTab === "about" && (
        <div className="max-w-2xl space-y-8">
          <div>
            <h3 className="font-display font-bold text-xl mb-3">{tr.channel.about}</h3>
            <p className="text-ink/70 leading-relaxed">{podcast.description}</p>
            <p className="text-ink/50 leading-relaxed mt-4">
              {podcast.title} is one of the most thoughtful and well-produced shows in the {podcast.category.toLowerCase()} space. Each episode features in-depth conversations, meticulous research, and a genuine passion for the subject matter.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {[
              { label: tr.channel.hostedBy, val: podcast.host },
              { label: tr.channel.category, val: tr.categories[podcast.category as keyof typeof tr.categories] ?? podcast.category },
              { label: tr.channel.totalEpisodes, val: String(podcast.totalEpisodes) },
              { label: tr.channel.since, val: "2022" },
            ].map(({ label, val }) => (
              <div key={label} className="bg-cream rounded-2xl p-5">
                <p className="text-xs text-ink/40 uppercase tracking-wider mb-1">{label}</p>
                <p className="font-semibold">{val}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Related channels */}
      <section className="mt-16">
        <h2 className="font-display font-bold text-2xl mb-6">
          {locale === "ja" ? "関連チャンネル" : "Related Channels"}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {related.map((p) => (
            <Link
              key={p.id}
              href={`/channel/${p.id}`}
              className="group flex items-center gap-4 bg-white border border-cream rounded-2xl p-5 hover:shadow-md hover:-translate-y-0.5 transition-all"
            >
              <div
                className="w-14 h-14 rounded-xl flex-shrink-0 flex items-center justify-center text-xl font-display font-black"
                style={{ background: p.color, color: p.accent }}
              >
                {p.title.charAt(0)}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-sm truncate group-hover:text-coral transition-colors">{p.title}</p>
                <p className="text-xs text-ink/40 mt-0.5">{p.host}</p>
                <p className="text-xs text-ink/30 mt-1 font-mono">
                  {formatNumber(p.subscribers)} {tr.channel.followers}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
