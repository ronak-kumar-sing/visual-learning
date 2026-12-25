"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

type StateValue = string | number | boolean;

interface StatePanelProps {
  state: Record<string, StateValue>;
  accentHex: string;
}

function formatKey(camel: string): string {
  return camel
    .replace(/([A-Z])/g, " $1")
    .replace(/^./, (s) => s.toUpperCase())
    .trim();
}

function formatValue(v: StateValue): string {
  if (typeof v === "boolean") return v ? "true" : "false";
  return String(v);
}

const NOTHING = new Set<string>();

export default function StatePanel({ state, accentHex }: StatePanelProps) {
  // The rows that differ from the previous step (all of them on the first).
  const [latest, setLatest] = useState(() => ({ state, changed: new Set(Object.keys(state)) }));
  if (latest.state !== state) {
    const changed = Object.keys(state).filter((key) => latest.state[key] !== state[key]);
    setLatest({ state, changed: new Set(changed) });
  }

  // The highlight fades 600ms after a step arrives.
  const [settled, setSettled] = useState<Record<string, StateValue> | null>(null);
  useEffect(() => {
    const timer = setTimeout(() => setSettled(state), 600);
    return () => clearTimeout(timer);
  }, [state]);

  const flashKeys = settled === state ? NOTHING : latest.changed;

  const entries = Object.entries(state);

  return (
    <div
      className="rounded-xl border overflow-hidden"
      style={{
        backgroundColor: "var(--sd-surface)",
        borderColor: "var(--sd-border)",
      }}
    >
      {/* Header */}
      <div
        className="flex items-center gap-2 px-4 py-2.5 border-b"
        style={{ borderColor: "var(--sd-border)" }}
      >
        <span
          className="w-2.5 h-2.5 rounded-full"
          style={{ backgroundColor: accentHex + "80" }}
        />
        <span
          className="text-xs font-mono uppercase tracking-wider"
          style={{ color: "var(--sd-text-faint)" }}
        >
          State
        </span>
      </div>

      {/* Rows */}
      <div className="divide-y" style={{ borderColor: "var(--sd-border)" }}>
        {entries.map(([key, value]) => {
          const isFlashing = flashKeys.has(key);
          return (
            <div
              key={key}
              className="flex items-center justify-between gap-3 px-4 py-2 transition-colors duration-300"
              style={{
                backgroundColor: isFlashing
                  ? `${accentHex}1a`
                  : "transparent",
              }}
            >
              <span
                className="text-xs font-mono shrink-0"
                style={{ color: "var(--sd-text-faint)" }}
              >
                {formatKey(key)}
              </span>
              <AnimatePresence mode="wait">
                <motion.span
                  key={formatValue(value)}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.18 }}
                  className="text-xs font-mono font-medium text-right truncate"
                  style={{
                    color: isFlashing ? accentHex : "var(--sd-text)",
                  }}
                >
                  {formatValue(value)}
                </motion.span>
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}
