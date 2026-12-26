export type Operation =
  | "incoming"
  | "outgoing"
  | "lookup"
  | "database"
  | "memory"
  | "router"
  | "compute"
  | "check"
  | "write"
  | "queue"
  | "document"
  | "network"
  | "secure"
  | "clock"
  | "stop"
  | "display"
  | "worker";

export type Stage = readonly [operation: Operation, label: string, value: string, detail: string];

export interface Cutaway {
  component: string;
  /** Reveal this sequence during guided playback and in the library preview. */
  auto?: boolean;
  stages: [Stage, Stage, Stage];
}

/** The sequence at each index explains the same index in the lesson's steps. */
export type Sequences = Record<string, Cutaway[]>;
