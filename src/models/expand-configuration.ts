import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ExpandConfiguration = {
  /**
   * The number of collapsed search result groups to expand. If you set this value to 10, for
   * example, only the first 10 out of 100 result groups will have expand functionality.
   */
  maxResultItemsToExpand?: number;
  /**
   * The number of expanded results to show per collapsed primary document. For instance, if you set
   * this value to 3, then at most 3 results per collapsed group will be displayed.
   */
  maxExpandedResultsPerItem?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const expandConfigurationSchema: Schema<ExpandConfiguration> = s.object<ExpandConfiguration>(
  {
    maxResultItemsToExpand: s.optional(s.int()),
    maxExpandedResultsPerItem: s.optional(s.int()),
    _keysMap: {
      maxResultItemsToExpand: "MaxResultItemsToExpand",
      maxExpandedResultsPerItem: "MaxExpandedResultsPerItem",
    },
  },
  { additionalProperties: s.json() },
);
