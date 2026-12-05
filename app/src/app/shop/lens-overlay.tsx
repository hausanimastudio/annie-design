"use client";

import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import type en from "@/messages/en.json";

type ShopStrings = (typeof en)["shop"];
type PercentBox = { xmin: number; ymin: number; xmax: number; ymax: number };
type Product = { title: string; price: string; imageUrl: string; shopLink: string; vendor: string };
type DetectedItem = { label: string; score: number; boxPercent: PercentBox; products: Product[] };
type Corner = "nw" | "ne" | "sw" | "se";
type LensState = { centerX: number; centerY: number; sizeFraction: number };
type StageSize = { width: number; height: number };
type Interaction = {
  pointerId: number;
  mode: "drag" | "resize";
  startX: number;
  startY: number;
  startCenterX: number;
  startCenterY: number;
  startSize: number;
  anchorX?: number;
  anchorY?: number;
  signX?: number;
  signY?: number;
};

function asPercent(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value) && value >= 0 && value <= 100;
}

function normalizeItem(value: unknown): DetectedItem | null {
  if (!value || typeof value !== "object") return null;
  const item = value as Record<string, unknown>;
  const box = (item.boxPercent ?? item.box ?? item) as Record<string, unknown>;
  if (
    typeof item.label !== "string" || typeof item.score !== "number" || !Number.isFinite(item.score) ||
    !box || !asPercent(box.xmin) || !asPercent(box.ymin) || !asPercent(box.xmax) || !asPercent(box.ymax) ||
    box.xmin >= box.xmax || box.ymin >= box.ymax || !Array.isArray(item.products)
  ) return null;

  const products = item.products.filter((product): product is Product => {
    if (!product || typeof product !== "object") return false;
    const p = product as Record<string, unknown>;
    return typeof p.title === "string" && typeof p.price === "string" && typeof p.imageUrl === "string" &&
      typeof p.shopLink === "string" && typeof p.vendor === "string";
  });
  return {
    label: item.label,
    score: item.score,
    boxPercent: { xmin: box.xmin, ymin: box.ymin, xmax: box.xmax, ymax: box.ymax },
    products,
  };
}

function ProductThumbnail({ src }: { src: string }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className="relative aspect-square w-24 shrink-0 overflow-hidden rounded-xl bg-zinc-50">
      {src && !failed ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt="" loading="lazy" onError={() => setFailed(true)} className="absolute inset-0 h-full w-full object-cover" />
      ) : (
        <div aria-hidden="true" className="absolute inset-0 grid place-items-center text-zinc-300">
          <svg viewBox="0 0 24 24" fill="none" className="h-8 w-8" stroke="currentColor" strokeWidth="1.4">
            <rect x="3.5" y="4.5" width="17" height="15" rx="2" />
            <circle cx="9" cy="10" r="1.5" />
            <path d="m5 17 5-4 3 2 2-2 4 4" />
          </svg>
        </div>
      )}
    </div>
  );
}

async function makeRequestImageUrl(imageUrl: string): Promise<string> {
  if (imageUrl.startsWith("data:image/")) return imageUrl;
  const url = new URL(imageUrl, window.location.href);
  if (url.origin !== window.location.origin) return imageUrl;

  // Convert the same-origin demo image to a data URL; the API intentionally
  // accepts data URLs and does not fetch arbitrary local paths.
  const response = await fetch(url);
  if (!response.ok) throw new Error("Could not load the room image.");
  const blob = await response.blob();
  if (!blob.type.startsWith("image/")) throw new Error("The selected URL did not return an image.");
  const bytes = new Uint8Array(await blob.arrayBuffer());
  let binary = "";
  const chunkSize = 0x8000;
  for (let offset = 0; offset < bytes.length; offset += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(offset, offset + chunkSize));
  }
  return `data:${blob.type};base64,${btoa(binary)}`;
}

const HANDLE_SIGNS: Record<Corner, { x: number; y: number }> = {
  nw: { x: -1, y: -1 },
  ne: { x: 1, y: -1 },
  sw: { x: -1, y: 1 },
  se: { x: 1, y: 1 },
};

type LensOverlayProps = {
  generatedImageUrl: string;
  strings: ShopStrings;
  canDownloadImage: boolean;
  onDownloadImage: () => void;
};

function LensOverlaySession({ generatedImageUrl, strings: t, canDownloadImage, onDownloadImage }: LensOverlayProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const interactionRef = useRef<Interaction | null>(null);
  const currentRequestIdRef = useRef(0);
  const isScanningRef = useRef(false);
  const [stageSize, setStageSize] = useState<StageSize>({ width: 0, height: 0 });
  const [lens, setLens] = useState<LensState>({ centerX: 0.50, centerY: 0.52, sizeFraction: 0.42 });
  const [items, setItems] = useState<DetectedItem[]>([]);
  const [selected, setSelected] = useState<DetectedItem | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const observer = new ResizeObserver(([entry]) => {
      setStageSize({ width: entry.contentRect.width, height: entry.contentRect.height });
    });
    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!selected) return;
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setSelected(null);
    }
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [selected]);

  const minDimension = Math.min(stageSize.width, stageSize.height);
  const lensSize = minDimension > 0 ? minDimension * lens.sizeFraction : 0;
  const lensLeft = lens.centerX * stageSize.width - lensSize / 2;
  const lensTop = lens.centerY * stageSize.height - lensSize / 2;

  function beginDrag(event: ReactPointerEvent<HTMLElement>) {
    if (event.button !== 0 || !stageRef.current || !lensSize) return;
    event.preventDefault();
    event.stopPropagation();
    event.currentTarget.setPointerCapture(event.pointerId);
    interactionRef.current = {
      pointerId: event.pointerId,
      mode: "drag",
      startX: event.clientX,
      startY: event.clientY,
      startCenterX: lens.centerX * stageSize.width,
      startCenterY: lens.centerY * stageSize.height,
      startSize: lensSize,
    };
  }

  function beginResize(event: ReactPointerEvent<HTMLButtonElement>, corner: Corner) {
    if (event.button !== 0 || !stageRef.current || !lensSize) return;
    event.preventDefault();
    event.stopPropagation();
    event.currentTarget.setPointerCapture(event.pointerId);
    const signs = HANDLE_SIGNS[corner];
    const left = lensLeft;
    const top = lensTop;
    interactionRef.current = {
      pointerId: event.pointerId,
      mode: "resize",
      startX: event.clientX,
      startY: event.clientY,
      startCenterX: lens.centerX * stageSize.width,
      startCenterY: lens.centerY * stageSize.height,
      startSize: lensSize,
      anchorX: signs.x < 0 ? left + lensSize : left,
      anchorY: signs.y < 0 ? top + lensSize : top,
      signX: signs.x,
      signY: signs.y,
    };
  }

  function moveLens(event: ReactPointerEvent<HTMLDivElement>) {
    const interaction = interactionRef.current;
    if (!interaction || interaction.pointerId !== event.pointerId || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const minSize = Math.min(rect.width, rect.height);
    if (!rect.width || !rect.height || !minSize) return;

    if (interaction.mode === "drag") {
      const size = minSize * lens.sizeFraction;
      const half = size / 2;
      const x = Math.max(half, Math.min(rect.width - half, interaction.startCenterX + event.clientX - interaction.startX));
      const y = Math.max(half, Math.min(rect.height - half, interaction.startCenterY + event.clientY - interaction.startY));
      setLens((current) => ({ ...current, centerX: x / rect.width, centerY: y / rect.height }));
      return;
    }

    const signX = interaction.signX ?? 1;
    const signY = interaction.signY ?? 1;
    const anchorX = interaction.anchorX ?? 0;
    const anchorY = interaction.anchorY ?? 0;
    const pointerX = event.clientX - rect.left;
    const pointerY = event.clientY - rect.top;
    const maxSize = Math.max(1, Math.min(
      signX > 0 ? rect.width - anchorX : anchorX,
      signY > 0 ? rect.height - anchorY : anchorY,
    ));
    const clampedMinSize = Math.min(88, maxSize);
    const size = Math.max(clampedMinSize, Math.min(maxSize, Math.max(signX * (pointerX - anchorX), signY * (pointerY - anchorY))));
    setLens({
      centerX: (anchorX + signX * size / 2) / rect.width,
      centerY: (anchorY + signY * size / 2) / rect.height,
      sizeFraction: size / Math.min(rect.width, rect.height),
    });
  }

  function endInteraction(event: ReactPointerEvent<HTMLDivElement>) {
    if (interactionRef.current?.pointerId === event.pointerId) interactionRef.current = null;
  }

  async function searchThisArea() {
    if (isScanning) return;
    if (isScanningRef.current) return;
    if (!stageRef.current || !lensSize) return;
    isScanningRef.current = true;
    const requestId = ++currentRequestIdRef.current;
    const bounds = stageRef.current.getBoundingClientRect();
    const left = Math.max(0, lens.centerX * bounds.width - lensSize / 2);
    const top = Math.max(0, lens.centerY * bounds.height - lensSize / 2);
    const right = Math.min(bounds.width, left + lensSize);
    const bottom = Math.min(bounds.height, top + lensSize);
    const percent = (value: number, extent: number) => Math.round((value / extent) * 10_000) / 100;
    const coordinates: PercentBox = {
      xmin: percent(left, bounds.width),
      ymin: percent(top, bounds.height),
      xmax: percent(right, bounds.width),
      ymax: percent(bottom, bounds.height),
    };

    setIsScanning(true);
    setError(null);
    setItems([]);
    setSelected(null);
    try {
      const imageUrl = await makeRequestImageUrl(generatedImageUrl);
      const response = await fetch("/api/detect", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ imageUrl, bounds: coordinates }),
      });
      const payload: unknown = await response.json();
      if (!response.ok) {
        const detail = payload && typeof payload === "object" && "message" in payload && typeof payload.message === "string"
          ? payload.message
          : t.scanError;
        throw new Error(detail);
      }
      if (!payload || typeof payload !== "object") throw new Error(t.scanError);
      const result = payload as { detectedItems?: unknown; detections?: unknown };
      const rawItems = result.detectedItems ?? result.detections;
      if (!Array.isArray(rawItems)) throw new Error(t.scanError);
      const uniqueItems: DetectedItem[] = [];
      const parsedItems = rawItems
        .map(normalizeItem)
        .filter((item): item is DetectedItem => item !== null);

      for (const item of parsedItems) {
        const isDuplicate = uniqueItems.some(
          (existing) =>
            existing.label === item.label &&
            Math.abs(existing.boxPercent.xmin - item.boxPercent.xmin) < 10 &&
            Math.abs(existing.boxPercent.ymin - item.boxPercent.ymin) < 10,
        );
        if (!isDuplicate) uniqueItems.push(item);
      }
      if (requestId === currentRequestIdRef.current) setItems(uniqueItems);
    } catch (caught) {
      if (requestId === currentRequestIdRef.current) {
        setError(caught instanceof Error ? caught.message : t.scanError);
      }
    } finally {
      if (requestId === currentRequestIdRef.current) {
        isScanningRef.current = false;
        setIsScanning(false);
      }
    }
  }

  return (
    <>
      <div className="mx-auto max-w-5xl text-center">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-muted">{items.length > 0 ? t.scanResultCount.replace("{n}", String(items.length)) : t.scanHint}</p>
          {error && <p role="alert" className="w-full rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">{error}</p>}
        </div>

        <div
          ref={stageRef}
          onPointerMove={moveLens}
          onPointerUp={endInteraction}
          onPointerCancel={endInteraction}
          className="relative isolate inline-block max-w-full overflow-hidden bg-pale text-left align-top shadow-[0_22px_60px_rgba(54,35,24,.18)]"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={generatedImageUrl} alt={t.imageAlt} className="block h-auto max-w-full" draggable={false} />

          {items.map((item, index) => (
            <button
              key={`${item.label}-${index}`}
              type="button"
              aria-label={`${item.label}: ${t.viewProducts}`}
              onClick={() => setSelected(item)}
              className="group absolute z-50 rounded-sm border-0 border-dashed border-white/0 bg-white/0 transition hover:border-solid hover:bg-white/15 focus-visible:outline focus-visible:outline-4 focus-visible:outline-accent"
              style={{
                left: `${item.boxPercent.xmin}%`,
                top: `${item.boxPercent.ymin}%`,
                width: `${item.boxPercent.xmax - item.boxPercent.xmin}%`,
                height: `${item.boxPercent.ymax - item.boxPercent.ymin}%`,
                pointerEvents: "auto",
              }}
            >
              <span className="absolute -top-7 left-0 whitespace-nowrap rounded-md bg-ink/90 px-2 py-1 text-xs font-medium capitalize text-white shadow-md">{item.label}</span>
            </button>
          ))}

          <div
            className="absolute z-50 touch-none rounded-md bg-white/[0.03] shadow-none"
            style={{
              position: "absolute",
              left: stageSize.width > 0 ? `${lensLeft}px` : "20%",
              top: stageSize.height > 0 ? `${lensTop}px` : "20%",
              width: stageSize.width > 0 ? `${lensSize}px` : "150px",
              height: stageSize.width > 0 ? `${lensSize}px` : "150px",
              border: "2px solid #ffffff",
              zIndex: 50,
              cursor: "grab",
              pointerEvents: "none",
            }}
            onPointerDown={beginDrag}
            onLostPointerCapture={() => { interactionRef.current = null; }}
          >
            <span className="pointer-events-none absolute -top-7 left-0 whitespace-nowrap rounded-md bg-ink/90 px-2 py-1 text-xs font-medium text-white shadow">{t.lensName}</span>
            <svg aria-hidden="true" viewBox="0 0 48 48" className="pointer-events-auto absolute left-1/2 top-1/2 h-12 w-12 -translate-x-1/2 -translate-y-1/2 animate-pulse drop-shadow-[0_0_8px_rgba(255,255,255,.95)]">
              <circle cx="24" cy="24" r="13" fill="rgba(24,20,18,.24)" stroke="#ffffff" strokeWidth="2" />
              <circle cx="24" cy="24" r="3" fill="#ffffff" stroke="#ffffff" strokeWidth="1.5" />
              <path d="M24 2v9M24 37v9M2 24h9M37 24h9" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
            {(["nw", "ne", "sw", "se"] as const).map((corner) => {
              const position = {
                nw: "-left-2 -top-2",
                ne: "-right-2 -top-2",
                sw: "-bottom-2 -left-2",
                se: "-bottom-2 -right-2",
              }[corner];
              return (
                <button
                  key={corner}
                  type="button"
                  aria-label={t.resizeLens}
                  onPointerDown={(event) => beginResize(event, corner)}
                  className={`absolute ${position} h-4 w-4 touch-none rounded-[3px] border-2 border-accent bg-white shadow-md`}
                  style={{ cursor: `${corner}-resize`, pointerEvents: "auto" }}
                />
              );
            })}
            <button
              type="button"
              onPointerDown={(event) => event.stopPropagation()}
              onClick={searchThisArea}
              disabled={isScanning}
              className="absolute bottom-2 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full bg-ink/90 px-3 py-2 text-xs font-semibold text-white shadow-lg transition hover:bg-accent disabled:opacity-70 sm:bottom-3 sm:px-4 sm:text-sm"
              style={{ cursor: "pointer", pointerEvents: "auto" }}
            >
              {isScanning && <span aria-hidden="true" className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white/40 border-t-white" />}
              {isScanning ? t.scanning : t.searchThisArea}
            </button>
          </div>
          {canDownloadImage && (
            <button
              type="button"
              onPointerDown={(event) => event.stopPropagation()}
              onClick={onDownloadImage}
              className="absolute bottom-3 right-3 z-[60] inline-flex items-center justify-center rounded-full bg-accent px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:brightness-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              {t.downloadImage}
            </button>
          )}
        </div>
      </div>

      {selected && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-ink/45 backdrop-blur-[2px] sm:items-stretch sm:justify-end" onMouseDown={(event) => {
          if (event.target === event.currentTarget) setSelected(null);
        }}>
          <aside role="dialog" aria-modal="true" aria-labelledby="lens-drawer-title" className="max-h-[88vh] w-full overflow-y-auto rounded-t-3xl bg-paper p-5 shadow-2xl sm:max-h-none sm:w-[min(28rem,92vw)] sm:rounded-none sm:p-7">
            <div className="mb-6 flex items-start justify-between gap-4">
              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-accent">{t.matchEyebrow}</p>
                <h2 id="lens-drawer-title" className="font-display text-3xl font-semibold capitalize text-ink">{selected.label}</h2>
                <p className="mt-1 text-sm text-muted">{t.confidence}: {Math.round(selected.score * 100)}%</p>
              </div>
              <button type="button" onClick={() => setSelected(null)} aria-label={t.closeProducts} className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line text-ink transition hover:bg-panel">
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-5 w-5" stroke="currentColor" strokeWidth="1.8"><path d="m6 6 12 12M18 6 6 18" /></svg>
              </button>
            </div>
            {selected.products.length > 0 ? (
              <ul className="space-y-3">
                {selected.products.map((product, index) => (
                  <li key={`${product.shopLink || product.title}-${product.vendor}-${index}`} className="overflow-hidden rounded-2xl border border-zinc-100 bg-white transition-all hover:-translate-y-0.5 hover:shadow-md">
                    <div className="flex gap-4 p-3">
                      <ProductThumbnail src={product.imageUrl} />
                      <div className="flex min-w-0 flex-1 flex-col justify-center">
                        <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">{product.vendor}</p>
                        <h3 className="mt-1 line-clamp-2 text-sm font-semibold leading-snug text-ink">{product.title}</h3>
                        <p className="mt-2 text-sm font-medium text-accent">{product.price}</p>
                        <a href={product.shopLink} target="_blank" rel="noreferrer" className="mt-3 inline-flex w-fit items-center gap-2 rounded-full bg-accent px-3.5 py-2 text-xs font-semibold text-white transition hover:brightness-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
                          {t.viewStoreDetails} <span aria-hidden="true">↗</span>
                        </a>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="rounded-xl bg-panel p-4 text-sm text-body">{t.noMatches}</p>
            )}
            <p className="mt-5 text-xs leading-relaxed text-muted">{t.mockCatalogNote}</p>
          </aside>
        </div>
      )}
    </>
  );
}

export default function LensOverlay(props: LensOverlayProps) {
  return <LensOverlaySession key={props.generatedImageUrl} {...props} />;
}
