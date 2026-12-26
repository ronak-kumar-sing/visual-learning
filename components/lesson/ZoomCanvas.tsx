"use client";

import { useEffect, useLayoutEffect, useRef, type ReactNode } from "react";
import { useReducedMotion } from "framer-motion";
import { ZoomIn, ZoomOut } from "lucide-react";
import type { UseStepPlayerReturn } from "@/hooks/useStepPlayer";
import type { Cutaway } from "@/lib/system-design/internals/types";
import { setAutoZoom } from "@/hooks/useLibrary";
import { CutawayView } from "./CutawayView";

interface Props {
  player: UseStepPlayerReturn;
  sequence: Cutaway;
  children: ReactNode;
}

export function ZoomCanvas({ player, sequence, children }: Props) {
  const canvas = useRef<HTMLElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const reduced = useReducedMotion();
  const { currentStep, inside, zoomIn, zoomOut } = player;

  function inspect() {
    const selected = canvas.current?.querySelector<HTMLElement>("[data-inspect-step][aria-pressed=true]");
    zoomIn(Number(selected?.dataset.inspectStep ?? currentStep), !reduced);
  }

  // Aim the transition at the active device, or the centre of a schematic.
  useLayoutEffect(() => {
    const el = canvas.current;
    if (!el || !inside) return;
    const target = el.querySelector("[data-zoom-origin=true], [aria-current=step]")?.getBoundingClientRect();
    const box = el.getBoundingClientRect();
    const origin = target
      ? `${target.x + target.width / 2 - box.x}px ${target.y + target.height / 2 - box.y}px`
      : "center";
    el.style.setProperty("--zoom-origin", origin);
  }, [inside]);

  useEffect(() => {
    if (!inside) return;
    function close(event: KeyboardEvent) {
      if (event.key !== "Escape" || event.defaultPrevented) return;
      zoomOut();
      trigger.current?.focus({ preventScroll: true });
    }
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [inside, zoomOut]);

  return (
    <>
      <div className="ls-zoom-bar">
        <button
          className="ls-zoom-trigger"
          ref={trigger}
          onClick={inside ? zoomOut : inspect}
          aria-expanded={inside}
          title={inside ? "Back to diagram (Esc)" : "Inspect the current step or selected device"}
        >
          {inside ? (
            <>
              <ZoomOut size={16} />
              Back to diagram
            </>
          ) : (
            <>
              <ZoomIn size={16} />
              Zoom inside
            </>
          )}
        </button>
        <button
          role="switch"
          aria-checked={player.autoZoom}
          className="ls-auto"
          title="Show the key operation during lesson playback"
          onClick={() => {
            if (player.guided) zoomOut();
            setAutoZoom(!player.autoZoom);
          }}
        >
          Auto zoom
          <span aria-hidden="true" />
        </button>
      </div>
      <main ref={canvas} className="ls-canvas @container" data-inside={inside}>
        <div className="ls-original" inert={inside} aria-hidden={inside}>
          {children}
        </div>
        {inside && (
          <CutawayView
            sequence={sequence}
            part={player.part}
            playing={player.isPlaying}
            onSelect={player.selectPart}
            onToggle={player.isPlaying ? player.pause : player.play}
          />
        )}
      </main>
    </>
  );
}
