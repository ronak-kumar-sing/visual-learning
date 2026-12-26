# System Design Visualizer

Thirty step-by-step animated lessons on how web systems work, from IP addresses to
idempotent APIs. Each lesson pairs a diagram with the pseudocode line that is running,
the current state, a short narration, and interview notes.

The interactive network links to lessons. Select the laptop to explore a client request, or the globe to follow a DNS lookup.

![A lesson page with the diagram, pseudocode, state and step controls](docs/screenshots/lesson.png)

| Lesson catalogue | Phone layout |
| --- | --- |
| ![Lesson catalogue](docs/screenshots/catalogue.png) | <img src="docs/screenshots/phone.png" alt="The DNS lesson on a phone" width="260"> |

## Zoom inside

Select **Zoom inside** on the homepage or any learning path to preview a lesson and
switch between its steps. **Open lesson** takes you to the selected step. The preview
alone leaves progress unchanged.

Each of the 108 steps has three illustrated operations. In a lesson, choose a device
in the client-server or DNS diagram, or open the current step directly. Select an
operation to pause and read its explanation. The small arrows change operations and
the main controls change lesson steps. Press **Escape** or **Back to diagram** to return.

**Auto zoom** opens one key sequence during playback, then returns to the diagram.
The switch remembers your preference on this device. With reduced motion enabled,
manual previews start paused and the diagrams change without a zoom transition.
The internal examples follow the guided lesson data. Edits you make in a simulator
stay in that simulator while you inspect the same step.

![Inside a web server, from parsing a request to building a page](docs/screenshots/inside.png)

## Features

- Search by topic, path or difficulty with **⌘ K** or **Ctrl K**. Press Enter to open the first result.
- Bookmark lessons, resume from the last step, and review completed lessons in Progress.
  The app stores progress in this browser. Reaching the final step marks a lesson complete.
- Use **Space** for playback and **← / →** to step through the diagram.
  Focus mode hides the side panels, and Escape restores them.
- Pause the network on the library page or use your device’s reduced motion setting.

- Play, pause, step forward and back, restart, and four playback speeds.
- The diagram, highlighted pseudocode line, state panel and narration move together.
- Interactive controls inside many diagrams, such as choosing a load-balancing
  algorithm, spending rate-limit tokens or emitting a duplicate webhook.
- Overview, definition and interview-prep notes for every lesson.
- Three resizable columns on wide screens and a single scrolling column on phones.

## Lessons

| Group | Lessons |
| --- | --- |
| Networking Fundamentals | Client-Server Architecture, IP Address, DNS, Proxy & Reverse Proxy, Latency |
| Web & APIs | HTTP / HTTPS, APIs, REST API, GraphQL, Databases |
| Scaling Foundations | SQL vs NoSQL, Vertical Scaling, Horizontal Scaling, Load Balancers |
| Database Internals | Indexing, Replication, Sharding, Vertical Partitioning |
| Performance & Consistency | Caching, Denormalization, CAP Theorem, Blob Storage |
| Real-Time & Architecture | CDN, WebSockets, Webhooks, Microservices |
| Reliability & Traffic | Message Queues, Rate Limiting, API Gateways, Idempotency |

The figures in the diagrams (latencies, request rates, costs) are illustrative teaching
values, not measurements.

## Run it locally

You need Node.js 22.13 or newer (or 20.19 on the 20.x line). The app needs no
environment variables, database or API keys.

```bash
git clone https://github.com/ronak-kumar-sing/visual-learning.git
cd visual-learning
npm ci
npm run dev
```

Open http://localhost:3000. The root address redirects to `/system-design`.

For a production build:

```bash
npm run build
npm start
```

## Check that it works

```bash
npm test            # Vitest: lessons, step player, lesson data and theme tokens
npm run typecheck   # generates Next.js route types, then runs tsc
npm run lint        # ESLint
npm run build
```

The tests render every lesson and step through it, so a diagram that stops reacting to
the step controls fails the run. They also check that every highlighted pseudocode line
exists and that every `--sd-*` colour in use is defined. They do not check layout, so
look at a narrow and a wide window after changing a diagram.

## How it works

Each lesson is a list of steps. A step holds the narration, the pseudocode line to
highlight, the values for the state panel and the data the diagram draws.

| Path | What it holds |
| --- | --- |
| `lib/system-design/topics.ts` | The catalogue of groups and lessons |
| `lib/system-design/lessons/` | Step data for each lesson |
| `lib/system-design/internals/` | One three-operation sequence per step, with one `auto` entry per lesson |
| `components/system-design/lessons/` | Lesson wrappers and their notes |
| `components/system-design/visuals/` | The diagrams |
| `components/lesson/` | Shared layout, controls and panels |
| `hooks/useStepPlayer.ts` | Playback: current step, speed, play and pause |
| `hooks/useStepState.ts` | Diagram state that follows the step and can still be clicked |
| `app/system-design/` | Routes |

A diagram that lets you click around keeps its own state, but must take the step's
values again when the step changes. Use `useStepState` for that. Copying step data into
`useState` leaves the diagram frozen on the first step.

Contributor notes for coding agents are in [AGENTS.md](AGENTS.md) and
`.agents/skills/system-design-viz/`.

## Built with

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, daisyUI, Framer Motion,
Vitest and Testing Library. Fontsource bundles Inter and Geist Mono with the app.

## Known limitations

- Diagrams for cache eviction, caching strategies and consistency patterns are in the
  code but have no lesson page yet.
