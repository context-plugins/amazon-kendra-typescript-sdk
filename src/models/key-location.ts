import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The location of the key. */
export const KeyLocation = {
  Url: "URL",
  SecretManager: "SECRET_MANAGER",
} as const;
export type KeyLocation = (typeof KeyLocation)[keyof typeof KeyLocation] | (string & {});

export const keyLocationSchema: EnumSchema<KeyLocation> = s.enumOf<KeyLocation>(KeyLocation);
