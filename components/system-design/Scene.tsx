"use client";

import { useState, useSyncExternalStore, type ReactNode } from "react";
import { InsidePreview } from "./InsidePreview";
import { Pause, Play } from "lucide-react";

const preference = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
  const media = window.matchMedia(preference);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

export function Scene({ children }: { children: ReactNode }) {
  const reduced = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(preference).matches,
    () => false,
  );
  const [playing, setPlaying] = useState<boolean>();
  const paused = playing === undefined ? reduced : !playing;
  const action = paused ? "Play network animation" : "Pause network animation";
  return (
    <div
      className="vl-scene"
      data-motion={playing === undefined ? "auto" : paused ? "paused" : "playing"}
    >
      {children}
      <InsidePreview />
      <button
        className="vl-icon vl-pause"
        onClick={() => setPlaying(paused)}
        aria-label={action}
        title={action}
      >
        {paused ? <Play size={15} fill="currentColor" /> : <Pause size={15} fill="currentColor" />}
      </button>
    </div>
  );
}
