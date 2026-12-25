import { isValidElement } from "react";
import { describe, expect, it } from "vitest";
import TopicPage from "@/app/system-design/[group]/[topic]/page";
import { TOPICS } from "@/lib/system-design/topics";
import type { Lesson } from "@/lib/system-design/types";

async function lessonFor(group: string, topic: string): Promise<Lesson> {
  const props = { params: Promise.resolve({ group, topic }) };
  const element = await TopicPage(props as Parameters<typeof TopicPage>[0]);
  if (!isValidElement<{ lesson?: Lesson }>(element) || !element.props.lesson) {
    throw new Error(`no lesson for ${group}/${topic}`);
  }
  return element.props.lesson;
}

describe("lesson data", () => {
  it.each(TOPICS)("$slug has narrated steps that point at real code lines", async ({ group, slug }) => {
    const lesson = await lessonFor(group, slug);
    expect(lesson.steps.length).toBeGreaterThan(1);
    for (const step of lesson.steps) {
      expect(step.narration.trim()).not.toBe("");
      expect(step.activeLine ?? 0).toBeGreaterThanOrEqual(0);
      expect(step.activeLine ?? 0).toBeLessThan(lesson.pseudocode.length);
    }
  });
});
