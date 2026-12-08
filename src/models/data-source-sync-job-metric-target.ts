import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DataSourceSyncJobMetricTarget = {
  /** The ID of the data source that is running the sync job. */
  dataSourceId: string;
  /**
   * The ID of the sync job that is running on the data source. If the ID of a sync job is not
   * provided and there is a sync job running, then the ID of this sync job is used and metrics are
   * generated for this sync job. If the ID of a sync job is not provided and there is no sync job
   * running, then no metrics are generated and documents are indexed/deleted at the index level
   * without sync job metrics included.
   */
  dataSourceSyncJobId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataSourceSyncJobMetricTargetSchema: Schema<DataSourceSyncJobMetricTarget> =
  s.object<DataSourceSyncJobMetricTarget>(
    {
      dataSourceId: s.string(),
      dataSourceSyncJobId: s.optional(s.string()),
      _keysMap: {
        dataSourceId: "DataSourceId",
        dataSourceSyncJobId: "DataSourceSyncJobId",
      },
    },
    { additionalProperties: s.json() },
  );
