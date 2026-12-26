import { type ReactNode } from "react";
import { TOPICS } from "@/lib/system-design/topics";
import { Database, Globe, Plinth, Terminal } from "./Diagrams";
import { Scene } from "./Scene";

function Cloud() {
  const cloud = "M-42 0a18 18 0 0 1-2-36 24 24 0 0 1 43-12 33 33 0 0 1 62 13 18 18 0 0 1-3 35Z";
  return (
    <g transform="matrix(.87 -.43 0 1 -5 12)" stroke="currentColor">
      <path d={cloud} transform="translate(-10 -5)" fill="var(--plate)" />
      {Array.from({ length: 5 }, (_, i) => (
        <path
          key={i}
          transform={`translate(-${2 * i + 1} -${i + 0.5})`}
          d={cloud}
          strokeOpacity=".33"
          fill="currentColor"
          fillOpacity=".09"
        />
      ))}
      <path d={cloud} fill="var(--plate)" />
      <path d={cloud} fill="currentColor" fillOpacity=".24" strokeWidth="1.8" className="vl-neon" />
      <path d="M-44-5h77" opacity=".4" />
    </g>
  );
}

function Rack() {
  return (
    <>
      <defs>
        <linearGradient id="rack-top" x2=".9" y2=".6">
          <stop stopColor="var(--iris)" />
          <stop offset=".45" stopColor="var(--rack-face)" />
          <stop offset=".88" stopColor="var(--rack-shadow)" />
          <stop offset="1" stopColor="var(--iris)" />
        </linearGradient>
        <linearGradient id="rack-side">
          <stop stopColor="var(--iris)" />
          <stop offset=".08" stopColor="var(--rack-face)" />
          <stop offset=".46" stopColor="var(--rack-mid)" />
          <stop offset=".5" stopColor="var(--iris)" />
          <stop offset=".53" stopColor="var(--rack-shadow)" />
          <stop offset=".92" stopColor="var(--rack-dark)" />
          <stop offset="1" stopColor="var(--rack-face)" />
        </linearGradient>
        <linearGradient id="glass" x1=".25" y1="0" x2=".6" y2="1">
          <stop stopColor="var(--glint)" stopOpacity=".9" />
          <stop offset=".46" stopColor="var(--violet)" stopOpacity=".7" />
          <stop offset="1" stopColor="var(--iris)" stopOpacity=".4" />
        </linearGradient>
      </defs>
      <Plinth size={1.35} />
      {[0, 1, 2].map((i) => (
        <g
          key={i}
          transform={`translate(0 ${-26 - 34 * i})`}
          stroke="currentColor"
          strokeLinejoin="round"
        >
          <path
            d="M-89 8V23L0 68 89 23V8"
            fill="var(--rack-dark)"
            strokeWidth="3"
            className="vl-neon"
          />
          <path
            d="M-98 0V19Q-98 24-91 27L-10 68Q0 73 10 68L91 27Q98 24 98 19V0Z"
            fill="url(#rack-side)"
            strokeOpacity=".85"
          />
          <path
            d="M-91-6-10-46Q0-51 10-46L91-6Q105 1 91 8L10 48Q0 53-10 48L-91 8Q-105 1-91-6Z"
            fill="url(#rack-top)"
            strokeWidth="1.6"
          />
          <path
            d="M-95 5-9 48Q0 53 9 48L94 6"
            fill="none"
            stroke="var(--lilac)"
            opacity=".8"
            className="vl-neon"
          />
          <g transform="matrix(1 .5 0 1 -85 15)" stroke="none">
            <rect y="0" width="65" height="11" rx="2" fill="var(--rack-dark)" />
            {[0, 1, 2].map((n) => (
              <circle
                key={n}
                cy="5.5"
                cx={6 + n * 8}
                r="2.1"
                fill={i === n ? "var(--aqua)" : "var(--glint)"}
                className="vl-light"
              />
            ))}
            <path d="M32 5.5H60" stroke="var(--iris)" strokeWidth="4" strokeDasharray="1.3 2.5" />
          </g>
          <g transform="matrix(1 -.5 0 1 17 47)">
            <path d="M0 4H46" stroke="var(--rack-dark)" strokeWidth="10" strokeDasharray="2 2.7" />
            <path className="vl-neon" d="M51 4h15" strokeLinecap="round" strokeWidth="2" />
          </g>
        </g>
      ))}
      <g transform="translate(0 -94)" stroke="currentColor">
        <path d="M-82 0 0-40 82 0 0 40Z" fill="var(--rack-shadow)" />
        <path d="M-69 0 0-34 69 0 0 34Z" fill="currentColor" fillOpacity=".18" className="vl-neon" />
        <path
          d="M-54 0 0-27 54 0 0 27Z"
          fill="currentColor"
          fillOpacity=".4"
          stroke="var(--glint)"
          strokeWidth="2"
          className="vl-neon"
        />
        <path d="M-45-52V0L0 23 45 0V-52" fill="url(#glass)" opacity=".35" strokeDasharray="2 4" />
        <g className="vl-core" stroke="var(--lilac)" strokeWidth="1.7" strokeLinejoin="round">
          <path d="M-43-63 0-85 43-63V-14L0 8-43-14Z" fill="url(#glass)" className="vl-neon" />
          <path d="M-43-63 0-41V8L-43-14Z" fill="var(--iris)" fillOpacity=".56" />
          <path d="M43-63 0-41V8L43-14Z" fill="var(--rack-mid)" fillOpacity=".66" />
          <path
            d="M-43-63 0-41 43-63 0-85Z"
            fill="var(--lilac)"
            fillOpacity=".32"
            stroke="var(--glint)"
          />
          <path d="M0-41V8M-43-63 0-41 43-63" stroke="var(--glint)" className="vl-neon" fill="none" />
          <path
            d="M-32-48V-21L-9-9M10-9 33-21V-48M-28-63 0-77 28-63 0-49Z"
            fill="none"
            opacity=".55"
            strokeWidth="1"
          />
        </g>
      </g>
    </>
  );
}

function Node({
  slug,
  position,
  children,
  color,
}: {
  slug: string;
  position: string;
  children: ReactNode;
  color: string;
}) {
  const topic = TOPICS.find((t) => t.slug === slug)!;
  return (
    <g transform={position}>
      <a
        className="vl-machine"
        href={`/system-design/${topic.group}/${topic.slug}`}
        aria-label={topic.title}
        style={{ color: `var(--${color})` }}
      >
        <title>{`${topic.title} — ${topic.oneLiner}`}</title>
        {children}
      </a>
    </g>
  );
}

// Free ends lead off the visible network. Each live path runs between two nodes.
const paths = [
  ["sky", "M127 137l81 41q6 3 0 6l-10 5q-6 3 0 6l95 48"],
  ["orchid", "M541 140l-93 47q-6 3 0 6l14 7q6 3 0 6l-58 29"],
  ["sky", "M125 316l78-39q6-3 12 0l15 8q6 3 12 0l72-36"],
  ["aqua", "M390 240l91 46q6 3 12 0l12-6q6-3 12 0l39 20"],
  ["violet", "M119 328l93 47q6 3 12 0l83-42q6-3 12 0l82 41q6 3 12 0l134-67"],
  ["violet", "M144 130l82-41q6-3 12 0l35 17m113 2 51-26q6-3 12 0l106 53"],
];

export function Architecture() {
  return (
    <Scene>
      <svg
        className="vl-map"
        viewBox="0 0 680 434"
        fill="none"
        aria-label="Explore the network by selecting a component"
      >
        <defs>
          <pattern id="vl-lattice" width="84" height="42" patternUnits="userSpaceOnUse">
            <path d="M0 0 84 42M0 42 84 0" stroke="var(--grid-line)" strokeWidth=".8" />
            <circle cx="42" cy="21" r="1.3" fill="var(--violet)" opacity=".36" />
          </pattern>
          <radialGradient id="vl-fade">
            <stop offset=".48" stopColor="white" />
            <stop offset="1" stopColor="white" stopOpacity="0" />
          </radialGradient>
          <mask id="vl-edge">
            <rect width="680" height="434" fill="url(#vl-fade)" />
          </mask>
        </defs>
        <g mask="url(#vl-edge)">
          <path d="M0 0H680V434H0Z" fill="url(#vl-lattice)" />
          <path
            d="M0 148 90 193 0 238M20 357 210 262 92 203 134 182M679 226 582 178 657 141M449 324 624 411M336 284V410M207 0 574 183 680 130M364 137 566 36"
            stroke="var(--violet)"
            opacity=".34"
            strokeDasharray="3 5"
          />
        </g>
        <g stroke="var(--wire)" strokeLinejoin="round">
          <path d="M12 203 139 140M34 272 76 251 76 222 155 182M238 43 300 74M176 325 298 386 397 386 503 333M426 368 472 391 654 300M616 151 653 170 567 213 566 257M38 314 87 338 87 364M431 311 498 345M414 161 479 129M303 295 246 323 257 329" />
          {[
            [12, 203],
            [34, 272],
            [238, 43],
            [87, 364],
            [616, 151],
            [654, 300],
            [431, 311],
            [257, 329],
            [414, 161],
            [566, 257],
          ].map(([x, y]) => (
            <circle key={x} cx={x} cy={y} r="3" fill="var(--plate)" />
          ))}
        </g>
        {paths.map(([color, d], i) => (
          <g key={d} stroke={`var(--${color})`} strokeLinecap="round">
            <path d={d} strokeWidth="1.5" opacity=".72" />
            <path d={d} strokeWidth="5" opacity=".12" />
            <path
              d={d}
              className={`vl-packet vl-packet-${i % 3}`}
              pathLength="100"
              style={{ color: `var(--${color})` }}
              strokeWidth="3.2"
            />
          </g>
        ))}
        <Node slug="dns" color="sky" position="translate(134 137) scale(.9)">
          <Plinth />
          <g transform="translate(0 -62)">
            <Globe />
          </g>
        </Node>
        <Node slug="cdn" color="orchid" position="translate(549 136) scale(.88)">
          <Plinth />
          <g transform="translate(0 -48)">
            <Cloud />
          </g>
        </Node>
        <Node slug="horizontal-scaling" color="violet" position="translate(337 229)">
          <Rack />
        </Node>
        <Node slug="client-server-architecture" color="sky" position="translate(126 319) scale(.94)">
          <Plinth size={1.13} />
          <g transform="translate(-3 -7)">
            <Terminal laptop />
          </g>
        </Node>
        <Node slug="databases" color="aqua" position="translate(552 315) scale(.97)">
          <Plinth />
          <g transform="translate(0 -7)">
            <Database />
          </g>
        </Node>
      </svg>
    </Scene>
  );
}
