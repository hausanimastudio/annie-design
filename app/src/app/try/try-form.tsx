"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type en from "@/messages/en.json";
import type { CuratedRecommendation } from "@/lib/demo-placeholders";

type Strings = (typeof en)["try"];
type Props = { strings: Strings; styles: { id: string; name: string }[] };
type GeneratedResult = { dataUrl: string; hotspots?: unknown[]; recommendations?: CuratedRecommendation[] };

export default function TryForm({ strings: t, styles }: Props) {
  const router = useRouter();
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [style, setStyle] = useState(styles[0]?.id ?? "");
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<GeneratedResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  function onFile(f: File | null) {
    setFile(f);
    setResult(null);
    setError(null);
    setPreview(f ? URL.createObjectURL(f) : null);
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!file || !style) return;
    setBusy(true);
    setError(null);
    setResult(null);
    const body = new FormData();
    body.append("photo", file);
    body.append("style", style);
    try {
      const res = await fetch("/api/generate", { method: "POST", body });
      if (res.status === 501) {
        setError(t.notWired);
      } else if (!res.ok) {
        const json = (await res.json().catch(() => null)) as { message?: string } | null;
        setError(json?.message ? `${t.errorGeneric} ${json.message}` : t.errorGeneric);
      } else {
        const json = (await res.json()) as GeneratedResult;
        setResult({ dataUrl: json.dataUrl, hotspots: json.hotspots ?? [], recommendations: json.recommendations });
      }
    } catch {
      setError(t.errorGeneric);
    } finally {
      setBusy(false);
    }
  }

  function shopResult() {
    if (!result) return;
    try {
      sessionStorage.setItem("annie-design:latest-room", JSON.stringify({ ...result, style }));
      router.push("/shop");
    } catch {
      setError(t.saveResultError);
    }
  }

  return (
    <form onSubmit={submit} className="grid gap-8">
      <label className="grid gap-2">
        <span className="text-sm font-medium text-ink">{t.uploadLabel}</span>
        <input
          type="file"
          accept="image/jpeg,image/png,image/webp"
          onChange={(e) => onFile(e.target.files?.[0] ?? null)}
          className="block text-sm file:mr-4 file:border file:border-line file:bg-panel file:px-4 file:py-2 file:text-ink"
        />
        <span className="text-xs text-muted">{t.uploadHint}</span>
      </label>

      <fieldset className="grid gap-2">
        <legend className="text-sm font-medium text-ink mb-2">{t.styleLabel}</legend>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {styles.map((s) => (
            <label
              key={s.id}
              className={`cursor-pointer border p-4 text-sm ${style === s.id ? "border-accent bg-panel" : "border-line bg-pale/40"}`}
            >
              <input type="radio" name="style" value={s.id} checked={style === s.id} onChange={() => setStyle(s.id)} className="sr-only" />
              {s.name}
            </label>
          ))}
        </div>
      </fieldset>

      <button
        type="submit"
        disabled={!file || busy}
        className="justify-self-start bg-accent text-white px-6 py-3 font-medium disabled:opacity-40"
      >
        {busy ? t.generating : t.generate}
      </button>

      {error && <p className="text-sm text-red-800">{error}</p>}

      {(preview || result) && (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {preview && (
            <figure>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={preview} alt="" className="w-full aspect-[4/3] object-cover border border-line" />
            </figure>
          )}
          {result && (
            <figure>
              <button type="button" onClick={shopResult} className="group block w-full text-left">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={result.dataUrl} alt={t.resultTitle} className="w-full aspect-[4/3] object-cover border border-line transition-opacity group-hover:opacity-90" />
                <span className="mt-3 inline-flex bg-ink px-4 py-2 text-sm font-medium text-white group-hover:bg-accent">{t.shopResult} ↗</span>
              </button>
              <figcaption className="mt-2 text-xs text-muted">{t.shopResultHint}</figcaption>
            </figure>
          )}
        </div>
      )}
    </form>
  );
}
