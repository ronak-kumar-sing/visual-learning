"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type ReactNode } from "react";
import { LayoutGrid, List, Play, Shuffle } from "lucide-react";
import { GROUPS, TOPICS } from "@/lib/system-design/topics";
import { lessonUrl, nextLesson, useLibrary } from "@/hooks/useLibrary";
import { GroupCard } from "./Cards";

export function Library({ illustration }: { illustration: ReactNode }) {
  const [list, setList] = useState(false);
  const library = useLibrary();
  const router = useRouter();
  return (
    <main className="vl-wrap">
      <section className="vl-hero">
        <div className="vl-intro">
          <h1>
            System Design
            <br />
            <span>Visualized.</span>
          </h1>
          <p>See how modern systems work through {TOPICS.length} interactive, step-by-step lessons.</p>
          <div className="vl-actions">
            <Link href={lessonUrl(nextLesson(library))} className="vl-button vl-primary">
              <Play fill="currentColor" size={16} />
              {library.recent.length ? "Continue learning" : "Start learning"}
            </Link>
            <button
              className="vl-button"
              onClick={() => {
                router.push(lessonUrl(TOPICS[Math.floor(Math.random() * TOPICS.length)]));
              }}
            >
              <Shuffle size={17} />
              Random lesson
            </button>
          </div>
        </div>
        {illustration}
      </section>
      <section className="vl-paths" aria-labelledby="path-heading">
        <div className="vl-section-bar">
          <h2 id="path-heading">Learning paths</h2>
          <div className="vl-views" role="group" aria-label="View">
            <button aria-label="Grid view" aria-pressed={!list} onClick={() => setList(false)}>
              <LayoutGrid />
              <span>Grid</span>
            </button>
            <button aria-label="List view" aria-pressed={list} onClick={() => setList(true)}>
              <List />
              <span>List</span>
            </button>
          </div>
        </div>
        <div className={list ? "vl-path-list" : "vl-grid"}>
          {GROUPS.map((group, index) => (
            <GroupCard key={group.slug} group={group} index={index} />
          ))}
        </div>
      </section>
    </main>
  );
}
