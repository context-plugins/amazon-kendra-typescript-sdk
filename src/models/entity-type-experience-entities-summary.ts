import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Shows the type as User or Group. */
export const EntityTypeExperienceEntitiesSummary = {
  User: "USER",
  Group: "GROUP",
} as const;
export type EntityTypeExperienceEntitiesSummary =
  | (typeof EntityTypeExperienceEntitiesSummary)[keyof typeof EntityTypeExperienceEntitiesSummary]
  | (string & {});

export const entityTypeExperienceEntitiesSummarySchema: EnumSchema<EntityTypeExperienceEntitiesSummary> =
  s.enumOf<EntityTypeExperienceEntitiesSummary>(EntityTypeExperienceEntitiesSummary);
