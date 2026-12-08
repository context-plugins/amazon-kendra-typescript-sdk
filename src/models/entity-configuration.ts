import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { entityTypeSchema, type EntityType } from "./entity-type.js";

export type EntityConfiguration = {
  /**
   * The identifier of a user or group in your IAM Identity Center identity source. For example, a
   * user ID could be an email.
   */
  entityId: string;
  /** Specifies whether you are configuring a User or a Group. */
  entityType: EntityType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const entityConfigurationSchema: Schema<EntityConfiguration> = s.object<EntityConfiguration>(
  {
    entityId: s.string(),
    entityType: entityTypeSchema,
    _keysMap: {
      entityId: "EntityId",
      entityType: "EntityType",
    },
  },
  { additionalProperties: s.json() },
);
