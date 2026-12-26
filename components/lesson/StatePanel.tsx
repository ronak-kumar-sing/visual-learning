"use client";

import { Activity } from "lucide-react";

interface StatePanelProps {
  state: Record<string, string | number | boolean>;
}

function formatKey(key: string) {
  return key.replace(/([a-z])([A-Z])/g, "$1 $2").replace(/^./, (s) => s.toUpperCase());
}

export default function StatePanel({ state }: StatePanelProps) {
  return (
    <section className="ls-state">
      <h2>
        <Activity size={17} />
        Live state
      </h2>
      <dl>
        {Object.entries(state).map(([key, value]) => (
          <div key={`${key}-${value}`}>
            <dt>{formatKey(key)}</dt>
            <dd>{String(value)}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
