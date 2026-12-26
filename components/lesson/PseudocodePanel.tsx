"use client";

import { useEffect, useRef } from "react";
import { CodeXml } from "lucide-react";

interface PseudocodePanelProps {
  lines: string[];
  activeLine?: number;
  accentHex: string;
}

export default function PseudocodePanel({ lines, activeLine, accentHex }: PseudocodePanelProps) {
  const viewport = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const pane = viewport.current;
    const line = pane?.querySelector<HTMLElement>('[aria-current="step"]');
    if (!pane || !line) return;
    const top = line.offsetTop;
    const bottom = top + line.offsetHeight;
    if (top < pane.scrollTop || bottom > pane.scrollTop + pane.clientHeight) {
      pane.scrollTop = Math.max(0, top - pane.clientHeight * 0.4);
    }
  }, [activeLine]);

  return (
    <section className="ls-code">
      <h2>
        <CodeXml size={17} />
        Pseudocode
      </h2>
      <div className="ls-lines" ref={viewport} tabIndex={0} role="region" aria-label="Pseudocode lines">
        {lines.map((line, index) => (
          <div
            key={index}
            aria-current={index === activeLine ? "step" : undefined}
            style={{ borderColor: index === activeLine ? accentHex : "transparent" }}
          >
            <span aria-hidden="true">{index + 1}</span>
            <pre>{line}</pre>
          </div>
        ))}
      </div>
    </section>
  );
}
