"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { ArrowRight, X, ZoomIn } from "lucide-react";
import { CutawayView } from "@/components/lesson/CutawayView";
import { getGroup, TOPICS, type Topic } from "@/lib/system-design/topics";
import { internals } from "@/lib/system-design/internals";
import { lessonUrl } from "@/hooks/useLibrary";
import { useStepPlayer } from "@/hooks/useStepPlayer";
import { accent } from "./Cards";

const featured = (topic: Topic) => internals[topic.slug].findIndex((step) => step.auto);

export function InsidePreview({ topics = TOPICS }: { topics?: Topic[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const reduced = useReducedMotion();
  const [topic, setTopic] = useState(topics[0]);
  const [step, setStep] = useState(() => featured(topics[0]));
  const sequences = internals[topic.slug];
  const player = useStepPlayer(3);

  function preview(next: Topic, index = featured(next)) {
    setTopic(next);
    setStep(index);
    player.reset();
    player.setSpeed(0.5);
    if (!reduced) player.play();
  }

  return (
    <>
      <button
        className="vl-inspect"
        aria-haspopup="dialog"
        onClick={() => {
          preview(topic, step);
          dialog.current?.showModal();
        }}
      >
        <ZoomIn size={16} />
        Zoom inside
      </button>
      <dialog
        ref={dialog}
        aria-label="Inside a lesson"
        className="op-dialog"
        style={accent(getGroup(topic.group)!)}
        onClose={player.reset}
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
      >
        <div>
          <header>
            <select
              aria-label="Preview lesson"
              value={topic.slug}
              onChange={(e) => preview(topics[e.target.selectedIndex])}
            >
              {topics.map((t) => (
                <option value={t.slug} key={t.slug}>
                  {t.title}
                </option>
              ))}
            </select>
            <button className="vl-icon" aria-label="Close preview" onClick={() => dialog.current?.close()}>
              <X />
            </button>
          </header>
          <CutawayView
            sequence={sequences[step]}
            part={player.currentStep}
            playing={player.isPlaying}
            onSelect={(n) => {
              player.pause();
              player.goToStep(n);
            }}
            onToggle={player.isPlaying ? player.pause : player.play}
          />
          <footer>
            <select
              aria-label="Preview step"
              value={step}
              onChange={(e) => preview(topic, Number(e.target.value))}
            >
              {sequences.map((s, i) => (
                <option key={i} value={i}>
                  Step {i + 1} · {s.component}
                </option>
              ))}
            </select>
            <Link href={`${lessonUrl(topic)}#inside-${step + 1}`}>
              Open lesson
              <ArrowRight size={15} />
            </Link>
          </footer>
        </div>
      </dialog>
    </>
  );
}
