import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type KendraRankingCapacityUnitsConfiguration = {
  /**
   * The amount of extra capacity for your rescore execution plan. A single extra capacity unit for
   * a rescore execution plan provides 0.01 rescore requests per second. You can add up to 1000
   * extra capacity units.
   */
  rescoreCapacityUnits: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const kendraRankingCapacityUnitsConfigurationSchema: Schema<KendraRankingCapacityUnitsConfiguration> =
  s.object<KendraRankingCapacityUnitsConfiguration>(
    {
      rescoreCapacityUnits: s.int(),
      _keysMap: {
        rescoreCapacityUnits: "RescoreCapacityUnits",
      },
    },
    { additionalProperties: s.json() },
  );
