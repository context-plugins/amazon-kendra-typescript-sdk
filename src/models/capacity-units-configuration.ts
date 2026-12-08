import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CapacityUnitsConfiguration = {
  /**
   * The amount of extra storage capacity for an index. A single capacity unit provides 30 GB of
   * storage space or 100,000 documents, whichever is reached first. You can add up to 100 extra
   * capacity units.
   */
  storageCapacityUnits: number;
  /**
   * The amount of extra query capacity for an index and GetQuerySuggestions capacity. A single
   * extra capacity unit for an index provides 0.1 queries per second or approximately 8,000 queries
   * per day. You can add up to 100 extra capacity units. GetQuerySuggestions capacity is five times
   * the provisioned query capacity for an index, or the base capacity of 2.5 calls per second,
   * whichever is higher. For example, the base capacity for an index is 0.1 queries per second, and
   * GetQuerySuggestions capacity has a base of 2.5 calls per second. If you add another 0.1 queries
   * per second to total 0.2 queries pe
   */
  queryCapacityUnits: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const capacityUnitsConfigurationSchema: Schema<CapacityUnitsConfiguration> =
  s.object<CapacityUnitsConfiguration>(
    {
      storageCapacityUnits: s.int(),
      queryCapacityUnits: s.int(),
      _keysMap: {
        storageCapacityUnits: "StorageCapacityUnits",
        queryCapacityUnits: "QueryCapacityUnits",
      },
    },
    { additionalProperties: s.json() },
  );
