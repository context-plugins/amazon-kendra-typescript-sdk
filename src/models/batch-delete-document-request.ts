import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataSourceSyncJobMetricTargetSchema,
  type DataSourceSyncJobMetricTarget,
} from "./data-source-sync-job-metric-target.js";

export type BatchDeleteDocumentRequest = {
  /** The identifier of the index that contains the documents to delete. */
  indexId: string;
  /** One or more identifiers for documents to delete from the index. */
  documentIdList: string[];
  dataSourceSyncJobMetricTarget?: DataSourceSyncJobMetricTarget;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchDeleteDocumentRequestSchema: Schema<BatchDeleteDocumentRequest> =
  s.object<BatchDeleteDocumentRequest>(
    {
      indexId: s.string(),
      documentIdList: s.array(s.string()),
      dataSourceSyncJobMetricTarget: s.optional(s.lazy(() => dataSourceSyncJobMetricTargetSchema)),
      _keysMap: {
        indexId: "IndexId",
        documentIdList: "DocumentIdList",
        dataSourceSyncJobMetricTarget: "DataSourceSyncJobMetricTarget",
      },
    },
    { additionalProperties: s.json() },
  );
