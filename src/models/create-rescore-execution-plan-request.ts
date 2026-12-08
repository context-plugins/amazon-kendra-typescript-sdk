import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  kendraRankingCapacityUnitsConfigurationSchema,
  type KendraRankingCapacityUnitsConfiguration,
} from "./kendra-ranking-capacity-units-configuration.js";
import { kendraRankingTagSchema, type KendraRankingTag } from "./kendra-ranking-tag.js";

export type CreateRescoreExecutionPlanRequest = {
  /** A name for the rescore execution plan. */
  name: string;
  /** A description for the rescore execution plan. */
  description?: string;
  capacityUnits?: KendraRankingCapacityUnitsConfiguration;
  /**
   * A list of key-value pairs that identify or categorize your rescore execution plan. You can also
   * use tags to help control access to the rescore execution plan. Tag keys and values can consist
   * of Unicode letters, digits, white space, and any of the following symbols: _ . : / = + - \@.
   */
  tags?: KendraRankingTag[];
  /**
   * A token that you provide to identify the request to create a rescore execution plan. Multiple
   * calls to the CreateRescoreExecutionPlanRequest API with the same client token will create only
   * one rescore execution plan.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createRescoreExecutionPlanRequestSchema: Schema<CreateRescoreExecutionPlanRequest> =
  s.object<CreateRescoreExecutionPlanRequest>(
    {
      name: s.string(),
      description: s.optional(s.string()),
      capacityUnits: s.optional(s.lazy(() => kendraRankingCapacityUnitsConfigurationSchema)),
      tags: s.optional(s.array(s.lazy(() => kendraRankingTagSchema))),
      clientToken: s.optional(s.string()),
      _keysMap: {
        name: "Name",
        description: "Description",
        capacityUnits: "CapacityUnits",
        tags: "Tags",
        clientToken: "ClientToken",
      },
    },
    { additionalProperties: s.json() },
  );
