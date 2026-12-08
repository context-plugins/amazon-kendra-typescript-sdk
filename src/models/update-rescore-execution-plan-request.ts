import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  kendraRankingCapacityUnitsConfigurationSchema,
  type KendraRankingCapacityUnitsConfiguration,
} from "./kendra-ranking-capacity-units-configuration.js";

export type UpdateRescoreExecutionPlanRequest = {
  /** The identifier of the rescore execution plan that you want to update. */
  id: string;
  /** A new name for the rescore execution plan. */
  name?: string;
  /** A new description for the rescore execution plan. */
  description?: string;
  capacityUnits?: KendraRankingCapacityUnitsConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateRescoreExecutionPlanRequestSchema: Schema<UpdateRescoreExecutionPlanRequest> =
  s.object<UpdateRescoreExecutionPlanRequest>(
    {
      id: s.string(),
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      capacityUnits: s.optional(s.lazy(() => kendraRankingCapacityUnitsConfigurationSchema)),
      _keysMap: {
        id: "Id",
        name: "Name",
        description: "Description",
        capacityUnits: "CapacityUnits",
      },
    },
    { additionalProperties: s.json() },
  );
