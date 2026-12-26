"use client";

import { useEffect } from "react";
import { Pause, Play, RotateCcw, StepBack, StepForward } from "lucide-react";
import type { Speed } from "@/hooks/useStepPlayer";

interface StepControlsProps {
  currentStep: number;
  totalSteps: number;
  isPlaying: boolean;
  speed: Speed;
  accentHex: string;
  onPlay: () => void;
  onPause: () => void;
  onNext: () => void;
  onPrev: () => void;
  onReset: () => void;
  onSetSpeed: (s: Speed) => void;
  onGoToStep: (n: number) => void;
}

const SPEEDS: Speed[] = [0.5, 1, 2, 4];

export default function StepControls({
  currentStep,
  totalSteps,
  isPlaying,
  speed,
  accentHex,
  onPlay,
  onPause,
  onNext,
  onPrev,
  onReset,
  onSetSpeed,
  onGoToStep,
}: StepControlsProps) {
  const last = totalSteps - 1;
  const fill = `${(currentStep / last) * 100}%`;
  const toggle = isPlaying ? onPause : onPlay;
  const title = isPlaying ? "Pause" : currentStep === last ? "Replay" : "Play";

  useEffect(() => {
    const key = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey)
        return;
      const target = event.target;
      if (
        target instanceof Element &&
        target.closest("input,textarea,select,summary,[contenteditable],[role=slider],[role=separator]")
      )
        return;
      if (event.key === "ArrowRight") onNext();
      else if (event.key === "ArrowLeft") onPrev();
      else if (
        event.code === "Space" &&
        !(target instanceof Element && target.closest("button,a,[role=button]"))
      ) {
        if (!event.repeat) toggle();
      } else return;
      event.preventDefault();
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [onPrev, onNext, toggle]);

  return (
    <footer className="ls-controls" aria-label="Lesson controls">
      <div className="ls-transport">
        <button
          id="step-control-reset"
          className="vl-icon"
          aria-label="Reset to first step"
          title="Restart"
          onClick={onReset}
        >
          <RotateCcw />
        </button>
        <button
          id="step-control-prev"
          className="vl-icon"
          aria-label="Previous step"
          title="Previous step (←)"
          disabled={currentStep === 0}
          onClick={onPrev}
        >
          <StepBack fill="currentColor" />
        </button>
        <button
          id="step-control-playpause"
          className="vl-icon ls-play"
          aria-label={isPlaying ? "Pause" : "Play"}
          title={`${title} (Space)`}
          onClick={toggle}
        >
          {isPlaying ? <Pause fill="currentColor" /> : <Play fill="currentColor" />}
        </button>
        <button
          id="step-control-next"
          className="vl-icon"
          aria-label="Next step"
          title="Next step (→)"
          disabled={currentStep === last}
          onClick={onNext}
        >
          <StepForward fill="currentColor" />
        </button>
      </div>
      <span className="ls-count">
        Step <strong>{currentStep + 1}</strong> / {totalSteps}
      </span>
      <input
        className="ls-progress"
        type="range"
        min={1}
        max={totalSteps}
        aria-label="Lesson progress"
        aria-valuetext={`Step ${currentStep + 1} of ${totalSteps}`}
        value={currentStep + 1}
        onChange={(event) => onGoToStep(event.target.valueAsNumber - 1)}
        style={{
          backgroundImage: `linear-gradient(to right, ${accentHex} ${fill}, var(--sd-surface-3) ${fill})`,
        }}
      />
      <div className="ls-speeds" role="group" aria-label="Playback speed">
        {SPEEDS.map((s) => (
          <button
            key={s}
            id={`speed-${s}x`}
            aria-label={`${s}x speed`}
            aria-pressed={speed === s}
            onClick={() => onSetSpeed(s)}
          >
            {s}×
          </button>
        ))}
      </div>
    </footer>
  );
}
