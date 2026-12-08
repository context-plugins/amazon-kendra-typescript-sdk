import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  entityPersonaConfigurationSchema,
  type EntityPersonaConfiguration,
} from "./entity-persona-configuration.js";

export type AssociatePersonasToEntitiesRequest = {
  /** The identifier of your Amazon Kendra experience. */
  id: string;
  /** The identifier of the index for your Amazon Kendra experience. */
  indexId: string;
  /**
   * The personas that define the specific permissions of users or groups in your IAM Identity
   * Center identity source. The available personas or access roles are Owner and Viewer. For more
   * information on these personas, see Providing access to your search page.
   */
  personas: EntityPersonaConfiguration[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const associatePersonasToEntitiesRequestSchema: Schema<AssociatePersonasToEntitiesRequest> =
  s.object<AssociatePersonasToEntitiesRequest>(
    {
      id: s.string(),
      indexId: s.string(),
      personas: s.array(s.lazy(() => entityPersonaConfigurationSchema)),
      _keysMap: {
        id: "Id",
        indexId: "IndexId",
        personas: "Personas",
      },
    },
    { additionalProperties: s.json() },
  );
