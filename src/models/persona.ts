import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The persona that defines the specific permissions of the user or group in your IAM Identity
 * Center identity source. The available personas or access roles are Owner and Viewer. For more
 * information on these personas, see Providing access to your search page.
 */
export const Persona = {
  Owner: "OWNER",
  Viewer: "VIEWER",
} as const;
export type Persona = (typeof Persona)[keyof typeof Persona] | (string & {});

export const personaSchema: EnumSchema<Persona> = s.enumOf<Persona>(Persona);
