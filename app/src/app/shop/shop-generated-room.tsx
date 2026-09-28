"use client";

import { useEffect, useState } from "react";
import type en from "@/messages/en.json";
import LensOverlay from "./lens-overlay";

type Strings = (typeof en)["shop"];
type SavedRoom = { dataUrl: string };
const DEMO_ROOM_IMAGE = "/demo/indochine-living-room.png";

export default function ShopGeneratedRoom({ strings: t }: { strings: Strings }) {
  const [room, setRoom] = useState<SavedRoom>({ dataUrl: DEMO_ROOM_IMAGE });

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const saved = sessionStorage.getItem("annie-design:latest-room");
      if (!saved) return;
      try {
        const parsed = JSON.parse(saved) as Partial<SavedRoom>;
        if (typeof parsed.dataUrl === "string") setRoom({ dataUrl: parsed.dataUrl });
      } catch {
        sessionStorage.removeItem("annie-design:latest-room");
      }
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <section className="py-10 md:py-14">
      <div className="mb-8 max-w-2xl">
        <p className="mb-3 text-xs font-medium uppercase tracking-[0.14em] text-accent">{t.eyebrow}</p>
        <h1 className="mb-4 font-display text-4xl font-semibold leading-[1.05] text-ink md:text-5xl">{t.title}</h1>
        <p className="text-base leading-relaxed text-body md:text-lg">{t.lead}</p>
      </div>
      <LensOverlay generatedImageUrl={room.dataUrl} strings={t} />
    </section>
  );
}
