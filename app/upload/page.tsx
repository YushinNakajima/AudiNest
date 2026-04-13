"use client";
import { useState, useRef } from "react";
import { Upload, Mic2, FileAudio, Image, Tag, Type, AlignLeft, ChevronDown, Check, X } from "lucide-react";
import { CATEGORIES } from "@/lib/data";
import { useLocale } from "@/components/locale-provider";
import { t } from "@/lib/i18n";

const COLORS = [
  "#E8533A", "#4A7FB5", "#D4A843", "#6B8C6E",
  "#0D0D0D", "#C8D4DC", "#9B59B6", "#E67E22",
];

export default function UploadPage() {
  const { locale } = useLocale();
  const tr = t(locale);

  const [step, setStep] = useState(1);
  const [dragOver, setDragOver] = useState(false);
  const [audioFile, setAudioFile] = useState<File | null>(null);
  const [coverFile, setCoverFile] = useState<File | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    title: "", show: "", category: "", color: COLORS[0], description: "", tags: "",
  });
  const audioRef = useRef<HTMLInputElement>(null);
  const coverRef = useRef<HTMLInputElement>(null);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file?.type.startsWith("audio/")) setAudioFile(file);
  };

  const handleSubmit = () => {
    if (audioFile && form.title && form.category) setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="max-w-2xl mx-auto px-6 py-20 text-center">
        <div className="w-20 h-20 rounded-full bg-sage/20 flex items-center justify-center mx-auto mb-6">
          <Check size={36} className="text-sage" />
        </div>
        <h1 className="font-display font-bold text-4xl mb-3">{tr.upload.success.title}</h1>
        <p className="text-ink/50 mb-8">{tr.upload.success.desc}</p>
        <div className="rounded-2xl p-6 text-left mb-8" style={{ background: form.color }}>
          <p className="text-white/60 text-xs uppercase tracking-wider mb-1">
            {tr.categories[form.category as keyof typeof tr.categories] ?? form.category}
          </p>
          <h2 className="font-display font-bold text-2xl text-white">{form.title}</h2>
          {form.show && <p className="text-white/70 text-sm mt-1">{form.show}</p>}
          <p className="text-white/60 text-sm mt-3 line-clamp-2">{form.description}</p>
        </div>
        <button
          onClick={() => { setSubmitted(false); setStep(1); setAudioFile(null); setCoverFile(null); setForm({ title: "", show: "", category: "", color: COLORS[0], description: "", tags: "" }); }}
          className="bg-ink text-paper px-8 py-3 rounded-full font-semibold hover:bg-coral transition-colors"
        >
          {tr.upload.success.again}
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-6 py-10">
      <div className="mb-10">
        <h1 className="font-display font-bold text-4xl mb-2">{tr.upload.title}</h1>
        <p className="text-ink/50">{tr.upload.subtitle}</p>
      </div>

      {/* Steps */}
      <div className="flex items-center gap-3 mb-10">
        {tr.upload.steps.map((s, i) => (
          <div key={s} className="flex items-center gap-3 flex-1">
            <button
              onClick={() => audioFile && setStep(i + 1)}
              className={`flex items-center gap-2 text-sm font-medium transition-all ${
                step === i + 1 ? "text-ink" : step > i + 1 ? "text-sage" : "text-ink/30"
              }`}
            >
              <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${
                step === i + 1 ? "bg-ink text-paper" : step > i + 1 ? "bg-sage text-white" : "bg-cream text-ink/30"
              }`}>
                {step > i + 1 ? <Check size={13} /> : i + 1}
              </div>
              <span className="hidden md:block">{s}</span>
            </button>
            {i < 2 && <div className={`flex-1 h-px transition-colors ${step > i + 1 ? "bg-sage" : "bg-cream"}`} />}
          </div>
        ))}
      </div>

      {/* Step 1 */}
      {step === 1 && (
        <div className="space-y-6 animate-fade-up">
          <div
            onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
            onDragLeave={() => setDragOver(false)}
            onDrop={handleDrop}
            onClick={() => audioRef.current?.click()}
            className={`rounded-3xl border-2 border-dashed cursor-pointer transition-all p-16 text-center ${
              dragOver ? "border-coral bg-coral/5 scale-[1.01]"
              : audioFile ? "border-sage bg-sage/5"
              : "border-ink/15 hover:border-ink/30 hover:bg-cream/50"
            }`}
          >
            <input ref={audioRef} type="file" accept="audio/*" className="hidden"
              onChange={(e) => setAudioFile(e.target.files?.[0] || null)} />
            {audioFile ? (
              <div>
                <div className="w-16 h-16 rounded-full bg-sage/20 flex items-center justify-center mx-auto mb-4">
                  <FileAudio size={28} className="text-sage" />
                </div>
                <p className="font-semibold text-sage">{audioFile.name}</p>
                <p className="text-sm text-ink/40 mt-1">{(audioFile.size / 1024 / 1024).toFixed(1)} MB</p>
                <button onClick={(e) => { e.stopPropagation(); setAudioFile(null); }}
                  className="mt-3 text-xs text-ink/40 hover:text-coral flex items-center gap-1 mx-auto">
                  <X size={12} /> {tr.upload.remove}
                </button>
              </div>
            ) : (
              <div>
                <div className="w-16 h-16 rounded-full bg-cream flex items-center justify-center mx-auto mb-4">
                  <Mic2 size={28} className="text-ink/30" />
                </div>
                <p className="font-semibold text-ink/60 mb-1">{tr.upload.dropTitle}</p>
                <p className="text-sm text-ink/30">{tr.upload.dropSub}</p>
                <span className="mt-4 inline-block bg-ink text-paper text-sm px-5 py-2 rounded-full">{tr.upload.browse}</span>
              </div>
            )}
          </div>
          <button onClick={() => audioFile && setStep(2)} disabled={!audioFile}
            className="w-full py-4 rounded-2xl font-semibold text-sm transition-all bg-ink text-paper disabled:opacity-30 disabled:cursor-not-allowed hover:bg-coral">
            {tr.upload.continueDetails}
          </button>
        </div>
      )}

      {/* Step 2 */}
      {step === 2 && (
        <div className="space-y-5 animate-fade-up">
          <div>
            <label className="block text-sm font-medium mb-2 flex items-center gap-2">
              <Type size={14} className="text-ink/40" /> {tr.upload.fields.title}
            </label>
            <input type="text" placeholder={tr.upload.fields.titlePlaceholder} value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="w-full bg-cream rounded-xl px-5 py-3.5 text-sm outline-none focus:ring-2 ring-coral/30 transition-all" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2 flex items-center gap-2">
              <Mic2 size={14} className="text-ink/40" /> {tr.upload.fields.show}
            </label>
            <input type="text" placeholder={tr.upload.fields.showPlaceholder} value={form.show}
              onChange={(e) => setForm({ ...form, show: e.target.value })}
              className="w-full bg-cream rounded-xl px-5 py-3.5 text-sm outline-none focus:ring-2 ring-coral/30 transition-all" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2 flex items-center gap-2">
              <Tag size={14} className="text-ink/40" /> {tr.upload.fields.category}
            </label>
            <div className="relative">
              <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="w-full bg-cream rounded-xl px-5 py-3.5 text-sm outline-none appearance-none cursor-pointer focus:ring-2 ring-coral/30">
                <option value="">{tr.upload.fields.categoryPlaceholder}</option>
                {CATEGORIES.slice(1).map((c) => (
                  <option key={c} value={c}>{tr.categories[c as keyof typeof tr.categories] ?? c}</option>
                ))}
              </select>
              <ChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-ink/30 pointer-events-none" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium mb-2 flex items-center gap-2">
              <AlignLeft size={14} className="text-ink/40" /> {tr.upload.fields.description}
            </label>
            <textarea placeholder={tr.upload.fields.descriptionPlaceholder} value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              rows={4} className="w-full bg-cream rounded-xl px-5 py-3.5 text-sm outline-none focus:ring-2 ring-coral/30 resize-none" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2 flex items-center gap-2">
              <Tag size={14} className="text-ink/40" /> {tr.upload.fields.tags}
            </label>
            <input type="text" placeholder={tr.upload.fields.tagsPlaceholder} value={form.tags}
              onChange={(e) => setForm({ ...form, tags: e.target.value })}
              className="w-full bg-cream rounded-xl px-5 py-3.5 text-sm outline-none focus:ring-2 ring-coral/30" />
          </div>
          <div className="flex gap-3">
            <button onClick={() => setStep(1)} className="px-6 py-4 rounded-2xl text-sm font-semibold bg-cream hover:bg-ink/10 transition-all">
              {tr.upload.back}
            </button>
            <button onClick={() => form.title && form.category && setStep(3)} disabled={!form.title || !form.category}
              className="flex-1 py-4 rounded-2xl font-semibold text-sm transition-all bg-ink text-paper disabled:opacity-30 disabled:cursor-not-allowed hover:bg-coral">
              {tr.upload.continueAppearance}
            </button>
          </div>
        </div>
      )}

      {/* Step 3 */}
      {step === 3 && (
        <div className="space-y-8 animate-fade-up">
          <div className="rounded-3xl p-8 transition-colors" style={{ background: form.color }}>
            <p className="text-white/50 text-xs uppercase tracking-wider mb-1">
              {form.category ? (tr.categories[form.category as keyof typeof tr.categories] ?? form.category) : tr.upload.fields.categoryPlaceholder}
            </p>
            <h2 className="font-display font-bold text-3xl text-white leading-tight">{form.title || tr.upload.fields.titlePlaceholder}</h2>
            {form.show && <p className="text-white/70 text-sm mt-2">{form.show}</p>}
            <p className="text-white/50 text-sm mt-3 line-clamp-2">{form.description || tr.upload.fields.descriptionPlaceholder}</p>
          </div>
          <div>
            <label className="block text-sm font-medium mb-3">{tr.upload.fields.coverColor}</label>
            <div className="flex gap-3 flex-wrap">
              {COLORS.map((c) => (
                <button key={c} onClick={() => setForm({ ...form, color: c })}
                  className="w-10 h-10 rounded-full border-2 transition-all hover:scale-110"
                  style={{ background: c, borderColor: form.color === c ? c : "transparent",
                    boxShadow: form.color === c ? `0 0 0 3px white, 0 0 0 5px ${c}` : "none" }} />
              ))}
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium mb-3 flex items-center gap-2">
              <Image size={14} className="text-ink/40" /> {tr.upload.fields.coverImage}
            </label>
            <div onClick={() => coverRef.current?.click()}
              className="border border-dashed border-ink/15 rounded-2xl p-6 cursor-pointer text-center hover:bg-cream/50 transition-all">
              <input ref={coverRef} type="file" accept="image/*" className="hidden"
                onChange={(e) => setCoverFile(e.target.files?.[0] || null)} />
              {coverFile ? (
                <p className="text-sm text-sage font-medium">✓ {coverFile.name}</p>
              ) : (
                <>
                  <Upload size={20} className="mx-auto mb-2 text-ink/20" />
                  <p className="text-sm text-ink/40">{tr.upload.fields.coverImageSub}</p>
                </>
              )}
            </div>
          </div>
          <div className="flex gap-3">
            <button onClick={() => setStep(2)} className="px-6 py-4 rounded-2xl text-sm font-semibold bg-cream hover:bg-ink/10 transition-all">
              {tr.upload.back}
            </button>
            <button onClick={handleSubmit}
              className="flex-1 py-4 rounded-2xl font-semibold text-sm bg-coral text-paper hover:bg-coral/90 transition-all">
              {tr.upload.publish}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
