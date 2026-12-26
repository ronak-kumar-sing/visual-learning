"use client";

import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowUpRight, Bookmark, CircleCheck, BookOpen, ChevronRight, CirclePlay } from "lucide-react";
import { type Group, type Topic } from "@/lib/system-design/topics";
import { lessonUrl, useLibrary, toggleSaved } from "@/hooks/useLibrary";
import { PathArtwork } from "./Diagrams";

export function accent(group: Group) {
  return { "--path-color": group.accentHex } as CSSProperties;
}

export function SaveLesson({ topic }: { topic: Topic }) {
  const saved = useLibrary().saved.includes(topic.slug);
  const label = saved ? "Remove from saved lessons" : "Save lesson";
  return (
    <button
      type="button"
      className="vl-icon vl-save"
      title={label}
      aria-label={`${label} — ${topic.title}`}
      aria-pressed={saved}
      onClick={() => toggleSaved(topic.slug)}
    >
      <Bookmark fill={saved ? "currentColor" : "none"} />
    </button>
  );
}

export function TopicCard({
  topic,
  group,
  index,
  compact = false,
}: {
  topic: Topic;
  group: Group;
  index?: number;
  compact?: boolean;
}) {
  const { completed, recent } = useLibrary();
  const done = completed.includes(topic.slug);
  const started = recent.includes(topic.slug);
  return (
    <div className={`vl-topic${compact ? " is-compact" : ""}`} style={accent(group)}>
      <Link href={lessonUrl(topic)} id={`topic-card-${topic.slug}`}>
        <span className="vl-topic-number">
          {done ? (
            <CircleCheck aria-label="Completed" className="vl-done" />
          ) : started || compact ? (
            <CirclePlay aria-label={started ? "In progress" : "Open lesson"} />
          ) : (
            String((index ?? 0) + 1).padStart(2, "0")
          )}
        </span>
        <span className="vl-topic-info">
          <strong>{topic.title}</strong>
          <span>{compact ? group.title : topic.oneLiner}</span>
        </span>
        <span className="vl-level">{topic.difficulty}</span>
        {!compact && <ChevronRight className="vl-forward" size={18} />}
      </Link>
      <SaveLesson topic={topic} />
    </div>
  );
}

export function GroupCard({ group, index }: { group: Group; index: number }) {
  const { completed } = useLibrary();
  const count = group.topics.filter((t) => completed.includes(t.slug)).length;
  return (
    <Link
      className="vl-path"
      style={accent(group)}
      href={`/system-design/${group.slug}`}
      id={`group-card-${group.slug}`}
    >
      <div className="vl-thumbnail">
        <PathArtwork slug={group.slug} />
      </div>
      <span className="vl-index">Path {String(index + 1).padStart(2, "0")}</span>
      <ArrowUpRight className="vl-path-open" size={20} aria-hidden="true" />
      <div className="vl-path-details">
        <h3>{group.title}</h3>
        <div className="vl-path-meta">
          <BookOpen size={15} /> {group.topics.length} lessons
          {!!count && (
            <span>
              <CircleCheck size={14} />
              {count} completed
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
