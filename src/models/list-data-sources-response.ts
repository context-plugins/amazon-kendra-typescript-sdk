import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataSourceSummarySchema, type DataSourceSummary } from "./data-source-summary.js";

export type ListDataSourcesResponse = {
  /** An array of summary information for one or more data source connector. */
  summaryItems?: DataSourceSummary[];
  /**
   * If the response is truncated, Amazon Kendra returns this token that you can use in the
   * subsequent request to retrieve the next set of data source connectors.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listDataSourcesResponseSchema: Schema<ListDataSourcesResponse> =
  s.object<ListDataSourcesResponse>(
    {
      summaryItems: s.optional(s.array(s.lazy(() => dataSourceSummarySchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        summaryItems: "SummaryItems",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
