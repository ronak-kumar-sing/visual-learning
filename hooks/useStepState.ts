"use client";

import { useState, type Dispatch, type SetStateAction } from "react";

/**
 * Local diagram state that follows the lesson step.
 *
 * The diagram's own buttons can still change the value. As soon as the lesson
 * moves to another step, the value is read from that step again.
 *
 * A plain `useState(step.x)` reads `step.x` only on the first render, so the
 * diagram would stay on the first step for the whole lesson.
 */
export function useStepState<S extends object, T>(
  step: S,
  select: (step: S) => T,
): [T, Dispatch<SetStateAction<T>>] {
  const [value, setValue] = useState<T>(() => select(step));
  const [seenStep, setSeenStep] = useState<S>(step);

  // Adjusting state during render is React's recommended alternative to an effect:
  // https://react.dev/learn/you-might-not-need-an-effect
  if (seenStep !== step) {
    setSeenStep(step);
    setValue(select(step));
  }

  return [value, setValue];
}
