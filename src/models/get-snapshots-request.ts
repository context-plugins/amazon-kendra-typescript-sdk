import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { intervalSchema, type Interval } from "./interval.js";
import { metricTypeSchema, type MetricType } from "./metric-type.js";

export type GetSnapshotsRequest = {
  /** The identifier of the index to get search metrics data. */
  indexId: string;
  /**
   * The time interval or time window to get search metrics data. The time interval uses the time
   * zone of your index. You can view data in the following time windows: THIS_WEEK: The current
   * week, starting on the Sunday and ending on the day before the current date. ONE_WEEK_AGO: The
   * previous week, starting on the Sunday and ending on the following Saturday. TWO_WEEKS_AGO: The
   * week before the previous week, starting on the Sunday and ending on the following Saturday.
   * THIS_MONTH: The current month, starting on the first day of the month and ending on the day
   * before the current date. ONE_MONTH_AGO: Th
   */
  interval: Interval;
  /**
   * The metric you want to retrieve. You can specify only one metric per call. For more information
   * about the metrics you can view, see Gaining insights with search analytics.
   */
  metricType: MetricType;
  /**
   * If the previous response was incomplete (because there is more data to retrieve), Amazon Kendra
   * returns a pagination token in the response. You can use this pagination token to retrieve the
   * next set of search metrics data.
   */
  nextToken?: string;
  /** The maximum number of returned data for the metric. */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getSnapshotsRequestSchema: Schema<GetSnapshotsRequest> = s.object<GetSnapshotsRequest>(
  {
    indexId: s.string(),
    interval: intervalSchema,
    metricType: metricTypeSchema,
    nextToken: s.optional(s.string()),
    maxResults: s.optional(s.int()),
    _keysMap: {
      indexId: "IndexId",
      interval: "Interval",
      metricType: "MetricType",
      nextToken: "NextToken",
      maxResults: "MaxResults",
    },
  },
  { additionalProperties: s.json() },
);
