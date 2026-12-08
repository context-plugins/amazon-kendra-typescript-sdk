import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const IncludedState = {
  Draft: "DRAFT",
  Published: "PUBLISHED",
  Archived: "ARCHIVED",
} as const;
export type IncludedState = (typeof IncludedState)[keyof typeof IncludedState] | (string & {});

export const includedStateSchema: EnumSchema<IncludedState> = s.enumOf<IncludedState>(IncludedState);
