import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { timeRangeSchema, type TimeRange } from "./time-range.js";

export type GetSnapshotsResponse = {
  snapShotTimeFilter?: TimeRange;
  /** The column headers for the search metrics data. */
  snapshotsDataHeader?: string[];
  /** The search metrics data. The data returned depends on the metric type you requested. */
  snapshotsData?: string[][];
  /**
   * If the response is truncated, Amazon Kendra returns this token, which you can use in a later
   * request to retrieve the next set of search metrics data.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getSnapshotsResponseSchema: Schema<GetSnapshotsResponse> = s.object<GetSnapshotsResponse>(
  {
    snapShotTimeFilter: s.optional(s.lazy(() => timeRangeSchema)),
    snapshotsDataHeader: s.optional(s.array(s.string())),
    snapshotsData: s.optional(s.array(s.array(s.string()))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      snapShotTimeFilter: "SnapShotTimeFilter",
      snapshotsDataHeader: "SnapshotsDataHeader",
      snapshotsData: "SnapshotsData",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
