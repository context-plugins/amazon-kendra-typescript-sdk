import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StopDataSourceSyncJobRequest = {
  /** The identifier of the data source connector for which to stop the synchronization jobs. */
  id: string;
  /** The identifier of the index used with the data source connector. */
  indexId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stopDataSourceSyncJobRequestSchema: Schema<StopDataSourceSyncJobRequest> =
  s.object<StopDataSourceSyncJobRequest>(
    {
      id: s.string(),
      indexId: s.string(),
      _keysMap: {
        id: "Id",
        indexId: "IndexId",
      },
    },
    { additionalProperties: s.json() },
  );
