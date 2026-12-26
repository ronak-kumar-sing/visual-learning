"use client";

import { useCallback, useEffect, useState } from "react";

export type Speed = 0.5 | 1 | 2 | 4;

const SPEED_MS: Record<Speed, number> = { 0.5: 3000, 1: 1500, 2: 750, 4: 375 };

type Position = {
  step: number;
  part: number;
  view: "diagram" | "manual" | "auto";
  dismissed: boolean;
  playing: boolean;
};
const start: Position = { step: 0, part: 0, view: "diagram", dismissed: false, playing: false };

export type UseStepPlayerReturn = ReturnType<typeof useStepPlayer>;

/** A single clock controls the outer diagram and its three internal operations. */
export function useStepPlayer(totalSteps: number, autoStep = -1) {
  const lastStep = totalSteps - 1;
  const [position, setPosition] = useState(start);
  const [speed, setSpeed] = useState<Speed>(1);
  const { part, view, playing: isPlaying, dismissed } = position;
  const currentStep = Math.min(position.step, lastStep);
  const inside = view !== "diagram";
  const reveal = currentStep === autoStep && !dismissed;

  const play = useCallback(() => {
    setPosition((p) => {
      if (p.view === "manual") return { ...p, part: p.part === 2 ? 0 : p.part, playing: true };
      if (p.view === "diagram" && p.step >= lastStep) return { ...start, playing: true };
      return { ...p, playing: true };
    });
  }, [lastStep]);
  const pause = useCallback(() => setPosition((p) => ({ ...p, playing: false })), []);
  const reset = useCallback(() => setPosition(start), []);
  const move = useCallback(
    (target: number | ((s: number) => number)) => {
      setPosition((p) => {
        const n = typeof target === "number" ? target : target(p.step);
        const step = Math.max(0, Math.min(Math.floor(n), lastStep));
        if (p.step === step) return p;
        return { ...start, step, view: p.view === "manual" ? "manual" : "diagram", playing: p.playing };
      });
    },
    [lastStep],
  );
  const next = useCallback(() => move((n) => n + 1), [move]);
  const prev = useCallback(() => move((n) => n - 1), [move]);
  const zoomIn = useCallback(
    (step: number, animate: boolean) => {
      setPosition({
        ...start,
        step: Math.min(lastStep, Math.max(0, step)),
        view: "manual",
        playing: animate,
      });
    },
    [lastStep],
  );
  const zoomOut = useCallback(() => {
    setPosition((p) => ({
      ...start,
      step: p.step,
      dismissed: true,
      playing: p.view === "auto" && p.playing,
    }));
  }, []);
  const selectPart = useCallback((part: number) => {
    setPosition((p) => ({ ...p, part, playing: false, view: "manual" }));
  }, []);

  useEffect(() => {
    if (!isPlaying) return;
    const atEnd = currentStep === lastStep;
    const delay = inside ? SPEED_MS[speed] * 2 : atEnd && !reveal ? 0 : SPEED_MS[speed];
    const timer = setTimeout(() => {
      if (!inside && reveal) {
        setPosition({ ...position, view: "auto" });
      } else if (inside && part < 2) {
        // A manual inspection stays on the selected lesson step.
        setPosition({ ...position, part: part + 1, playing: view === "auto" || part !== 1 });
      } else if (view === "manual") {
        pause();
      } else {
        const step = Math.min(lastStep, currentStep + 1);
        const playing = !atEnd && (step < lastStep || step === autoStep);
        setPosition({ ...start, step, playing });
      }
    }, delay);
    return () => clearTimeout(timer);
  }, [position, isPlaying, currentStep, speed, lastStep, inside, part, view, reveal, autoStep, pause]);

  return {
    currentStep,
    isPlaying,
    speed,
    play,
    pause,
    next,
    prev,
    reset,
    setSpeed,
    goToStep: move,
    inside,
    part,
    guided: view === "auto",
    autoZoom: autoStep >= 0,
    zoomIn,
    zoomOut,
    selectPart,
  };
}
