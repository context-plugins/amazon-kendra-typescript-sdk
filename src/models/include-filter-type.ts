import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const IncludeFilterType = {
  ActiveUser: "ACTIVE_USER",
  StandardUser: "STANDARD_USER",
} as const;
export type IncludeFilterType = (typeof IncludeFilterType)[keyof typeof IncludeFilterType] | (string & {});

export const includeFilterTypeSchema: EnumSchema<IncludeFilterType> =
  s.enumOf<IncludeFilterType>(IncludeFilterType);
