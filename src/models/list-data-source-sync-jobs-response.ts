import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataSourceSyncJobSchema, type DataSourceSyncJob } from "./data-source-sync-job.js";

export type ListDataSourceSyncJobsResponse = {
  /** A history of synchronization jobs for the data source connector. */
  history?: DataSourceSyncJob[];
  /**
   * If the response is truncated, Amazon Kendra returns this token that you can use in the
   * subsequent request to retrieve the next set of jobs.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listDataSourceSyncJobsResponseSchema: Schema<ListDataSourceSyncJobsResponse> =
  s.object<ListDataSourceSyncJobsResponse>(
    {
      history: s.optional(s.array(s.lazy(() => dataSourceSyncJobSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        history: "History",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
