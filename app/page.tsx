"use client";
import Link from "next/link";
import { Play, TrendingUp, ArrowRight, Headphones, Users, Mic2 } from "lucide-react";
import { PODCASTS, TRENDING, CATEGORIES } from "@/lib/data";
import { useLocale } from "@/components/locale-provider";
import { t } from "@/lib/i18n";

function formatNumber(n: number) {
  if (n >= 1000000) return (n / 1000000).toFixed(1) + "M";
  if (n >= 1000) return (n / 1000).toFixed(0) + "K";
  return n.toString();
}

export default function HomePage() {
  const { locale } = useLocale();
  const tr = t(locale);
  const featured = PODCASTS[1];
  const recent = PODCASTS.slice(0, 6);

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <section className="mb-16">
        <div className="grid lg:grid-cols-5 gap-6">
          <Link
            href={`/podcast/${featured.id}`}
            className="lg:col-span-3 relative rounded-3xl overflow-hidden group cursor-pointer"
            style={{ background: featured.color, minHeight: 420 }}
          >
            <div className="absolute inset-0 opacity-10"
              style={{ backgroundImage: "radial-gradient(circle at 70% 20%, white 0%, transparent 60%), radial-gradient(circle at 20% 80%, white 0%, transparent 50%)" }}
            />
            <div className="relative p-10 flex flex-col justify-between h-full">
              <div>
                <span className="inline-flex items-center gap-1.5 bg-white/20 text-white text-xs font-medium px-3 py-1 rounded-full mb-6">
                  <TrendingUp size={11} />
                  {tr.home.editorsPick}
                </span>
                <h1 className="font-display text-white text-4xl lg:text-5xl font-bold leading-tight mb-4 max-w-sm">
                  {featured.title}
                </h1>
                <p className="text-white/70 text-sm leading-relaxed max-w-xs">
                  {featured.description}
                </p>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white/50 text-xs uppercase tracking-widest mb-1">{tr.home.hostedBy}</p>
                  <p className="text-white font-medium">{featured.host}</p>
                </div>
                <div
                  className="w-14 h-14 rounded-full flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform"
                  style={{ background: "rgba(255,255,255,0.95)", color: featured.color }}
                >
                  <Play size={22} className="ml-1" />
                </div>
              </div>
            </div>
          </Link>

          <div className="lg:col-span-2 flex flex-col gap-4">
            <div className="flex items-center gap-2 mb-2">
              <h2 className="font-display font-bold text-xl">{tr.home.trendingNow}</h2>
              <div className="flex-1 h-px bg-cream" />
            </div>
            {TRENDING.map((pod, i) => (
              <Link
                key={pod.id}
                href={`/podcast/${pod.id}`}
                className="group flex items-center gap-4 bg-cream hover:bg-white rounded-2xl p-4 transition-all hover:shadow-md"
              >
                <div
                  className="w-14 h-14 rounded-xl flex-shrink-0 flex items-center justify-center text-2xl font-display font-bold"
                  style={{ background: pod.color, color: pod.accent }}
                >
                  {(i + 1).toString().padStart(2, "0")}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-sm truncate group-hover:text-coral transition-colors">{pod.title}</p>
                  <p className="text-ink/50 text-xs mt-0.5">{pod.host}</p>
                  <div className="flex items-center gap-3 mt-1.5">
                    <span className="text-xs text-ink/40 font-mono">{formatNumber(pod.subscribers)} {tr.home.listeners}</span>
                    <span className="text-xs px-2 py-0.5 rounded-full bg-ink/5 text-ink/50">
                      {tr.categories[pod.category as keyof typeof tr.categories] ?? pod.category}
                    </span>
                  </div>
                </div>
              </Link>
            ))}

            <div className="mt-auto grid grid-cols-3 gap-3">
              {[
                { icon: Headphones, label: tr.home.stats.episodes, val: "1,200+" },
                { icon: Mic2, label: tr.home.stats.creators, val: "340+" },
                { icon: Users, label: tr.home.stats.listeners, val: "2M+" },
              ].map(({ icon: Icon, label, val }) => (
                <div key={label} className="bg-ink text-paper rounded-2xl p-4 text-center">
                  <Icon size={18} className="mx-auto mb-2 opacity-60" />
                  <div className="font-display font-bold text-lg">{val}</div>
                  <div className="text-xs opacity-40 mt-0.5">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mb-10">
        <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-none">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat}
              href={`/browse?cat=${cat}`}
              className="flex-shrink-0 px-5 py-2 rounded-full border border-ink/10 text-sm font-medium hover:bg-ink hover:text-paper hover:border-ink transition-all"
            >
              {tr.categories[cat as keyof typeof tr.categories] ?? cat}
            </Link>
          ))}
        </div>
      </section>

      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-display font-bold text-2xl">{tr.home.allShows}</h2>
          <Link href="/browse" className="flex items-center gap-1 text-sm text-coral font-medium hover:gap-2 transition-all">
            {tr.home.viewAll} <ArrowRight size={14} />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {recent.map((pod) => (
            <Link
              key={pod.id}
              href={`/podcast/${pod.id}`}
              className="group bg-white rounded-2xl overflow-hidden hover:shadow-lg transition-all hover:-translate-y-1 border border-cream"
            >
              <div className="h-44 relative overflow-hidden" style={{ background: pod.color }}>
                <div className="absolute inset-0 opacity-10"
                  style={{ backgroundImage: "radial-gradient(circle at 80% 20%, white 0%, transparent 55%)" }}
                />
                <div className="absolute inset-0 p-6 flex flex-col justify-between">
                  <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-white/20 text-white w-fit">
                    {tr.categories[pod.category as keyof typeof tr.categories] ?? pod.category}
                  </span>
                  <h3 className="font-display font-bold text-xl text-white leading-tight">{pod.title}</h3>
                </div>
                <div
                  className="absolute bottom-4 right-4 w-10 h-10 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all translate-y-2 group-hover:translate-y-0"
                  style={{ background: pod.accent, color: pod.color }}
                >
                  <Play size={16} className="ml-0.5" />
                </div>
              </div>
              <div className="p-5">
                <p className="text-sm text-ink/50 font-medium mb-2">{pod.host}</p>
                <p className="text-sm text-ink/70 line-clamp-2 mb-4">{pod.description}</p>
                <div className="flex items-center justify-between text-xs text-ink/40">
                  <span className="font-mono">{pod.totalEpisodes} {tr.home.episodes}</span>
                  <span>{formatNumber(pod.subscribers)} {tr.home.followers}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-16">
        <div className="bg-ink rounded-3xl p-10 text-center relative overflow-hidden">
          <div className="absolute inset-0 opacity-5"
            style={{ backgroundImage: "radial-gradient(circle at 30% 50%, #E8533A 0%, transparent 50%), radial-gradient(circle at 70% 50%, #4A7FB5 0%, transparent 50%)" }}
          />
          <div className="relative">
            <Mic2 size={40} className="mx-auto text-paper/30 mb-4" />
            <h2 className="font-display font-bold text-3xl text-paper mb-3">{tr.home.cta.title}</h2>
            <p className="text-paper/50 mb-6 max-w-md mx-auto">{tr.home.cta.desc}</p>
            <Link
              href="/upload"
              className="inline-flex items-center gap-2 bg-coral text-paper px-8 py-3.5 rounded-full font-semibold hover:bg-coral/90 transition-colors"
            >
              {tr.home.cta.button} <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
