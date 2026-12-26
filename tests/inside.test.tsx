import { act, cleanup, fireEvent, renderHook, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { useStepPlayer } from "@/hooks/useStepPlayer";
import { renderLesson, nextButton, stage } from "./render-lesson";

const tick = (ms: number) => act(() => vi.advanceTimersByTime(ms));

describe("Guided zoom", () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it("holds the outer step for three operations and returns to the diagram", () => {
    const { result } = renderHook(() => useStepPlayer(3, 1));
    act(() => result.current.play());
    tick(1500);
    expect(result.current).toMatchObject({ currentStep: 1, inside: false });
    tick(1500);
    expect(result.current).toMatchObject({ currentStep: 1, inside: true, part: 0 });
    tick(3000);
    expect(result.current.part).toBe(1);
    act(() => result.current.pause());
    tick(12000);
    expect(result.current.part).toBe(1);
    act(() => {
      result.current.setSpeed(4);
      result.current.play();
    });
    tick(750);
    expect(result.current.part).toBe(2);
    tick(750);
    expect(result.current).toMatchObject({ currentStep: 2, inside: false, isPlaying: false });
  });

  it("finishes an automatic zoom on the last step, including replay", () => {
    const { result } = renderHook(() => useStepPlayer(2, 1));
    act(() => result.current.play());
    tick(1500);
    tick(1500);
    expect(result.current).toMatchObject({ currentStep: 1, inside: true, isPlaying: true });
    tick(3000);
    tick(3000);
    tick(3000);
    expect(result.current).toMatchObject({ currentStep: 1, inside: false, isPlaying: false });
    act(() => result.current.play());
    expect(result.current.currentStep).toBe(0);
  });

  it("skips a dismissed sequence until the next visit", () => {
    const { result } = renderHook(() => useStepPlayer(3, 0));
    act(() => result.current.play());
    tick(1500);
    expect(result.current.inside).toBe(true);
    act(() => result.current.zoomOut());
    tick(1500);
    expect(result.current).toMatchObject({ currentStep: 1, inside: false });
  });

  it("manual playback stays on the selected step and resets when seeking", () => {
    const { result } = renderHook(() => useStepPlayer(4, 1));
    act(() => result.current.zoomIn(1, true));
    tick(3000);
    tick(3000);
    tick(3000);
    expect(result.current).toMatchObject({ currentStep: 1, inside: true, isPlaying: false, part: 2 });
    act(() => result.current.next());
    expect(result.current).toMatchObject({ currentStep: 2, inside: true, part: 0 });
    act(() => result.current.selectPart(1));
    act(() => result.current.reset());
    expect(result.current).toMatchObject({ currentStep: 0, inside: false, part: 0, isPlaying: false });
  });
});

it("keeps a live simulation intact while inspecting its guided operations", async () => {
  await renderLesson("scaling-foundations", "horizontal-scaling");
  fireEvent.click(screen.getByRole("button", { name: "+ Node" }));
  fireEvent.click(screen.getByRole("button", { name: "Zoom inside" }));
  fireEvent.click(screen.getByRole("button", { name: "Next operation" }));
  expect(stage().textContent).toContain("Operation 2 / 3");
  fireEvent.keyDown(document.body, { key: "Escape" });
  expect(stage().textContent).toContain("2 Nodes");
  expect(screen.getByRole("button", { name: "Zoom inside" })).toBe(document.activeElement);
  fireEvent.click(nextButton());
  expect(stage().textContent).toContain("3 Nodes");
});

it("opens the selected server, then steps inside the HTTP response", async () => {
  await renderLesson("networking-fundamentals", "client-server-architecture");
  fireEvent.click(screen.getByRole("button", { name: /^Server.*api\.example\.com/ }));
  fireEvent.click(screen.getByRole("button", { name: "Zoom inside" }));
  expect(screen.getByRole("heading", { name: "Inside the web server" })).toBeDefined();
  fireEvent.click(screen.getByRole("button", { name: /Match route/ }));
  expect(stage().textContent).toContain("route table");
  fireEvent.click(nextButton());
  expect(stage().textContent).toContain("Inside the HTTP response");
});

it("remembers the Auto zoom choice across lessons without disabling manual inspection", async () => {
  await renderLesson("networking-fundamentals", "dns");
  fireEvent.click(screen.getByRole("switch", { name: "Auto zoom" }));
  cleanup();
  await renderLesson("reliability-and-traffic", "rate-limiting");
  expect(screen.getByRole("switch").getAttribute("aria-checked")).toBe("false");
  fireEvent.click(screen.getByRole("button", { name: "Zoom inside" }));
  expect(stage().textContent).toContain("Inside the token bucket");
});

it("opens the linked preview step paused, even with saved progress", async () => {
  await renderLesson("networking-fundamentals", "client-server-architecture");
  fireEvent.click(nextButton());
  cleanup();
  window.history.replaceState(null, "", "#inside-4");
  try {
    await renderLesson("networking-fundamentals", "client-server-architecture");
    expect(stage().textContent).toContain("Inside the web server");
    expect(screen.getByRole("button", { name: "Play operations" })).toBeDefined();
  } finally {
    window.history.replaceState(null, "", "/");
  }
});
