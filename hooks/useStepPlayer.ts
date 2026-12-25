"use client";

import { useCallback, useEffect, useState } from "react";

export type Speed = 0.5 | 1 | 2 | 4;

const SPEED_MS: Record<Speed, number> = {
  0.5: 3000,
  1: 1500,
  2: 750,
  4: 375,
};

export interface UseStepPlayerReturn {
  currentStep: number;
  isPlaying: boolean;
  speed: Speed;
  play: () => void;
  pause: () => void;
  next: () => void;
  prev: () => void;
  reset: () => void;
  setSpeed: (s: Speed) => void;
  goToStep: (n: number) => void;
}

export function useStepPlayer(totalSteps: number): UseStepPlayerReturn {
  const lastStep = totalSteps - 1;
  const [storedStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeedState] = useState<Speed>(1);
  // Derived, so a shorter lesson can never leave the player out of range.
  const currentStep = Math.min(storedStep, lastStep);

  // Pressing Play on the last step replays the lesson from the start.
  const play = useCallback(() => {
    setCurrentStep((s) => (s >= lastStep ? 0 : s));
    setIsPlaying(true);
  }, [lastStep]);
  const pause = useCallback(() => setIsPlaying(false), []);

  const next = useCallback(
    () => setCurrentStep((s) => Math.min(s + 1, lastStep)),
    [lastStep],
  );

  const prev = useCallback(
    () => setCurrentStep((s) => Math.max(s - 1, 0)),
    [],
  );

  const reset = useCallback(() => {
    setIsPlaying(false);
    setCurrentStep(0);
  }, []);

  const setSpeed = useCallback((s: Speed) => setSpeedState(s), []);

  const goToStep = useCallback(
    (n: number) =>
      setCurrentStep(Math.max(0, Math.min(Math.floor(n), lastStep))),
    [lastStep],
  );

  // Auto-advance. Each step gets its own timer, so a manual jump restarts the wait.
  useEffect(() => {
    if (!isPlaying) return;

    const timer = setTimeout(
      () => {
        const nextStep = Math.min(currentStep + 1, lastStep);
        setCurrentStep(nextStep);
        if (nextStep === lastStep) setIsPlaying(false);
      },
      // Already at the end (the reader jumped there): stop straight away.
      currentStep === lastStep ? 0 : SPEED_MS[speed],
    );

    return () => clearTimeout(timer);
  }, [isPlaying, currentStep, speed, lastStep]);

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
    goToStep,
  };
}
