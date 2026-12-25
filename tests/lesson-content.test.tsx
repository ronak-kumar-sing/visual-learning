import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { goToStep, renderLesson, stage } from "./render-lesson";

// What the diagram must say on a given step, so it agrees with the narration.
const cases: [group: string, topic: string, step: number, expected: string][] = [
  ["scaling-foundations", "horizontal-scaling", 1, "1 Nodes"],
  ["scaling-foundations", "horizontal-scaling", 3, "Unhealthy (Dead)"],
  ["scaling-foundations", "horizontal-scaling", 4, "6 Nodes"],
  ["scaling-foundations", "vertical-scaling", 4, "$4200/mo"],
  ["web-and-apis", "databases", 2, "$400"],
  ["networking-fundamentals", "latency", 4, "RTT: 380 ms"],
  ["performance-and-consistency", "cap-theorem", 1, "X = 5 (Synced)"],
  ["performance-and-consistency", "cap-theorem", 3, "HTTP 503"],
  ["performance-and-consistency", "cap-theorem", 4, "X = 5 (Local Read"],
  ["realtime-and-architecture", "cdn", 1, "190 ms (Direct Origin Bottleneck)"],
  ["realtime-and-architecture", "cdn", 2, "12 ms (Edge Cache HIT)"],
  ["realtime-and-architecture", "cdn", 3, "230 ms (First Request, Cache MISS)"],
  ["reliability-and-traffic", "rate-limiting", 2, "0 / 5"],
  ["reliability-and-traffic", "rate-limiting", 3, "Blocked (429)"],
  ["database-internals", "indexing", 3, "INSERT INTO users"],
  ["database-internals", "replication", 4, "Read Replica #1 ➔ PROMOTED"],
];

describe("diagram content", () => {
  it.each(cases)("%s/%s step %i shows %s", async (group, topic, step, expected) => {
    await renderLesson(group, topic);
    goToStep(step);
    expect(stage().textContent).toContain(expected);
  });

  it("lets the diagram's own buttons work, then follows the lesson again", async () => {
    await renderLesson("scaling-foundations", "horizontal-scaling");

    fireEvent.click(screen.getByRole("button", { name: "+ Node" }));
    expect(stage().textContent).toContain("2 Nodes");

    goToStep(2);
    expect(stage().textContent).toContain("3 Nodes");
  });
});
