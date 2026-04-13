"use client";
import { use, useState } from "react";
import Link from "next/link";
import { Play, Pause, Heart, Share2, Bell, Clock, ArrowLeft, Headphones, ChevronDown } from "lucide-react";
import { PODCASTS } from "@/lib/data";
import { useLocale } from "@/components/locale-provider";
import { t } from "@/lib/i18n";

function formatNumber(n: number) {
  if (n >= 1000000) return (n / 1000000).toFixed(1) + "M";
  if (n >= 1000) return (n / 1000).toFixed(0) + "K";
  return n.toString();
}

export default function PodcastPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const podcast = PODCASTS.find((p) => p.id === id);
  const { locale } = useLocale();
  const tr = t(locale);

  const [playingId, setPlayingId] = useState<string | null>(null);
  const [liked, setLiked] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  const [showAll, setShowAll] = useState(false);

  if (!podcast) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-20 text-center">
        <p className="font-display text-2xl text-ink/40">Podcast not found</p>
        <Link href="/browse" className="text-coral text-sm mt-4 inline-block">← {tr.podcast.back}</Link>
      </div>
    );
  }

  const displayedEpisodes = showAll ? podcast.episodes : podcast.episodes.slice(0, 3);
  const showAllLabel = tr.podcast.showAll.replace("{count}", String(podcast.totalEpisodes));

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <Link href="/browse" className="inline-flex items-center gap-2 text-sm text-ink/40 hover:text-ink mb-8 transition-colors">
        <ArrowLeft size={15} />
        {tr.podcast.back}
      </Link>

      <div className="relative rounded-3xl overflow-hidden mb-10" style={{ background: podcast.color }}>
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: "radial-gradient(circle at 80% 20%, white 0%, transparent 55%), radial-gradient(circle at 10% 80%, white 0%, transparent 40%)" }}
        />
        <div className="relative p-10 md:p-14 grid md:grid-cols-3 gap-8 items-end">
          <div className="md:col-span-2">
            <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-white/20 mb-5" style={{ color: podcast.accent }}>
              {tr.categories[podcast.category as keyof typeof tr.categories] ?? podcast.category}
            </span>
            <h1 className="font-display font-black text-5xl md:text-6xl leading-none mb-4" style={{ color: podcast.accent }}>
              {podcast.title}
            </h1>
            <p className="text-lg font-medium opacity-70 mb-2" style={{ color: podcast.accent }}>
              {tr.podcast.hostedBy} {podcast.host}
            </p>
            <p className="opacity-60 max-w-lg leading-relaxed" style={{ color: podcast.accent }}>
              {podcast.description}
            </p>
          </div>
          <div className="flex flex-row md:flex-col items-start md:items-end gap-4">
            <div className="text-right">
              <div className="font-display font-bold text-3xl" style={{ color: podcast.accent }}>{formatNumber(podcast.subscribers)}</div>
              <div className="text-sm opacity-50" style={{ color: podcast.accent }}>{tr.podcast.followers}</div>
            </div>
            <div className="text-right">
              <div className="font-display font-bold text-3xl" style={{ color: podcast.accent }}>{podcast.totalEpisodes}</div>
              <div className="text-sm opacity-50" style={{ color: podcast.accent }}>{tr.podcast.episodes}</div>
            </div>
            <div className="md:mt-4 flex gap-3">
              <button
                onClick={() => setSubscribed(!subscribed)}
                className="flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all"
                style={{
                  background: subscribed ? "rgba(255,255,255,0.15)" : podcast.accent,
                  color: subscribed ? podcast.accent : podcast.color,
                }}
              >
                <Bell size={14} />
                {subscribed ? tr.podcast.following : tr.podcast.follow}
              </button>
              <button
                onClick={() => setLiked(!liked)}
                className="w-10 h-10 rounded-full flex items-center justify-center transition-colors"
                style={{ background: "rgba(255,255,255,0.15)", color: podcast.accent }}
              >
                <Heart size={16} fill={liked ? "currentColor" : "none"} />
              </button>
              <button
                className="w-10 h-10 rounded-full flex items-center justify-center"
                style={{ background: "rgba(255,255,255,0.15)", color: podcast.accent }}
              >
                <Share2 size={16} />
              </button>
              <Link
                href={`/channel/${podcast.id}`}
                className="flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold transition-all"
                style={{ background: 'rgba(255,255,255,0.15)', color: podcast.accent }}
              >
                {tr.podcast.visitChannel}
              </Link>
            </div>
          </div>
        </div>
      </div>

      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-display font-bold text-2xl">{tr.podcast.episodesTitle}</h2>
          <span className="text-sm text-ink/40 font-mono">{podcast.totalEpisodes} {tr.podcast.total}</span>
        </div>
        <div className="space-y-3">
          {displayedEpisodes.map((ep) => (
            <div
              key={ep.id}
              className={`group rounded-2xl border transition-all ${
                playingId === ep.id ? "border-coral/30 bg-coral/5" : "border-cream bg-white hover:border-ink/10 hover:shadow-md"
              }`}
            >
              <div className="p-5 flex items-center gap-5">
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
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-sm mb-1">{ep.title}</p>
                  <p className="text-sm text-ink/50 line-clamp-1">{ep.description}</p>
                  <div className="flex items-center gap-4 mt-2.5">
                    <span className="flex items-center gap-1.5 text-xs text-ink/40 font-mono"><Clock size={11} />{ep.duration}</span>
                    <span className="flex items-center gap-1.5 text-xs text-ink/40 font-mono"><Headphones size={11} />{formatNumber(ep.plays)}</span>
                    <span className="text-xs text-ink/30">{ep.publishedAt}</span>
                  </div>
                </div>
                {playingId === ep.id && (
                  <div className="flex items-end gap-0.5 h-5">
                    {[0, 1, 2, 3].map((j) => (
                      <div key={j} className="w-1 rounded-full animate-pulse"
                        style={{ background: podcast.color, height: `${40 + j * 15}%`, animationDelay: `${j * 0.15}s` }}
                      />
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
        {podcast.episodes.length > 3 && (
          <button
            onClick={() => setShowAll(!showAll)}
            className="mt-4 w-full py-4 rounded-2xl border border-dashed border-ink/20 text-sm text-ink/50 hover:border-ink/40 hover:text-ink flex items-center justify-center gap-2 transition-all"
          >
            {showAll ? tr.podcast.showLess : showAllLabel}
            <ChevronDown size={14} className={showAll ? "rotate-180" : ""} />
          </button>
        )}
      </section>

      <section className="mt-14">
        <h2 className="font-display font-bold text-2xl mb-6">{tr.podcast.moreLikeThis}</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {PODCASTS.filter((p) => p.id !== podcast.id).slice(0, 4).map((p) => (
            <Link key={p.id} href={`/podcast/${p.id}`}
              className="group rounded-2xl overflow-hidden hover:-translate-y-0.5 transition-all"
              style={{ background: p.color }}
            >
              <div className="p-5 h-36 flex flex-col justify-between">
                <span className="text-xs font-medium opacity-60" style={{ color: p.accent }}>
                  {tr.categories[p.category as keyof typeof tr.categories] ?? p.category}
                </span>
                <div>
                  <h3 className="font-display font-bold text-base leading-tight" style={{ color: p.accent }}>{p.title}</h3>
                  <p className="text-xs opacity-50 mt-1" style={{ color: p.accent }}>{p.host}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
