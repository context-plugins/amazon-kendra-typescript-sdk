import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FailedEntity = {
  /**
   * The identifier of the user or group in your IAM Identity Center identity source. For example, a
   * user ID could be an email.
   */
  entityId?: string;
  /**
   * The reason the user or group in your IAM Identity Center identity source failed to properly
   * configure with your Amazon Kendra experience.
   */
  errorMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const failedEntitySchema: Schema<FailedEntity> = s.object<FailedEntity>(
  {
    entityId: s.optional(s.string()),
    errorMessage: s.optional(s.string()),
    _keysMap: {
      entityId: "EntityId",
      errorMessage: "ErrorMessage",
    },
  },
  { additionalProperties: s.json() },
);
