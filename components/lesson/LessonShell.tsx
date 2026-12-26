"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { MotionConfig } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ChevronRight,
  Lightbulb,
  Maximize2,
  Minimize2,
  GripVertical,
} from "lucide-react";
import { getAdjacentTopics, type Topic, type Group } from "@/lib/system-design/topics";
import type { Lesson, LessonStep } from "@/lib/system-design/types";
import { useStepPlayer } from "@/hooks/useStepPlayer";
import { lessonUrl, recordStep, resumeStep, useLibrary } from "@/hooks/useLibrary";
import { Brand } from "@/components/system-design/Navigation";
import { SaveLesson } from "@/components/system-design/Cards";
import PseudocodePanel from "./PseudocodePanel";
import StatePanel from "./StatePanel";
import NarrationBar from "./NarrationBar";
import { internals } from "@/lib/system-design/internals";
import { ZoomCanvas } from "./ZoomCanvas";
import StepControls from "./StepControls";

interface LessonShellProps {
  topic: Topic;
  group: Group;
  lesson: Lesson;
  definition?: string;
  interviewPrep?: { question: string; answer: string }[];
  callout: ReactNode;
  visual: (step: LessonStep, stepIndex: number) => ReactNode;
}

function Splitter({
  side,
  width,
  onResize,
}: {
  side: "left" | "right";
  width: number;
  onResize: (size: number) => void;
}) {
  const min = side === "left" ? 258 : 280;
  const sign = side === "left" ? 1 : -1;
  const change = (size: number) => onResize(Math.max(min, Math.min(size, window.innerWidth * 0.41)));
  return (
    <div
      className="ls-grip"
      tabIndex={0}
      role="separator"
      aria-orientation="vertical"
      aria-label={side === "left" ? "Resize lesson notes" : "Resize step details"}
      aria-valuenow={width}
      aria-valuemin={min}
      aria-valuemax={1000}
      onPointerDown={(e) => e.currentTarget.setPointerCapture(e.pointerId)}
      onPointerMove={(e) => {
        if (e.currentTarget.hasPointerCapture(e.pointerId)) {
          change(side === "left" ? e.clientX : window.innerWidth - e.clientX);
        }
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
          e.preventDefault();
          change(width + (e.key === "ArrowLeft" ? -16 : 16) * sign);
        }
      }}
    >
      <GripVertical size={15} />
    </div>
  );
}

const tabs = ["Overview", "Definition", "Interview prep"] as const;

export default function LessonShell({
  topic,
  group,
  lesson,
  definition,
  interviewPrep,
  callout,
  visual,
}: LessonShellProps) {
  const sequences = internals[topic.slug];
  const { autoZoom } = useLibrary();
  const player = useStepPlayer(lesson.steps.length, autoZoom ? sequences.findIndex((item) => item.auto) : -1);
  const { currentStep, goToStep, zoomIn } = player;
  const step = lesson.steps[currentStep];
  const last = lesson.steps.length - 1;
  const previous = useRef<number | null>(null);
  const [tab, setTab] = useState<(typeof tabs)[number]>("Overview");
  const [left, setLeft] = useState(288);
  const [right, setRight] = useState(326);
  const [focused, setFocused] = useState(false);
  const { prev, next } = getAdjacentTopics(group.slug, topic.slug);
  const focusLabel = focused ? "Show lesson panels" : "Focus on diagram";

  useEffect(() => {
    if (previous.current === currentStep) return;
    const opening = previous.current === null;
    previous.current = currentStep;
    if (opening) {
      // An explicit link from a preview takes priority over saved progress.
      const fragment = /^#inside-(\d+)$/.exec(window.location.hash);
      const target = fragment ? Number(fragment[1]) - 1 : -1;
      if (target >= 0 && target <= last) {
        zoomIn(target, false);
        if (target !== currentStep) return;
      } else {
        const saved = resumeStep(topic.slug, last);
        if (saved > 0) {
          goToStep(saved);
          return;
        }
      }
    }
    recordStep(topic.slug, currentStep, last);
  }, [topic.slug, currentStep, goToStep, last, zoomIn]);

  return (
    <MotionConfig reducedMotion="user">
      <div
        className="ls-shell"
        data-focus={focused}
        style={
          {
            "--path-color": group.accentHex,
            "--notes": `${left}px`,
            "--details": `${right}px`,
          } as CSSProperties
        }
        onKeyDown={(e) => {
          if (e.key === "Escape" && !player.inside) setFocused(false);
        }}
      >
        <header className="ls-top">
          <Brand />
          <span className="ls-separator" />
          <Link className="ls-breadcrumb" href={`/system-design/${group.slug}`}>
            <ArrowLeft size={16} />
            <span className="ls-long">{group.title}</span>
            <span className="ls-short">Back to path</span>
          </Link>
          <ChevronRight size={14} className="ls-crumb-arrow" />
          <h1>{topic.title}</h1>
          <div className="ls-tools">
            <SaveLesson topic={topic} />
            <button
              className="vl-icon"
              onClick={() => setFocused(!focused)}
              aria-label={focusLabel}
              title={focusLabel}
            >
              {focused ? <Minimize2 /> : <Maximize2 />}
            </button>
            <span className="ls-separator" />
            {prev && (
              <Link
                className="vl-icon"
                aria-label="Previous lesson"
                title={prev.title}
                href={lessonUrl(prev)}
              >
                <ArrowLeft />
              </Link>
            )}
            <Link
              className="ls-next"
              href={next ? lessonUrl(next) : "/system-design"}
              aria-label={next ? "Next lesson" : "All learning paths"}
              title={next?.title ?? "All learning paths"}
            >
              <span>{next ? "Next lesson" : "All paths"}</span>
              <ArrowRight size={17} />
            </Link>
          </div>
        </header>

        <div className="ls-body">
          <aside className="ls-notes" aria-label="Lesson notes">
            <div className="ls-brief">
              <div className="ls-eyeline">
                Lesson {group.topics.findIndex((t) => t.slug === topic.slug) + 1} of{" "}
                {group.topics.length}
                <span>{topic.difficulty}</span>
              </div>
              <h2>{topic.title}</h2>
            </div>
            <div className="ls-tabs" role="group" aria-label="Lesson sections">
              {tabs.map((t) => (
                <button key={t} aria-pressed={tab === t} onClick={() => setTab(t)}>
                  {t}
                </button>
              ))}
            </div>
            <div className="ls-copy">
              {tab === "Overview" ? (
                <>
                  <p>{topic.oneLiner}</p>
                  <div className="ls-callout">
                    <h3>
                      <Lightbulb size={16} />
                      Why it matters
                    </h3>
                    {callout}
                  </div>
                </>
              ) : tab === "Definition" ? (
                <p>{definition || topic.oneLiner}</p>
              ) : (
                interviewPrep?.map(({ question, answer }, index) => (
                  <details key={question} open={index === 0}>
                    <summary>{question}</summary>
                    <p>{answer}</p>
                  </details>
                ))
              )}
            </div>
          </aside>
          <Splitter side="left" width={left} onResize={setLeft} />
          <section className="ls-center" aria-label="Lesson player">
            <ZoomCanvas player={player} sequence={sequences[currentStep]}>
              {visual(step, currentStep)}
            </ZoomCanvas>
            <NarrationBar text={step.narration} stepKey={currentStep} />
          </section>
          <Splitter side="right" width={right} onResize={setRight} />
          <aside className="ls-detail" tabIndex={0} aria-label="Step details">
            <PseudocodePanel
              lines={lesson.pseudocode}
              activeLine={step.activeLine}
              accentHex={group.accentHex}
            />
            <StatePanel state={step.state} />
          </aside>
        </div>

        <StepControls
          currentStep={currentStep}
          totalSteps={lesson.steps.length}
          isPlaying={player.isPlaying}
          speed={player.speed}
          accentHex={group.accentHex}
          onPlay={player.play}
          onPause={player.pause}
          onNext={player.next}
          onPrev={player.prev}
          onReset={player.reset}
          onSetSpeed={player.setSpeed}
          onGoToStep={goToStep}
        />
      </div>
    </MotionConfig>
  );
}
