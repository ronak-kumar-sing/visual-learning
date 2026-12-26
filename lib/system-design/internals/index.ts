import { network } from "./network";
import { web } from "./web";
import { scale } from "./scale";
import { database } from "./database";
import { performance } from "./performance";
import { events } from "./events";
import { reliability } from "./reliability";
import type { Sequences } from "./types";

export const internals: Sequences = {
  ...network,
  ...web,
  ...scale,
  ...database,
  ...performance,
  ...events,
  ...reliability,
};
