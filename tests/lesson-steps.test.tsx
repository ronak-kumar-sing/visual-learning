import { fireEvent } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { TOPICS } from "@/lib/system-design/topics";
import { diagramSnapshot, nextButton, renderLesson } from "./render-lesson";

describe("every lesson", () => {
  it.each(TOPICS)("$slug: the diagram changes on every step", async ({ group, slug }) => {
    await renderLesson(group, slug);

    const unchanged: number[] = [];
    let previous = diagramSnapshot();
    for (let step = 2; !nextButton().disabled; step++) {
      fireEvent.click(nextButton());
      const current = diagramSnapshot();
      if (current === previous) unchanged.push(step);
      previous = current;
    }

    expect(unchanged, "steps that left the diagram as it was").toEqual([]);
  });
});
