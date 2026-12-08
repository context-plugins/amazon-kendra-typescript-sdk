import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DataSourceSyncJobMetrics = {
  /** The number of documents added from the data source up to now in the data source sync. */
  documentsAdded?: string;
  /** The number of documents modified in the data source up to now in the data source sync run. */
  documentsModified?: string;
  /** The number of documents deleted from the data source up to now in the data source sync run. */
  documentsDeleted?: string;
  /**
   * The number of documents that failed to sync from the data source up to now in the data source
   * sync run.
   */
  documentsFailed?: string;
  /** The current number of documents crawled by the current sync job in the data source. */
  documentsScanned?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataSourceSyncJobMetricsSchema: Schema<DataSourceSyncJobMetrics> =
  s.object<DataSourceSyncJobMetrics>(
    {
      documentsAdded: s.optional(s.string()),
      documentsModified: s.optional(s.string()),
      documentsDeleted: s.optional(s.string()),
      documentsFailed: s.optional(s.string()),
      documentsScanned: s.optional(s.string()),
      _keysMap: {
        documentsAdded: "DocumentsAdded",
        documentsModified: "DocumentsModified",
        documentsDeleted: "DocumentsDeleted",
        documentsFailed: "DocumentsFailed",
        documentsScanned: "DocumentsScanned",
      },
    },
    { additionalProperties: s.json() },
  );
