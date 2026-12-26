"use client";

import { motion, useReducedMotion } from "framer-motion";
import { MessageSquareText } from "lucide-react";

export default function NarrationBar({ text, stepKey }: { text: string; stepKey: number }) {
  const reduced = useReducedMotion();
  return (
    <div className="ls-narration" aria-live="polite" aria-atomic="true">
      <MessageSquareText size={19} />
      <motion.p
        key={stepKey}
        initial={reduced ? false : { opacity: 0.65 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
      >
        {text}
      </motion.p>
    </div>
  );
}
