import { useId } from "react";

/** The same 2:1 projection is used for every node and its connecting traces. */
export function Plinth({ size = 1 }: { size?: number }) {
  return (
    <g transform={`scale(${size})`} className="vl-plinth">
      <path
        d="M-82 0v8q0 3 6 6l69 34q7 4 14 0l69-34q6-3 6-6V0"
        fill="var(--sd-bg)"
        stroke="currentColor"
        strokeOpacity=".48"
      />
      <path d="M-81 2v3q0 3 6 6l68 33q7 4 14 0l68-33q6-3 6-6V2" fill="currentColor" fillOpacity=".17" />
      <path
        d="M-76-5-8-39Q0-43 8-39L76-5Q88 1 76 7L8 41Q0 45-8 41L-76 7Q-88 1-76-5Z"
        stroke="currentColor"
        strokeOpacity=".85"
        fill="var(--plate)"
      />
      <path
        d="M-67 0 0-33 67 0 0 33Z"
        fill="currentColor"
        fillOpacity=".09"
        stroke="currentColor"
        strokeOpacity=".5"
      />
      <path d="M-58 0 0-29 58 0 0 29Z" fill="currentColor" fillOpacity=".1" />
      <path
        className="vl-neon"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        d="M-51 20l15 7.5m49 12L49 21.5"
      />
    </g>
  );
}

export function Globe() {
  const id = useId();
  return (
    <g fill="none" stroke="currentColor" strokeWidth="1.2">
      <defs>
        <radialGradient id={id} cx=".31" cy=".24" r=".84">
          <stop stopColor="currentColor" stopOpacity=".64" />
          <stop offset=".6" stopColor="currentColor" stopOpacity=".21" />
          <stop offset=".86" stopColor="currentColor" stopOpacity=".08" />
          <stop offset="1" stopColor="currentColor" stopOpacity=".54" />
        </radialGradient>
      </defs>
      <circle r="43" fill="var(--plate)" />
      <circle r="43" fill={`url(#${id})`} className="vl-neon" />
      <g transform="rotate(18)" strokeOpacity=".88">
        <ellipse rx="16" ry="43" />
        <ellipse rx="32" ry="43" />
        <path d="M0-43V43M-43 0H43M-38-20Q0-11 38-20M-38 20Q0 11 38 20M-26 34Q0 26 26 34M-26-34Q0-26 26-34" />
      </g>
      <g transform="rotate(-24)">
        <path d="M-42-6C-82-3-72 16 0 16S82-3 42-6" className="vl-neon" strokeWidth="1.7" />
        <circle cx="36" cy="14" r="3" fill="var(--glint)" className="vl-neon" />
        <circle cx="-56" cy="10" r="2" fill="var(--glint)" />
      </g>
    </g>
  );
}

export function Database() {
  const id = useId();
  return (
    <g stroke="currentColor" strokeLinejoin="round">
      <defs>
        <linearGradient id={id}>
          {[0.15, 0.6, 0.26, 0.12, 0.42, 0.24].map((o, i) => (
            <stop
              key={i}
              offset={[0, 0.14, 0.38, 0.75, 0.94, 1][i]}
              stopColor="currentColor"
              stopOpacity={o}
            />
          ))}
        </linearGradient>
      </defs>
      {[0, -25, -50].map((y) => (
        <g key={y} transform={`translate(0 ${y})`}>
          <path d="M-42-20v19a42 17 0 0 0 84 0v-19Z" fill="var(--plate)" />
          <path d="M-42-20v19a42 17 0 0 0 84 0v-19Z" fill={`url(#${id})`} />
          <ellipse cy="-20" rx="42" ry="17" fill="var(--plate)" />
          <ellipse
            cy="-20"
            rx="42"
            ry="17"
            fill="currentColor"
            fillOpacity=".32"
            strokeWidth="1.5"
            className="vl-neon"
          />
          <path d="M-36-21a36 12 0 0 1 72 0" fill="none" stroke="var(--glint)" strokeOpacity=".6" />
          <g fill="var(--glint)" className="vl-neon">
            <circle cx="-29" cy="1" r="1.6" />
            <circle cx="-22" cy="3" r="1.6" />
          </g>
          <path d="M9 12Q24 11 35 4" strokeWidth="2" fill="none" opacity=".78" />
        </g>
      ))}
    </g>
  );
}

export function Terminal({ laptop = false }: { laptop?: boolean }) {
  return (
    <g fill="var(--plate)" stroke="currentColor" strokeLinejoin="round">
      {laptop && (
        <g transform="matrix(1 .5 -1 .5 -5 -40)">
          <rect x="-4" y="-1" width="92" height="68" rx="6" transform="translate(5 5)" />
          <rect x="-4" y="-1" width="92" height="68" rx="6" fill="currentColor" fillOpacity=".25" />
          {Array.from({ length: 5 }, (_, i) => (
            <path
              key={i}
              d={`M3 ${8 + 7 * i}h77`}
              strokeOpacity=".76"
              strokeWidth="4"
              strokeDasharray="6 2"
            />
          ))}
          <rect x="28" y="44" width="30" height="17" rx="2" fillOpacity=".35" />
        </g>
      )}
      <g transform={laptop ? "matrix(1 .5 .11 1 -3 -41)" : "matrix(1 -.35 0 1 -54 56)"}>
        <rect x="-6" y="-70" width="94" height="72" rx="6" fill="var(--plate)" strokeOpacity=".68" />
        <rect x="-3" y="-68" width="94" height="72" rx="5" />
        <rect x="1" y="-64" width="86" height="64" rx="3" fill="currentColor" fillOpacity=".1" />
        <path d="M2-53h84" opacity=".55" />
        <g fill="currentColor" stroke="none">
          <circle cx="8" cy="-58" r="1.6" />
          <circle cx="14" cy="-58" r="1.6" />
          <circle cx="20" cy="-58" r="1.6" />
        </g>
        <path
          d="M32-36 21-26 32-16M56-36 67-26 56-16M48-41 40-11"
          fill="none"
          strokeWidth="3.5"
          strokeLinecap="round"
          className="vl-neon"
        />
      </g>
    </g>
  );
}

function Column({ x, y, height }: { x: number; y: number; height: number }) {
  return (
    <g
      transform={`translate(${x} ${y})`}
      fill="currentColor"
      stroke="currentColor"
      strokeLinejoin="round"
    >
      <path d={`M-17 0v-${height}l17-8 17 8v${height}L0 8Z`} fill="var(--plate)" />
      <path d={`M-17 0v-${height}l17 8v${height}Z`} fillOpacity=".35" />
      <path d={`M17 0v-${height}L0 ${8 - height}v${height}Z`} fillOpacity=".14" />
      <path
        transform={`translate(0 -${height})`}
        d="M-17 0 0-8 17 0 0 8Z"
        fillOpacity=".72"
        className="vl-neon"
      />
    </g>
  );
}

function SymbolArt({ slug }: { slug: string }) {
  switch (slug) {
    case "networking-fundamentals":
      return <Globe />;
    case "web-and-apis":
      return (
        <>
          <g transform="translate(50 -12) scale(.87)" opacity=".5">
            <Terminal />
          </g>
          <g transform="translate(-2 -6) scale(1.03)">
            <Terminal />
          </g>
        </>
      );
    case "scaling-foundations":
      return (
        <g transform="translate(0 44)">
          <Column x={42} y={-20} height={69} />
          <Column x={0} y={-10} height={50} />
          <Column x={-42} y={0} height={30} />
          <path
            d="M-63-52l38-22 14 5 39-33m-15 0h15v15"
            className="vl-neon"
            stroke="currentColor"
            fill="none"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      );
    case "database-internals":
      return (
        <g transform="translate(0 35)">
          <Database />
        </g>
      );
    case "performance-and-consistency":
      return (
        <g fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
          <path d="M15-55-39 7H-6L-17 55 40-10H6Z" fillOpacity=".32" className="vl-neon" />
          <path d="M15-55 3-2H29M-6 7H5L-17 55" opacity=".6" fill="none" />
        </g>
      );
    case "realtime-and-architecture":
      return (
        <g>
          <path
            d="M0-41 58-13V17L0 46-58 17V-13ZM0-41V46M-58-13 58 17M-58 17 58-13"
            fill="none"
            stroke="currentColor"
            strokeDasharray="4 3"
          />
          <Column x={0} y={-26} height={20} />
          <Column x={-56} y={10} height={20} />
          <Column x={56} y={10} height={20} />
          <Column x={0} y={41} height={20} />
        </g>
      );
    default:
      return (
        <g
          fill="currentColor"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
          transform="skewY(-10)"
        >
          <path
            d="M0-50Q22-32 43-32V-5Q43 26 0 52Q-43 26-43-5V-32Q-20-32 0-50Z"
            fillOpacity=".16"
            className="vl-neon"
          />
          <path d="M0-40Q17-26 34-26V-5Q34 21 0 42Z" fillOpacity=".34" opacity=".75" />
          <path
            d="m-18-1 12 13 24-25"
            fill="none"
            strokeWidth="5"
            strokeLinecap="round"
            className="vl-neon"
          />
        </g>
      );
  }
}

export function PathArtwork({ slug }: { slug: string }) {
  return (
    <svg viewBox="0 0 380 144" aria-hidden="true" fill="none" className="vl-path-art">
      <g stroke="currentColor" strokeWidth=".85">
        <path
          d="M-8 91h73l29-17h56m-148 34h80l32-18h38M230 78h49l35-20h70M227 96h66l25-14h68"
          opacity=".37"
        />
        <path d="M95 74h51m107 22h39l25-14h18" strokeDasharray="16 22" className="vl-trace" />
        {[
          [94, 74],
          [81, 108],
          [313, 58],
          [293, 96],
          [236, 33],
          [127, 47],
          [84, 52],
          [277, 114],
        ].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={i < 4 ? 2.5 : 1.3} fill="currentColor" className="vl-neon" />
        ))}
      </g>
      <g transform="translate(190 76) scale(.96)">
        <SymbolArt slug={slug} />
      </g>
    </svg>
  );
}

export function Machine({ type }: { type: "client" | "server" | "resolver" }) {
  return (
    <svg viewBox="-105 -126 210 189" fill="none" aria-hidden="true">
      <Plinth size={1.12} />
      {type === "client" ? (
        <g transform="translate(-3 -7)">
          <Terminal laptop />
        </g>
      ) : type === "resolver" ? (
        <g transform="translate(0 -57)">
          <Globe />
        </g>
      ) : (
        [0, -25, -50].map((y) => (
          <g key={y} transform={`translate(0 ${y - 28}) scale(.8)`}>
            <Plinth />
            <path d="M-82 5v16l82 42 82-42V5L0 45Z" fill="var(--plate)" stroke="currentColor" />
            <path d="M-82 5v16l82 42V45Z" fill="currentColor" opacity=".25" />
            <path d="M13 47 68 20" stroke="currentColor" strokeWidth="8" strokeDasharray="2.4 3" />
            <g fill="currentColor" className="vl-neon">
              <circle cx="-69" cy="19" r="2.8" />
              <circle cx="-60" cy="23.5" r="2.8" />
              <circle cx="-51" cy="28" r="2.8" />
              <path d="M-32 35l20 10v6l-20-10Z" />
            </g>
          </g>
        ))
      )}
    </svg>
  );
}
