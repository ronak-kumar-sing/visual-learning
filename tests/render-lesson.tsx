import { fireEvent, render, screen } from "@testing-library/react";
import TopicPage from "@/app/system-design/[group]/[topic]/page";

/** Renders a lesson through the real route, so the whole wiring is tested. */
export async function renderLesson(group: string, topic: string) {
  const props = { params: Promise.resolve({ group, topic }) };
  render(await TopicPage(props as Parameters<typeof TopicPage>[0]));
}

export function nextButton() {
  return screen.getByRole("button", { name: "Next step" }) as HTMLButtonElement;
}

export function goToStep(step: number) {
  for (let i = 1; i < step; i++) fireEvent.click(nextButton());
}

export function stage() {
  return screen.getByRole("main");
}

/** What the diagram shows: its text and which elements are highlighted. */
export function diagramSnapshot() {
  const main = stage();
  const classes = [...main.querySelectorAll("*")].map((el) => el.getAttribute("class"));
  return JSON.stringify([main.textContent, classes]);
}
