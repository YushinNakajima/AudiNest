"use client";
import { useState } from "react";
import Link from "next/link";
import { Search, Play, SlidersHorizontal } from "lucide-react";
import { PODCASTS, CATEGORIES } from "@/lib/data";
import { useLocale } from "@/components/locale-provider";
import { t } from "@/lib/i18n";

function formatNumber(n: number) {
  if (n >= 1000) return (n / 1000).toFixed(0) + "K";
  return n.toString();
}

export default function BrowsePage() {
  const { locale } = useLocale();
  const tr = t(locale);

  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [sortBy, setSortBy] = useState("popular");

  const filtered = PODCASTS.filter((p) => {
    const matchCat = activeCategory === "All" || p.category === activeCategory;
    const matchSearch =
      search === "" ||
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.host.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  }).sort((a, b) => {
    if (sortBy === "popular") return b.subscribers - a.subscribers;
    if (sortBy === "episodes") return b.totalEpisodes - a.totalEpisodes;
    return a.title.localeCompare(b.title);
  });

  const subtitle = tr.browse.subtitle
    .replace("{count}", String(PODCASTS.length * 8))
    .replace("{cats}", String(CATEGORIES.length - 1));

  const resultsText = filtered.length === 1
    ? tr.browse.results.replace("{count}", String(filtered.length))
    : tr.browse.resultsPlural.replace("{count}", String(filtered.length));

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <div className="mb-10">
        <h1 className="font-display font-bold text-4xl mb-2">{tr.browse.title}</h1>
        <p className="text-ink/50">{subtitle}</p>
      </div>

      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-ink/30" />
          <input
            type="text"
            placeholder={tr.browse.searchPlaceholder}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-cream rounded-xl pl-11 pr-4 py-3 text-sm outline-none focus:ring-2 ring-coral/30 transition-all"
          />
        </div>
        <div className="flex items-center gap-2">
          <SlidersHorizontal size={15} className="text-ink/40" />
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-cream rounded-xl px-4 py-3 text-sm outline-none cursor-pointer"
          >
            <option value="popular">{tr.browse.sortPopular}</option>
            <option value="episodes">{tr.browse.sortEpisodes}</option>
            <option value="alpha">{tr.browse.sortAlpha}</option>
          </select>
        </div>
      </div>

      <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-none">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`flex-shrink-0 px-5 py-2 rounded-full text-sm font-medium transition-all ${
              activeCategory === cat
                ? "bg-ink text-paper shadow-md"
                : "bg-cream text-ink/60 hover:text-ink hover:bg-ink/10"
            }`}
          >
            {tr.categories[cat as keyof typeof tr.categories] ?? cat}
          </button>
        ))}
      </div>

      <p className="text-sm text-ink/40 mb-6 font-mono">{resultsText}</p>

      {filtered.length === 0 ? (
        <div className="text-center py-24 text-ink/30">
          <Search size={40} className="mx-auto mb-4 opacity-20" />
          <p className="font-display text-xl">{tr.browse.noResults}</p>
          <p className="text-sm mt-2">{tr.browse.noResultsSub}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {filtered.map((pod) => (
            <Link
              key={pod.id}
              href={`/podcast/${pod.id}`}
              className="group bg-white rounded-2xl overflow-hidden border border-cream hover:shadow-xl transition-all hover:-translate-y-0.5"
            >
              <div className="relative h-40" style={{ background: pod.color }}>
                <div className="absolute inset-0 opacity-10"
                  style={{ backgroundImage: "radial-gradient(circle at 85% 15%, white 0%, transparent 50%)" }}
                />
                <div className="absolute inset-0 p-5 flex flex-col justify-between">
                  <span className="text-white/70 text-xs font-medium uppercase tracking-wider">
                    {tr.categories[pod.category as keyof typeof tr.categories] ?? pod.category}
                  </span>
                  <div>
                    <h3 className="font-display font-bold text-2xl text-white leading-tight">{pod.title}</h3>
                    <p className="text-white/60 text-sm mt-1">{pod.host}</p>
                  </div>
                </div>
                <div
                  className="absolute top-4 right-4 w-9 h-9 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all shadow-lg"
                  style={{ background: pod.accent, color: pod.color }}
                >
                  <Play size={14} className="ml-0.5" />
                </div>
              </div>
              <div className="p-5">
                <p className="text-sm text-ink/60 line-clamp-2 mb-4">{pod.description}</p>
                <div className="flex items-center justify-between text-xs">
                  <span className="bg-cream px-3 py-1 rounded-full font-medium text-ink/60">
                    {pod.totalEpisodes} {tr.browse.episodes}
                  </span>
                  <span className="text-ink/40 font-mono">{formatNumber(pod.subscribers)} {tr.browse.followers}</span>
                </div>
                <div className="mt-4 pt-4 border-t border-cream">
                  <p className="text-xs text-ink/30 uppercase tracking-wider mb-1.5">{tr.browse.latest}</p>
                  <p className="text-sm font-medium text-ink/80 line-clamp-1">{pod.episodes[0].title}</p>
                  <p className="text-xs text-ink/40 mt-0.5 font-mono">{pod.episodes[0].publishedAt} · {pod.episodes[0].duration}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
