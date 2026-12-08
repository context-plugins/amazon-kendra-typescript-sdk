import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { groupOrderingIdSummarySchema, type GroupOrderingIdSummary } from "./group-ordering-id-summary.js";

export type DescribePrincipalMappingResponse = {
  /**
   * Shows the identifier of the index to see information on the processing of PUT and DELETE
   * actions for mapping users to their groups.
   */
  indexId?: string;
  /**
   * Shows the identifier of the data source to see information on the processing of PUT and DELETE
   * actions for mapping users to their groups.
   */
  dataSourceId?: string;
  /**
   * Shows the identifier of the group to see information on the processing of PUT and DELETE
   * actions for mapping users to their groups.
   */
  groupId?: string;
  /**
   * Shows the following information on the processing of PUT and DELETE actions for mapping users
   * to their groups: Status—the status can be either PROCESSING, SUCCEEDED, DELETING, DELETED, or
   * FAILED. Last updated—the last date-time an action was updated. Received—the last date-time an
   * action was received or submitted. Ordering ID—the latest action that should process and apply
   * after other actions. Failure reason—the reason an action could not be processed.
   */
  groupOrderingIdSummaries?: GroupOrderingIdSummary[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describePrincipalMappingResponseSchema: Schema<DescribePrincipalMappingResponse> =
  s.object<DescribePrincipalMappingResponse>(
    {
      indexId: s.optional(s.string()),
      dataSourceId: s.optional(s.string()),
      groupId: s.optional(s.string()),
      groupOrderingIdSummaries: s.optional(s.array(s.lazy(() => groupOrderingIdSummarySchema))),
      _keysMap: {
        indexId: "IndexId",
        dataSourceId: "DataSourceId",
        groupId: "GroupId",
        groupOrderingIdSummaries: "GroupOrderingIdSummaries",
      },
    },
    { additionalProperties: s.json() },
  );
