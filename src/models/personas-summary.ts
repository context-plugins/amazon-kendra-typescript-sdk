import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { personaSchema, type Persona } from "./persona.js";

export type PersonasSummary = {
  /**
   * The identifier of a user or group in your IAM Identity Center identity source. For example, a
   * user ID could be an email.
   */
  entityId?: string;
  /**
   * The persona that defines the specific permissions of the user or group in your IAM Identity
   * Center identity source. The available personas or access roles are Owner and Viewer. For more
   * information on these personas, see Providing access to your search page.
   */
  persona?: Persona;
  /** The Unix timestamp when the summary information was created. */
  createdAt?: Date;
  /** The Unix timestamp when the summary information was last updated. */
  updatedAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const personasSummarySchema: Schema<PersonasSummary> = s.object<PersonasSummary>(
  {
    entityId: s.optional(s.string()),
    persona: s.optional(s.lazy(() => personaSchema)),
    createdAt: s.optional(s.dateTime()),
    updatedAt: s.optional(s.dateTime()),
    _keysMap: {
      entityId: "EntityId",
      persona: "Persona",
      createdAt: "CreatedAt",
      updatedAt: "UpdatedAt",
    },
  },
  { additionalProperties: s.json() },
);
