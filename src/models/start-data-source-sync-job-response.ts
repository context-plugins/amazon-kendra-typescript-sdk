import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StartDataSourceSyncJobResponse = {
  /** Identifies a particular synchronization job. */
  executionId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startDataSourceSyncJobResponseSchema: Schema<StartDataSourceSyncJobResponse> =
  s.object<StartDataSourceSyncJobResponse>(
    {
      executionId: s.optional(s.string()),
      _keysMap: {
        executionId: "ExecutionId",
      },
    },
    { additionalProperties: s.json() },
  );
