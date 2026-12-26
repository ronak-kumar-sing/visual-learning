"use client";

import { MessageSquareText } from "lucide-react";

export default function NarrationBar({ text, stepKey }: { text: string; stepKey: number }) {
  return (
    <div className="ls-narration" aria-live="polite" aria-atomic="true">
      <MessageSquareText size={19} />
      <p key={stepKey}>{text}</p>
    </div>
  );
}
