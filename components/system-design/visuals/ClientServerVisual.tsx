"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Machine } from "../Diagrams";
import { useStepState } from "@/hooks/useStepState";
import type { ClientServerVisualState } from "@/lib/system-design/lessons/networking/client-server-architecture";

interface ClientServerVisualProps {
  visualState: ClientServerVisualState;
  accentHex: string;
}

const phases = {
  idle: ["Ready to connect", "Waiting", "Listening"],
  connecting: ["TCP handshake", "Connecting", "Accepting"],
  "request-fly": ["HTTP request", "Sending", "Receiving"],
  processing: ["Processing request", "Waiting", "Processing"],
  "response-fly": ["HTTP response", "Receiving", "Sending"],
  complete: ["Page rendered", "Rendered", "Done"],
};
const machines = {
  client: "Your browser opens the connection, asks for the page and renders the HTML that comes back.",
  server: "The server listens on port 443, reads the request and returns the page or an error.",
};
type Endpoint = keyof typeof machines;

export default function ClientServerVisual({ visualState }: ClientServerVisualProps) {
  const reduced = useReducedMotion();
  const { phase, requestLabel, responseLabel, statusCode } = visualState;
  const [heading, client, server] = phases[phase];
  const returning = phase === "response-fly";
  const sending = returning || phase === "request-fly" || phase === "connecting";
  const [pin, setPin] = useStepState(visualState, (): Endpoint | null => null);
  const [hover, setHover] = useState<Endpoint | null>(null);
  const node = hover ?? pin;

  function endpoint(id: Endpoint) {
    const isClient = id === "client";
    return (
      <button
        className={`cs-node cs-${id}`}
        aria-pressed={pin === id}
        data-inspect-step={isClient ? (phase === "complete" ? 5 : 0) : 3}
        data-zoom-origin={
          isClient ? phase === "idle" || phase === "complete" : phase === "processing" || returning
        }
        onMouseEnter={() => setHover(id)}
        onMouseLeave={() => setHover(null)}
        onClick={() => {
          setHover(null);
          setPin(pin === id ? null : id);
        }}
      >
        <Machine type={id} />
        <strong>{isClient ? "Client" : "Server"}</strong>
        <code>{isClient ? "Browser" : "api.example.com"}</code>
        <span>{isClient ? client : server}</span>
      </button>
    );
  }

  return (
    <div className="ls-diagram ls-client-server">
      <div className="cs-heading">
        <strong>{heading}</strong>
        <code>{statusCode !== "—" ? statusCode : requestLabel || "api.example.com"}</code>
      </div>
      <div className="cs-pair">
        {endpoint("client")}
        <div className="cs-wire" data-connected={phase !== "idle"}>
          {sending && (
            <motion.div
              className="cs-packet"
              key={phase}
              initial={reduced ? false : { transform: returning ? "translateX(48%)" : "translateX(-48%)" }}
              animate={{
                transform: reduced ? "none" : returning ? "translateX(-48%)" : "translateX(48%)",
              }}
              transition={{ duration: 0.65, ease: [0.77, 0, 0.175, 1] }}
            />
          )}
          {phase === "processing" && <span className="cs-processing">•••</span>}
          {phase !== "idle" && (
            <code title="Data on the connection">
              {returning ? "← " : ""}
              {responseLabel || requestLabel}
              {phase === "request-fly" && " →"}
            </code>
          )}
        </div>
        {endpoint("server")}
      </div>
      <div className="cs-info">
        {node ? (
          <p>
            <strong>{node === "client" ? "Client" : "Server"}</strong> · {machines[node]}
            {pin === node && " Use Zoom inside to inspect it."}
          </p>
        ) : (
          <p>Select the client or server to explore its role.</p>
        )}
      </div>
    </div>
  );
}
