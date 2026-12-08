import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { entityDisplayDataSchema, type EntityDisplayData } from "./entity-display-data.js";
import {
  entityTypeExperienceEntitiesSummarySchema,
  type EntityTypeExperienceEntitiesSummary,
} from "./entity-type-experience-entities-summary.js";

export type ExperienceEntitiesSummary = {
  /**
   * The identifier of a user or group in your IAM Identity Center identity source. For example, a
   * user ID could be an email.
   */
  entityId?: string;
  /** Shows the type as User or Group. */
  entityType?: EntityTypeExperienceEntitiesSummary;
  displayData?: EntityDisplayData;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const experienceEntitiesSummarySchema: Schema<ExperienceEntitiesSummary> =
  s.object<ExperienceEntitiesSummary>(
    {
      entityId: s.optional(s.string()),
      entityType: s.optional(s.lazy(() => entityTypeExperienceEntitiesSummarySchema)),
      displayData: s.optional(s.lazy(() => entityDisplayDataSchema)),
      _keysMap: {
        entityId: "EntityId",
        entityType: "EntityType",
        displayData: "DisplayData",
      },
    },
    { additionalProperties: s.json() },
  );
