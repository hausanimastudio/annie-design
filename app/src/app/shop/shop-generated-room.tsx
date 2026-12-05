"use client";

import { useEffect, useState } from "react";
import type en from "@/messages/en.json";
import LensOverlay from "./lens-overlay";

type Strings = (typeof en)["shop"];
type SavedRoom = { dataUrl: string; generated: boolean };
const DEMO_ROOM_IMAGE = "/demo/indochine-living-room.png";
const DOWNLOAD_FILENAME = "annie-design-room.png";

export default function ShopGeneratedRoom({ strings: t }: { strings: Strings }) {
  const [room, setRoom] = useState<SavedRoom>({ dataUrl: DEMO_ROOM_IMAGE, generated: false });

  async function downloadRoomImage() {
    try {
      const response = await fetch(room.dataUrl);
      if (!response.ok) throw new Error("Could not fetch the room image for download.");
      const imageBlob = await response.blob();
      const objectUrl = URL.createObjectURL(imageBlob);
      const downloadLink = document.createElement("a");
      downloadLink.href = objectUrl;
      downloadLink.download = DOWNLOAD_FILENAME;
      document.body.appendChild(downloadLink);
      downloadLink.click();
      downloadLink.remove();
      window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
    } catch {
      // If a remote host blocks fetch with CORS, open the image directly so it
      // remains available for the browser's native save action.
      const fallbackLink = document.createElement("a");
      fallbackLink.href = room.dataUrl;
      fallbackLink.download = DOWNLOAD_FILENAME;
      fallbackLink.target = "_blank";
      fallbackLink.rel = "noopener noreferrer";
      document.body.appendChild(fallbackLink);
      fallbackLink.click();
      fallbackLink.remove();
    }
  }

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const saved = sessionStorage.getItem("annie-design:latest-room");
      if (!saved) return;
      try {
        const parsed = JSON.parse(saved) as Partial<SavedRoom>;
        if (typeof parsed.dataUrl === "string") setRoom({ dataUrl: parsed.dataUrl, generated: true });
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
      <LensOverlay
        generatedImageUrl={room.dataUrl}
        strings={t}
        canDownloadImage={room.generated}
        onDownloadImage={downloadRoomImage}
      />
    </section>
  );
}
