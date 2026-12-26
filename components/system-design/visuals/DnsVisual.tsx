"use client";

import { useState } from "react";
import { Machine } from "../Diagrams";
import { useStepState } from "@/hooks/useStepState";
import type { InfographicDnsVisualState } from "@/lib/system-design/lessons/networking/dns";

interface DnsVisualProps {
  visualState: InfographicDnsVisualState;
  accentHex: string;
}

interface DnsNode {
  id: "browser" | "isp" | "root" | "tld" | "auth" | "loaded";
  stepNum: number;
  title: string;
  sub: string;
  type: "laptop" | "router" | "root-server" | "tld-server" | "auth-server";
  ip: string;
  role: string;
}

const NODES: DnsNode[] = [
  {
    id: "browser",
    stepNum: 1,
    title: "Browser / Client",
    sub: "www.google.com",
    type: "laptop",
    ip: "192.168.1.10",
    role: "User enters www.google.com. Checks local browser/OS cache first.",
  },
  {
    id: "isp",
    stepNum: 2,
    title: "ISP DNS Resolver",
    sub: "ISP / 8.8.8.8",
    type: "router",
    ip: "8.8.8.8",
    role: "Acts as librarian. Queries Root, TLD, and Authoritative servers on behalf of the client.",
  },
  {
    id: "root",
    stepNum: 3,
    title: "Root DNS Server",
    sub: "Root (.)",
    type: "root-server",
    ip: "198.41.0.4",
    role: "Directs the resolver to the .com TLD DNS server.",
  },
  {
    id: "tld",
    stepNum: 4,
    title: "TLD DNS Server",
    sub: ".com Registry",
    type: "tld-server",
    ip: "192.5.6.30",
    role: "Manages .com domain extensions. Directs resolver to google.com Authoritative server.",
  },
  {
    id: "auth",
    stepNum: 5,
    title: "Authoritative DNS",
    sub: "google.com",
    type: "auth-server",
    ip: "142.250.190.78",
    role: "Holds the final 'A' record for google.com and returns IP 142.250.190.78.",
  },
];

const captions = [
  "Check the cache",
  "Ask the resolver",
  "Find the registry",
  "Find the nameserver",
  "Look up the address",
  "Cache the answer",
  "Load the page",
];
const hops = ["", "client", "root", "tld", "auth", "auth", "client"];

export default function DnsVisual({ visualState }: DnsVisualProps) {
  const { currentStepIndex: index, activeNode, domain, ipAddress } = visualState;
  const [hover, setHover] = useState<DnsNode | null>(null);
  const [pin, setPin] = useStepState(visualState, (): DnsNode | null => null);
  const focus = hover ?? pin ?? NODES.find((node) => node.id === activeNode) ?? NODES[0];
  const active = activeNode === "loaded" ? "browser" : activeNode;

  return (
    <div className="ls-diagram ls-dns">
      <div className="ls-domain">
        <span>{domain}</span>
        <span>{index >= 4 ? ipAddress : captions[index]}</span>
      </div>
      <div className="dns-tree">
        <svg viewBox="0 0 600 360" preserveAspectRatio="none" fill="none" aria-hidden="true">
          {Object.entries({
            client: "M100 180H300",
            root: "M300 180H382Q392 180 392 163V77Q392 60 402 60H500",
            tld: "M300 180H500",
            auth: "M300 180H382Q392 180 392 197V283Q392 300 402 300H500",
          }).map(([id, d]) => (
            <g key={id}>
              <path d={d} stroke="var(--wire)" strokeWidth="1.7" strokeDasharray="5 4" />
              {hops[index] === id && (
                <g stroke="var(--path-color)">
                  <path d={d} strokeWidth="2" opacity=".6" />
                  <path
                    key={index}
                    d={d}
                    className="dns-hop"
                    pathLength="100"
                    strokeWidth="5"
                    strokeLinecap="round"
                    style={{ animationDirection: index >= 5 ? "reverse" : "normal" }}
                  />
                </g>
              )}
            </g>
          ))}
        </svg>
        {NODES.map((node) => (
          <button
            key={node.id}
            className={`dns-node dns-${node.id}`}
            aria-current={node.id === active ? "step" : undefined}
            aria-pressed={pin === node}
            data-inspect-step={node.id === active ? index : node.stepNum - 1}
            onMouseEnter={() => setHover(node)}
            onMouseLeave={() => setHover(null)}
            onClick={() => {
              setHover(null);
              setPin(pin === node ? null : node);
            }}
            title={node.role}
          >
            <Machine type={node.id === "browser" ? "client" : node.id === "isp" ? "resolver" : "server"} />
            <span>
              {node.id === "browser"
                ? "Browser"
                : node.id === "isp"
                  ? "Resolver"
                  : node.title.replace(" DNS Server", "").replace(" DNS", "")}
            </span>
          </button>
        ))}
      </div>
      <div className="ls-inspector">
        <strong>
          {focus.title} · {focus.sub}
        </strong>
        <code>{focus.ip}</code>
        <p>
          {focus.role}
          {pin === focus && " Use Zoom inside to inspect it."}
        </p>
      </div>
    </div>
  );
}
