"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Bookmark, ChartNoAxesColumn, Compass, Search, X } from "lucide-react";
import { GROUPS, TOPICS, getGroup } from "@/lib/system-design/topics";
import { useLibrary } from "@/hooks/useLibrary";
import { TopicCard } from "./Cards";

export function Brand() {
  return (
    <Link className="vl-brand" href="/system-design" aria-label="Visual Learning home">
      <svg width="36" height="38" viewBox="0 0 36 38" aria-hidden="true" fill="currentColor">
        <path d="M2 26 18 35 34 26V30L18 39 2 30Z" transform="translate(0 -3)" opacity=".55" />
        <path d="M2 18 18 27 34 18V22L18 31 2 22Z" transform="translate(0 -2)" opacity=".82" />
        <path fillRule="evenodd" d="M1 11 18 1 35 11 18 21ZM12 11 18 14.5 24 11 18 7.5Z" />
      </svg>
      <span>Visual Learning</span>
    </Link>
  );
}

type Panel = "Search" | "Saved" | "Progress";

export function Navigation({ home = false }: { home?: boolean }) {
  const [panel, setPanel] = useState<Panel>("Search");
  const [query, setQuery] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);
  const library = useLibrary();
  const count = library.completed.length;

  function open(target: Panel) {
    setPanel(target);
    setQuery("");
    dialog.current?.showModal();
    requestAnimationFrame(() => {
      if (target === "Search") dialog.current?.querySelector("input")?.focus();
      dialog.current?.querySelector(".vl-results")?.scrollTo(0, 0);
    });
  }

  useEffect(() => {
    const handle = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        open("Search");
      }
    };
    window.addEventListener("keydown", handle);
    return () => window.removeEventListener("keydown", handle);
  }, []);

  const order = panel === "Saved" ? library.saved : library.recent;
  const needle = query.trim().toLowerCase();
  const matches =
    panel === "Search"
      ? GROUPS.flatMap((group) =>
          group.topics.filter((topic) =>
            [topic.title, topic.oneLiner, group.title, topic.difficulty]
              .join(" ")
              .toLowerCase()
              .includes(needle),
          ),
        )
      : order.flatMap((slug) => TOPICS.filter((topic) => topic.slug === slug));

  return (
    <header className="vl-header">
      <div className="vl-wrap vl-nav">
        <Brand />
        <nav aria-label="Main">
          <Link aria-current={home ? "page" : undefined} href="/system-design" aria-label="Explore">
            <Compass /> <span>Explore</span>
          </Link>
          <button onClick={() => open("Saved")} aria-label="Saved lessons">
            <Bookmark /> <span>Saved</span>
          </button>
          <button onClick={() => open("Progress")} aria-label="My progress">
            <ChartNoAxesColumn /> <span>Progress</span>
          </button>
        </nav>
        <button className="vl-search" onClick={() => open("Search")} aria-label="Search lessons">
          <Search /> <span>Search lessons...</span>
          <kbd>⌘ K</kbd>
        </button>
        <a
          className="vl-source"
          href="https://github.com/ronak-kumar-sing/visual-learning"
          aria-label="View project on GitHub"
          title="View on GitHub"
          target="_blank"
          rel="noreferrer"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 .7a11.6 11.6 0 0 0-3.66 22.6c.58.1.8-.25.8-.56v-2c-3.26.71-3.94-1.37-3.94-1.37-.53-1.36-1.3-1.72-1.3-1.72-1.06-.72.08-.71.08-.71 1.17.08 1.8 1.21 1.8 1.21 1.04 1.8 2.73 1.28 3.4.98.1-.76.4-1.28.74-1.58-2.6-.3-5.32-1.3-5.32-5.76 0-1.28.46-2.32 1.2-3.13-.12-.3-.52-1.49.12-3.1 0 0 .98-.31 3.2 1.2a11.4 11.4 0 0 1 5.84 0c2.23-1.51 3.2-1.2 3.2-1.2.64 1.61.24 2.8.12 3.1.75.81 1.2 1.85 1.2 3.13 0 4.48-2.74 5.46-5.34 5.75.43.37.8 1.08.8 2.18v3.02c0 .31.21.67.8.56A11.6 11.6 0 0 0 12 .7Z" />
          </svg>
        </a>
      </div>
      <dialog
        ref={dialog}
        className="vl-dialog"
        aria-labelledby="vl-panel-title"
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
      >
        <div>
          <div className="vl-panel-top">
            <h2 id="vl-panel-title">
              {panel === "Search"
                ? "Search lessons"
                : panel === "Saved"
                  ? "Saved lessons"
                  : "My progress"}
            </h2>
            <button aria-label="Close" className="vl-icon" onClick={() => dialog.current?.close()}>
              <X />
            </button>
          </div>
          {panel === "Search" && (
            <label className="vl-query">
              <Search />
              <input
                type="search"
                placeholder="Search by lesson, path or level"
                aria-label="Find a lesson"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter")
                    dialog.current?.querySelector<HTMLAnchorElement>(".vl-results a")?.click();
                }}
              />
            </label>
          )}
          {panel === "Progress" && (
            <div className="vl-summary">
              <strong>
                {count} of {TOPICS.length} lessons completed
              </strong>
              <progress aria-label="Course progress" value={count} max={TOPICS.length} />
              <p>Finish the last step to complete a lesson. Your progress stays in this browser.</p>
            </div>
          )}
          <div className="vl-results">
            {matches.map((topic) => (
              <TopicCard key={topic.slug} topic={topic} group={getGroup(topic.group)!} compact />
            ))}
            {!matches.length && (
              <p role="status">
                {panel === "Search"
                  ? "No matching lessons. Try a topic like DNS or caching."
                  : panel === "Saved"
                    ? "Use the bookmark on a lesson to save it here."
                    : "Your recent lessons will appear here."}
              </p>
            )}
          </div>
        </div>
      </dialog>
    </header>
  );
}
