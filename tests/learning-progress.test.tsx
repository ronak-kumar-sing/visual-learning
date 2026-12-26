import { cleanup, fireEvent, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { TOPICS } from "@/lib/system-design/topics";
import { nextLesson, recordStep, resumeStep, toggleSaved, useLibrary } from "@/hooks/useLibrary";
import { renderHook } from "@testing-library/react";
import { act } from "react";
import { nextButton, renderLesson } from "./render-lesson";

const [first, second] = TOPICS;

it("resumes a lesson at its last step and offers the next lesson after completion", async () => {
  await renderLesson(first.group, first.slug);
  fireEvent.click(nextButton());
  cleanup();
  await renderLesson(first.group, first.slug);
  const progress = screen.getByRole("slider") as HTMLInputElement;
  expect(progress.value).toBe("2");
  fireEvent.change(progress, { target: { value: progress.max } });
  const { result } = renderHook(useLibrary);
  expect(nextLesson(result.current)).toEqual(second);
  expect(resumeStep(first.slug, 5)).toBe(0);
});

it("updates bookmarks across the page and keeps per-path progress separate", () => {
  const { result } = renderHook(useLibrary);
  act(() => {
    toggleSaved(second.slug);
    recordStep(second.slug, 2, 4);
  });
  expect(result.current.saved).toEqual([second.slug]);
  expect(nextLesson(result.current)).toEqual(second);
  expect(nextLesson(result.current, [first])).toEqual(first);
  act(() => toggleSaved(second.slug));
  expect(result.current.saved).toEqual([]);
  expect(resumeStep(second.slug, 4)).toEqual(2);
});

it("supports stepping with the keyboard without hijacking the progress slider", async () => {
  await renderLesson(first.group, first.slug);
  const progress = screen.getByRole("slider") as HTMLInputElement;
  fireEvent.keyDown(document.body, { key: "ArrowRight" });
  expect(progress.value).toBe("2");
  fireEvent.keyDown(progress, { key: "ArrowRight" });
  expect(progress.value).toBe("2");
  fireEvent.keyDown(document.body, { key: "ArrowLeft" });
  expect(progress.value).toBe("1");
});
