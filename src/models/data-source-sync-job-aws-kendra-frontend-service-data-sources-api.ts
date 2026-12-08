import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataSourceSyncJobMetricsSchema,
  type DataSourceSyncJobMetrics,
} from "./data-source-sync-job-metrics.js";
import { errorCodeSchema, type ErrorCode } from "./error-code.js";
import {
  statusDataSourceSyncJobSchema,
  type StatusDataSourceSyncJob,
} from "./status-data-source-sync-job.js";

export type DataSourceSyncJobAwsKendraFrontendServiceDataSourcesApi = {
  /** A identifier for the synchronization job. */
  executionId?: string;
  /** The Unix timestamp when the synchronization job started. */
  startTime?: Date;
  /** The Unix timestamp when the synchronization job completed. */
  endTime?: Date;
  /**
   * The execution status of the synchronization job. When the Status field is set to SUCCEEDED, the
   * synchronization job is done. If the status code is set to FAILED, the ErrorCode and
   * ErrorMessage fields give you the reason for the failure.
   */
  status?: StatusDataSourceSyncJob;
  /**
   * If the Status field is set to ERROR, the ErrorMessage field contains a description of the error
   * that caused the synchronization to fail.
   */
  errorMessage?: string;
  /**
   * If the Status field is set to FAILED, the ErrorCode field indicates the reason the
   * synchronization failed.
   */
  errorCode?: ErrorCode;
  /**
   * If the reason that the synchronization failed is due to an error with the underlying data
   * source, this field contains a code that identifies the error.
   */
  dataSourceErrorCode?: string;
  metrics?: DataSourceSyncJobMetrics;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataSourceSyncJobAwsKendraFrontendServiceDataSourcesApiSchema: Schema<DataSourceSyncJobAwsKendraFrontendServiceDataSourcesApi> =
  s.object<DataSourceSyncJobAwsKendraFrontendServiceDataSourcesApi>(
    {
      executionId: s.optional(s.string()),
      startTime: s.optional(s.dateTime()),
      endTime: s.optional(s.dateTime()),
      status: s.optional(s.lazy(() => statusDataSourceSyncJobSchema)),
      errorMessage: s.optional(s.string()),
      errorCode: s.optional(s.lazy(() => errorCodeSchema)),
      dataSourceErrorCode: s.optional(s.string()),
      metrics: s.optional(s.lazy(() => dataSourceSyncJobMetricsSchema)),
      _keysMap: {
        executionId: "ExecutionId",
        startTime: "StartTime",
        endTime: "EndTime",
        status: "Status",
        errorMessage: "ErrorMessage",
        errorCode: "ErrorCode",
        dataSourceErrorCode: "DataSourceErrorCode",
        metrics: "Metrics",
      },
    },
    { additionalProperties: s.json() },
  );
