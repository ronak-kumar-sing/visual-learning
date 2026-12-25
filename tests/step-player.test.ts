import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { useStepPlayer } from "@/hooks/useStepPlayer";

beforeEach(() => vi.useFakeTimers());
afterEach(() => vi.useRealTimers());

const tick = (ms: number) => act(() => vi.advanceTimersByTime(ms));

describe("useStepPlayer", () => {
  it("advances one step per interval and stops on the last step", () => {
    const { result } = renderHook(() => useStepPlayer(3));
    act(() => result.current.play());

    tick(1500);
    expect(result.current.currentStep).toBe(1);
    tick(1500);
    expect(result.current.currentStep).toBe(2);
    expect(result.current.isPlaying).toBe(false);
  });

  it("starts again from the first step when Play is pressed at the end", () => {
    const { result } = renderHook(() => useStepPlayer(3));
    act(() => result.current.goToStep(2));
    act(() => result.current.play());

    expect(result.current.currentStep).toBe(0);
    expect(result.current.isPlaying).toBe(true);
    tick(1500);
    expect(result.current.currentStep).toBe(1);
  });

  it("keeps the step inside the lesson", () => {
    const { result } = renderHook(() => useStepPlayer(3));
    act(() => result.current.prev());
    expect(result.current.currentStep).toBe(0);
    act(() => result.current.goToStep(99));
    expect(result.current.currentStep).toBe(2);
    act(() => result.current.next());
    expect(result.current.currentStep).toBe(2);
  });
});
