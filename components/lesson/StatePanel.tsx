"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Activity } from "lucide-react";

interface StatePanelProps {
  state: Record<string, string | number | boolean>;
  accentHex: string;
}

function formatKey(key: string) {
  return key.replace(/([a-z])([A-Z])/g, "$1 $2").replace(/^./, (s) => s.toUpperCase());
}

export default function StatePanel({ state, accentHex }: StatePanelProps) {
  const reduced = useReducedMotion();
  return (
    <section className="ls-state">
      <h2>
        <Activity size={17} />
        Live state
      </h2>
      <dl>
        {Object.entries(state).map(([key, value]) => (
          <motion.div
            key={`${key}-${value}`}
            initial={reduced ? false : { backgroundColor: accentHex + "26" }}
            animate={{ backgroundColor: accentHex + "00" }}
            transition={{ duration: 0.6 }}
          >
            <dt>{formatKey(key)}</dt>
            <dd>{String(value)}</dd>
          </motion.div>
        ))}
      </dl>
    </section>
  );
}
