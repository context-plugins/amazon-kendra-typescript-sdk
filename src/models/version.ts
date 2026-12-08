import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The version or the type of Confluence installation to connect to. */
export const Version = {
  Cloud: "CLOUD",
  Server: "SERVER",
} as const;
export type Version = (typeof Version)[keyof typeof Version] | (string & {});

export const versionSchema: EnumSchema<Version> = s.enumOf<Version>(Version);
