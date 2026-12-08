import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusFilterSchema, type StatusFilter } from "./status-filter.js";
import { timeRangeSchema, type TimeRange } from "./time-range.js";

export type ListDataSourceSyncJobsRequest = {
  /** The identifier of the data source connector. */
  id: string;
  /** The identifier of the index used with the data source connector. */
  indexId: string;
  /**
   * If the previous response was incomplete (because there is more data to retrieve), Amazon Kendra
   * returns a pagination token in the response. You can use this pagination token to retrieve the
   * next set of jobs.
   */
  nextToken?: string;
  /**
   * The maximum number of synchronization jobs to return in the response. If there are fewer
   * results in the list, this response contains only the actual results.
   */
  maxResults?: number;
  startTimeFilter?: TimeRange;
  /** Only returns synchronization jobs with the Status field equal to the specified status. */
  statusFilter?: StatusFilter;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listDataSourceSyncJobsRequestSchema: Schema<ListDataSourceSyncJobsRequest> =
  s.object<ListDataSourceSyncJobsRequest>(
    {
      id: s.string(),
      indexId: s.string(),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      startTimeFilter: s.optional(s.lazy(() => timeRangeSchema)),
      statusFilter: s.optional(s.lazy(() => statusFilterSchema)),
      _keysMap: {
        id: "Id",
        indexId: "IndexId",
        nextToken: "NextToken",
        maxResults: "MaxResults",
        startTimeFilter: "StartTimeFilter",
        statusFilter: "StatusFilter",
      },
    },
    { additionalProperties: s.json() },
  );
