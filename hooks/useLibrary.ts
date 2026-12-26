"use client";

import { useSyncExternalStore } from "react";
import { TOPICS_ORDERED, type Topic } from "@/lib/system-design/topics";

type LibraryState = {
  autoZoom: boolean;
  saved: string[];
  completed: string[];
  steps: Record<string, number>;
  recent: string[];
};

const KEY = "visual-learning:library:v1";
const EMPTY: LibraryState = { autoZoom: true, saved: [], completed: [], steps: {}, recent: [] };
const valid = new Set(TOPICS_ORDERED.map((topic) => topic.slug));
let snapshot = EMPTY;
let cached: string | null = null;
let memoryOnly = false;
const subscribers = new Set<() => void>();

function read() {
  if (memoryOnly) return snapshot;
  try {
    const data = window.localStorage.getItem(KEY);
    if (data === cached) return snapshot;
    cached = data;
    const state = data && JSON.parse(data);
    if (!state) {
      snapshot = EMPTY;
      return snapshot;
    }
    const slugs = (list: unknown) =>
      Array.isArray(list) ? [...new Set<string>(list.filter((slug) => valid.has(slug)))] : [];
    const steps: Record<string, number> = {};
    for (const slug of valid) {
      const step = state.steps?.[slug];
      if (Number.isInteger(step) && step >= 0) steps[slug] = step;
    }
    snapshot = {
      steps,
      autoZoom: state.autoZoom !== false,
      saved: slugs(state.saved),
      recent: slugs(state.recent),
      completed: slugs(state.completed),
    };
  } catch {
    snapshot = EMPTY;
  }
  return snapshot;
}

function notify() {
  subscribers.forEach((listener) => listener());
}
function onStorage(event: StorageEvent) {
  if (event.key === KEY || !event.key) notify();
}
function subscribe(listener: () => void) {
  subscribers.add(listener);
  if (subscribers.size === 1) window.addEventListener("storage", onStorage);
  return () => {
    subscribers.delete(listener);
    if (!subscribers.size) window.removeEventListener("storage", onStorage);
  };
}

function update(state: LibraryState) {
  snapshot = state;
  try {
    cached = JSON.stringify(snapshot);
    window.localStorage.setItem(KEY, cached);
  } catch {
    // Private browsing can disable storage. Keep this tab usable.
    memoryOnly = true;
  }
  notify();
}

export function useLibrary() {
  return useSyncExternalStore(subscribe, read, () => EMPTY);
}

export function setAutoZoom(autoZoom: boolean) {
  update({ ...read(), autoZoom });
}

export function toggleSaved(slug: string) {
  const state = read();
  const saved = state.saved.includes(slug)
    ? state.saved.filter((s) => s !== slug)
    : [slug, ...state.saved];
  update({ ...state, saved });
}

export function recordStep(slug: string, step: number, last: number) {
  const state = read();
  const complete = step === last && !state.completed.includes(slug);
  if (!complete && state.steps[slug] === step && state.recent[0] === slug) return;
  update({
    ...state,
    recent: [slug, ...state.recent.filter((s) => s !== slug)],
    steps: { ...state.steps, [slug]: step },
    completed: complete ? [...state.completed, slug] : state.completed,
  });
}

export function nextLesson(state: LibraryState, topics: Topic[] = TOPICS_ORDERED) {
  const unfinished = topics.filter((topic) => !state.completed.includes(topic.slug));
  const resume = state.recent.find((slug) => unfinished.some((t) => t.slug === slug));
  return unfinished.find((t) => t.slug === resume) ?? unfinished[0] ?? topics[0];
}

export function lessonUrl(topic: Topic) {
  return `/system-design/${topic.group}/${topic.slug}`;
}

export function resumeStep(slug: string, last: number) {
  const step = read().steps[slug] ?? 0;
  return step < last ? step : 0;
}
