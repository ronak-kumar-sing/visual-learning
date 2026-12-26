import { Database, Globe, Plinth } from "@/components/system-design/Diagrams";
import type { Operation } from "@/lib/system-design/internals/types";

/** Each glyph shows the action taking place on its own little circuit board. */
function Instrument({ kind }: { kind: Operation }) {
  switch (kind) {
    case "database":
      return <Database />;
    case "network":
      return (
        <g transform="translate(0 -41) scale(.92)">
          <Globe />
        </g>
      );
    case "memory":
    case "queue":
      return (
        <g stroke="currentColor" strokeWidth="1.5">
          {[0, 1, 2].map((i) => (
            <g key={i} transform={`translate(0 ${-i * 21})`}>
              <path d="M-49 -19v14L0 18 49 -5v-14" fill="var(--plate)" />
              <path d="M-49 -19 0 -42 49 -19 0 4Z" fill="var(--plate)" />
              <path d="M-49 -19 0 -42 49 -19 0 4Z" fill="currentColor" fillOpacity=".28" />
              <path d="M-37 -19 0 -36 37 -19 0 -2Z" fill="none" opacity=".55" />
              <path
                className="op-led vl-neon"
                d="M10 6l28 -13"
                strokeWidth="3"
                style={{ animationDelay: `${i * 0.22}s` }}
              />
              <circle cx="-37" cy="-6" r="2" fill="var(--glint)" />
            </g>
          ))}
        </g>
      );
    case "compute":
    case "worker":
      return (
        <g stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
          {[-1, 1].map((dir) => (
            <g key={dir} transform={`scale(${dir} 1)`}>
              {[0, 1, 2, 3, 4].map((n) => (
                <path
                  key={n}
                  d={`M${6 + n * 9} ${-3 - n * 4.5}l11 5.5v8M${6 + n * 9} ${-63 + n * 4.5}l11 -5.5`}
                  fill="none"
                />
              ))}
            </g>
          ))}
          <path d="M-53 -41v14L0 0 53 -27v-14" fill="var(--plate)" />
          <path d="M-53 -41 0 -68 53 -41 0 -14Z" fill="var(--plate)" />
          <path d="M-53 -41 0 -68 53 -41 0 -14Z" fill="currentColor" fillOpacity=".27" />
          <path d="M-34 -41 0 -58 34 -41 0 -24Z" fill="var(--plate)" />
          <path className="op-led vl-neon" d="M-22 -41 0 -52 22 -41 0 -30Z" fill="currentColor" />
          <path d="M-7 -41 0 -45 7 -41 0 -37Z" fill="var(--glint)" />
        </g>
      );
    default:
      return (
        <g stroke="currentColor" strokeLinejoin="round" strokeLinecap="round" strokeWidth="2">
          <path d="M-39 -70 -29 -79H42Q48 -79 48 -72V-17L39 -8" fill="var(--plate)" />
          <path d="M-39 -70 -29 -79H42Q48 -79 48 -72V-17L39 -8" fill="currentColor" fillOpacity=".38" />
          <rect x="-41" y="-72" width="82" height="67" rx="6" fill="var(--plate)" />
          <rect x="-41" y="-72" width="82" height="67" rx="6" fill="currentColor" fillOpacity=".13" />
          <path d="M-40 -60H41" opacity=".6" />
          <path d="M-32 -66h1m6 0h1m6 0h1" stroke="var(--glint)" strokeWidth="3" />
          <g transform="translate(0 -33)" strokeWidth="3" fill="none">
            <SymbolArt kind={kind} />
          </g>
        </g>
      );
  }
}

function SymbolArt({ kind }: { kind: Operation }) {
  switch (kind) {
    case "lookup":
      return (
        <>
          <path d="M-27 -14h32m-32 10h44m-44 10h24m-24 10h34" opacity=".5" />
          <g className="op-scan">
            <circle cx="5" cy="-2" r="13" fill="var(--plate)" />
            <path d="m15 8 10 10" strokeWidth="5" />
          </g>
        </>
      );
    case "router":
      return (
        <>
          <path d="M-23 0H-7Q0 0 0 -8T9 -16H22M-7 0Q0 0 0 8T9 16H22M-10 0H22" opacity=".4" />
          <path className="op-route vl-neon" d="M-23 0H-7Q0 0 0 -8T9 -16H19" />
          {[-16, 0, 16].map((y) => (
            <circle key={y} cx="23" cy={y} r="4" fill={y === -16 ? "currentColor" : "var(--plate)"} />
          ))}
          <circle cx="-23" r="4" fill="currentColor" />
        </>
      );
    case "incoming":
    case "outgoing":
      return (
        <g transform={kind === "incoming" ? "rotate(180)" : "rotate(0)"}>
          <path d="M-7 -18H-23v36h16" />
          <path d="M-11 0H25M15 -11 26 0 15 11" className="op-send vl-neon" />
        </g>
      );
    case "check":
      return (
        <>
          <circle r="18" opacity=".65" />
          <path d="M-9 0 -2 7 10 -6" className="op-route vl-neon" />
        </>
      );
    case "stop":
      return (
        <>
          <circle r="18" />
          <path d="M-10 0H10" strokeWidth="6" className="op-led vl-neon" />
        </>
      );
    case "secure":
      return (
        <>
          <path d="M-10 -3v-6a10 10 0 0 1 20 0v6" />
          <rect x="-16" y="-4" width="32" height="21" rx="3" />
          <path d="M0 4v6" className="op-led vl-neon" strokeWidth="5" />
        </>
      );
    case "clock":
      return (
        <>
          <circle r="18" />
          <path d="M0 0l10 5" />
          <path d="M0 0v-12" className="op-hand" />
        </>
      );
    case "display":
      return (
        <>
          <rect x="-28" y="-17" width="56" height="34" rx="2" />
          <path d="M-20 -9v18h13V-9Z" fill="currentColor" />
          <path d="M1 -8h18M1 0h13M1 8h19" className="op-route" />
        </>
      );
    default:
      return (
        <>
          <path d="M-22 -15h40M-22 -5h30M-22 5h43M-22 15h19" className="op-route" />
          <path d="M8 15h10" className="op-led vl-neon" />
        </>
      );
  }
}

export function OperationArt({ kind }: { kind: Operation }) {
  return (
    <svg className="op-board" aria-hidden="true" viewBox="-88 -98 176 154">
      <Plinth />
      <g className="op-device">
        <Instrument kind={kind} />
      </g>
    </svg>
  );
}
