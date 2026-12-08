import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const EntityFilter = {
  Wiki: "wiki",
  Blog: "blog",
  DocumentLibrary: "documentLibrary",
} as const;
export type EntityFilter = (typeof EntityFilter)[keyof typeof EntityFilter] | (string & {});

export const entityFilterSchema: EnumSchema<EntityFilter> = s.enumOf<EntityFilter>(EntityFilter);
