import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The metric you want to retrieve. You can specify only one metric per call. For more information
 * about the metrics you can view, see Gaining insights with search analytics.
 */
export const MetricType = {
  QueriesByCount: "QUERIES_BY_COUNT",
  QueriesByZeroClickRate: "QUERIES_BY_ZERO_CLICK_RATE",
  QueriesByZeroResultRate: "QUERIES_BY_ZERO_RESULT_RATE",
  DocsByClickCount: "DOCS_BY_CLICK_COUNT",
  AggQueryDocMetrics: "AGG_QUERY_DOC_METRICS",
  TrendQueryDocMetrics: "TREND_QUERY_DOC_METRICS",
} as const;
export type MetricType = (typeof MetricType)[keyof typeof MetricType] | (string & {});

export const metricTypeSchema: EnumSchema<MetricType> = s.enumOf<MetricType>(MetricType);
