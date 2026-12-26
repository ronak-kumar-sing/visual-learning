"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, Play } from "lucide-react";
import { GROUPS, type Group } from "@/lib/system-design/topics";
import { lessonUrl, nextLesson, useLibrary } from "@/hooks/useLibrary";
import { TopicCard, accent } from "./Cards";
import { InsidePreview } from "./InsidePreview";
import { PathArtwork } from "./Diagrams";

export function PathOverview({ group }: { group: Group }) {
  const library = useLibrary();
  const idx = GROUPS.findIndex((item) => item.slug === group.slug);
  const prev = GROUPS[idx - 1];
  const next = GROUPS[idx + 1];
  const done = group.topics.filter((topic) => library.completed.includes(topic.slug)).length;
  const started = group.topics.some((topic) => library.recent.includes(topic.slug));

  return (
    <main className="vl-wrap" style={accent(group)}>
      <Link href="/system-design" className="vl-back">
        <ArrowLeft size={16} />
        All learning paths
      </Link>
      <div className="vl-path-hero">
        <div>
          <h1>{group.title}</h1>
          <p>
            Path {idx + 1} of {GROUPS.length} · {done} of {group.topics.length} lessons completed
          </p>
          <div className="vl-path-actions">
            <Link className="vl-button vl-primary" href={lessonUrl(nextLesson(library, group.topics))}>
              <Play fill="currentColor" size={15} />
              {done === group.topics.length ? "Review path" : started ? "Continue path" : "Start path"}
            </Link>
            <InsidePreview topics={group.topics} />
          </div>
        </div>
        <div className="vl-thumbnail">
          <PathArtwork slug={group.slug} />
        </div>
      </div>
      <section className="vl-topic-list" aria-label="Lessons">
        {group.topics.map((topic, i) => (
          <TopicCard key={topic.slug} topic={topic} group={group} index={i} />
        ))}
      </section>
      <nav className="vl-adjacent" aria-label="More paths">
        {prev && (
          <Link href={`/system-design/${prev.slug}`}>
            <ArrowLeft size={16} />
            {prev.title}
          </Link>
        )}
        {next && (
          <Link className="vl-next" href={`/system-design/${next.slug}`}>
            {next.title}
            <ArrowRight size={16} />
          </Link>
        )}
      </nav>
    </main>
  );
}
