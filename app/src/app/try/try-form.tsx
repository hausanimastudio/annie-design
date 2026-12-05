"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type en from "@/messages/en.json";

type Strings = (typeof en)["try"];
type Props = { strings: Strings; styles: { id: string; name: string }[] };
type GeneratedResult = { dataUrl: string };

const CURATED_PALETTES: { key: keyof Strings["colors"]["paletteNames"]; hex: string }[] = [
  { key: "warmSand", hex: "#D9C5B2" },
  { key: "sageGreen", hex: "#8F9E8B" },
  { key: "terracotta", hex: "#E07A5F" },
  { key: "slateCharcoal", hex: "#3D4A52" },
  { key: "deepNavy", hex: "#1D3557" },
  { key: "mustardGold", hex: "#E9C46A" },
];

type ColorSelectorProps = {
  title: string;
  color: string;
  inputValue: string;
  labels: Strings["colors"];
  id: string;
  onColorChange: (color: string) => void;
  onHexChange: (value: string) => void;
  onHexBlur: () => void;
};

function ColorSelector({ title, color, inputValue, labels, id, onColorChange, onHexChange, onHexBlur }: ColorSelectorProps) {
  return (
    <fieldset className="grid gap-3">
      <legend className="text-sm font-medium text-ink">{title}</legend>
      <p className="text-xs text-muted">{labels.curatedPalettes}</p>
      <div className="flex gap-2 overflow-x-auto pb-1">
        {CURATED_PALETTES.map((palette) => {
          const isSelected = color === palette.hex;
          return (
            <button
              key={palette.hex}
              type="button"
              onClick={() => onColorChange(palette.hex)}
              aria-label={`${labels.paletteNames[palette.key]} · ${title} · ${palette.hex}`}
              aria-pressed={isSelected}
              className={`flex min-w-24 shrink-0 flex-col items-center gap-2 rounded-xl border px-2 py-2.5 text-xs transition ${isSelected ? "border-accent bg-pale/70 text-ink shadow-sm" : "border-line bg-white text-body hover:border-accent/60 hover:bg-pale/30"}`}
            >
              <span
                aria-hidden="true"
                className="size-7 rounded-full border border-black/10 shadow-inner"
                style={{ backgroundColor: palette.hex }}
              />
              <span className="whitespace-nowrap">{labels.paletteNames[palette.key]}</span>
            </button>
          );
        })}
      </div>

      <div className="flex items-center gap-3 rounded-xl border border-line bg-white p-3">
        <label className="relative size-10 shrink-0 cursor-pointer overflow-hidden rounded-lg border border-black/10 shadow-inner" title={labels.chooseCustomColor}>
          <span aria-hidden="true" className="absolute inset-0" style={{ backgroundColor: color }} />
          <input
            type="color"
            value={color}
            onChange={(e) => onColorChange(e.target.value.toUpperCase())}
            aria-label={labels.chooseColor}
            className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
          />
        </label>
        <label htmlFor={`${id}-hex`} className="grid min-w-0 flex-1 gap-1">
          <span className="text-xs text-muted">{labels.customHex}</span>
          <input
            id={`${id}-hex`}
            type="text"
            value={inputValue}
            onChange={(e) => onHexChange(e.target.value)}
            onBlur={onHexBlur}
            maxLength={7}
            pattern="^#[0-9A-Fa-f]{6}$"
            spellCheck={false}
            aria-label={`${title} ${labels.hexCode}`}
            className="w-full rounded-md border border-line bg-paper/50 px-2.5 py-1.5 font-mono text-sm uppercase text-ink outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20"
          />
        </label>
      </div>
    </fieldset>
  );
}

export default function TryForm({ strings: t, styles }: Props) {
  const router = useRouter();
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [style, setStyle] = useState(styles[0]?.id ?? "");
  const [primaryColor, setPrimaryColor] = useState("#B5612F");
  const [primaryColorInput, setPrimaryColorInput] = useState("#B5612F");
  const [accentColor, setAccentColor] = useState("#E9C46A");
  const [accentColorInput, setAccentColorInput] = useState("#E9C46A");
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<GeneratedResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  function selectPrimaryColor(color: string) {
    setPrimaryColor(color);
    setPrimaryColorInput(color);
  }

  function selectAccentColor(color: string) {
    setAccentColor(color);
    setAccentColorInput(color);
  }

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
    body.append("primaryColor", primaryColor);
    body.append("accentColor", accentColor);
    try {
      const res = await fetch("/api/generate", { method: "POST", body });
      if (res.status === 501) {
        setError(t.notWired);
      } else if (!res.ok) {
        const json = (await res.json().catch(() => null)) as { message?: string } | null;
        setError(json?.message ? `${t.errorGeneric} ${json.message}` : t.errorGeneric);
      } else {
        const json = (await res.json()) as GeneratedResult;
        setResult({ dataUrl: json.dataUrl });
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

      <div className="grid gap-5">
        <ColorSelector
          title={t.colors.primary}
          color={primaryColor}
          inputValue={primaryColorInput}
          labels={t.colors}
          id="primary-color"
          onColorChange={selectPrimaryColor}
          onHexChange={(value) => {
            const normalized = value.toUpperCase();
            setPrimaryColorInput(normalized);
            if (/^#[0-9A-F]{6}$/.test(normalized)) setPrimaryColor(normalized);
          }}
          onHexBlur={() => {
            if (!/^#[0-9A-F]{6}$/.test(primaryColorInput)) setPrimaryColorInput(primaryColor);
          }}
        />
        <ColorSelector
          title={t.colors.accent}
          color={accentColor}
          inputValue={accentColorInput}
          labels={t.colors}
          id="accent-color"
          onColorChange={selectAccentColor}
          onHexChange={(value) => {
            const normalized = value.toUpperCase();
            setAccentColorInput(normalized);
            if (/^#[0-9A-F]{6}$/.test(normalized)) setAccentColor(normalized);
          }}
          onHexBlur={() => {
            if (!/^#[0-9A-F]{6}$/.test(accentColorInput)) setAccentColorInput(accentColor);
          }}
        />
      </div>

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
