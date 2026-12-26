"use client";

import { ChevronLeft, ChevronRight, Pause, Play, RotateCcw } from "lucide-react";
import type { Cutaway } from "@/lib/system-design/internals/types";
import { OperationArt } from "./OperationArt";

interface Props {
  sequence: Cutaway;
  part: number;
  playing: boolean;
  onSelect: (part: number) => void;
  onToggle: () => void;
}

export function CutawayView({ sequence, part, playing, onSelect, onToggle }: Props) {
  const { component, stages } = sequence;
  const last = part === stages.length - 1;
  const action = playing ? "Pause operations" : last ? "Replay operations" : "Play operations";
  return (
    <section className="op-view" aria-label={`Inside ${component}`} data-playing={playing}>
      <div className="op-stack">
        <h2>Inside {component}</h2>
        <div className="op-row" role="group" aria-label="Operations">
          {stages.map(([kind, label, value], i) => (
            <button
              key={i}
              aria-pressed={part === i}
              className="op-stage"
              data-done={part > i}
              onClick={() => onSelect(i)}
            >
              <span className="op-art">
                {i > 0 && (
                  <span aria-hidden="true" className="op-connector">
                    <i />
                  </span>
                )}
                <OperationArt kind={kind} />
              </span>
              <strong>{label}</strong>
              <code>{value}</code>
            </button>
          ))}
        </div>
        <div className="op-note">
          <div className="op-head">
            <span>Operation {part + 1} / 3</span>
            <div role="group" aria-label="Operation controls">
              <button
                className="vl-icon"
                aria-label="Previous operation"
                disabled={!part}
                onClick={() => onSelect(part - 1)}
              >
                <ChevronLeft />
              </button>
              <button className="vl-icon" aria-label={action} title={action} onClick={onToggle}>
                {playing ? (
                  <Pause fill="currentColor" />
                ) : last ? (
                  <RotateCcw />
                ) : (
                  <Play fill="currentColor" />
                )}
              </button>
              <button
                className="vl-icon"
                aria-label="Next operation"
                disabled={last}
                onClick={() => onSelect(part + 1)}
              >
                <ChevronRight />
              </button>
            </div>
          </div>
          <div role="status" aria-atomic="true">
            <span className="sr-only">
              {stages[part][1]} · {stages[part][2]}.{" "}
            </span>
            <p key={part}>{stages[part][3]}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
