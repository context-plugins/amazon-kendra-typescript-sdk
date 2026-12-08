import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  attributeSuggestionsDescribeConfigSchema,
  type AttributeSuggestionsDescribeConfig,
} from "./attribute-suggestions-describe-config.js";
import { modeSchema, type Mode } from "./mode.js";
import {
  statusDescribeQuerySuggestionsConfigResponseSchema,
  type StatusDescribeQuerySuggestionsConfigResponse,
} from "./status-describe-query-suggestions-config-response.js";

export type DescribeQuerySuggestionsConfigResponse = {
  /**
   * Whether query suggestions are currently in ENABLED mode or LEARN_ONLY mode. By default, Amazon
   * Kendra enables query suggestions.LEARN_ONLY turns off query suggestions for your users. You can
   * change the mode using the UpdateQuerySuggestionsConfig API.
   */
  mode?: Mode;
  /**
   * Whether the status of query suggestions settings is currently ACTIVE or UPDATING. Active means
   * the current settings apply and Updating means your changed settings are in the process of
   * applying.
   */
  status?: StatusDescribeQuerySuggestionsConfigResponse;
  /** How recent your queries are in your query log time window (in days). */
  queryLogLookBackWindowInDays?: number;
  /**
   * TRUE to use all queries, otherwise use only queries that include user information to generate
   * the query suggestions.
   */
  includeQueriesWithoutUserInformation?: boolean;
  /**
   * The minimum number of unique users who must search a query in order for the query to be
   * eligible to suggest to your users.
   */
  minimumNumberOfQueryingUsers?: number;
  /**
   * The minimum number of times a query must be searched in order for the query to be eligible to
   * suggest to your users.
   */
  minimumQueryCount?: number;
  /**
   * The Unix timestamp when query suggestions for an index was last updated. Amazon Kendra
   * automatically updates suggestions every 24 hours, after you change a setting or after you apply
   * a block list.
   */
  lastSuggestionsBuildTime?: Date;
  /**
   * The Unix timestamp when query suggestions for an index was last cleared. After you clear
   * suggestions, Amazon Kendra learns new suggestions based on new queries added to the query log
   * from the time you cleared suggestions. Amazon Kendra only considers re-occurences of a query
   * from the time you cleared suggestions.
   */
  lastClearTime?: Date;
  /**
   * The current total count of query suggestions for an index. This count can change when you
   * update your query suggestions settings, if you filter out certain queries from suggestions
   * using a block list, and as the query log accumulates more queries for Amazon Kendra to learn
   * from. If the count is much lower than you expected, it could be because Amazon Kendra needs
   * more queries in the query history to learn from or your current query suggestions settings are
   * too strict.
   */
  totalSuggestionsCount?: number;
  attributeSuggestionsConfig?: AttributeSuggestionsDescribeConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeQuerySuggestionsConfigResponseSchema: Schema<DescribeQuerySuggestionsConfigResponse> =
  s.object<DescribeQuerySuggestionsConfigResponse>(
    {
      mode: s.optional(s.lazy(() => modeSchema)),
      status: s.optional(s.lazy(() => statusDescribeQuerySuggestionsConfigResponseSchema)),
      queryLogLookBackWindowInDays: s.optional(s.int()),
      includeQueriesWithoutUserInformation: s.optional(s.boolean()),
      minimumNumberOfQueryingUsers: s.optional(s.int()),
      minimumQueryCount: s.optional(s.int()),
      lastSuggestionsBuildTime: s.optional(s.dateTime()),
      lastClearTime: s.optional(s.dateTime()),
      totalSuggestionsCount: s.optional(s.int()),
      attributeSuggestionsConfig: s.optional(s.lazy(() => attributeSuggestionsDescribeConfigSchema)),
      _keysMap: {
        mode: "Mode",
        status: "Status",
        queryLogLookBackWindowInDays: "QueryLogLookBackWindowInDays",
        includeQueriesWithoutUserInformation: "IncludeQueriesWithoutUserInformation",
        minimumNumberOfQueryingUsers: "MinimumNumberOfQueryingUsers",
        minimumQueryCount: "MinimumQueryCount",
        lastSuggestionsBuildTime: "LastSuggestionsBuildTime",
        lastClearTime: "LastClearTime",
        totalSuggestionsCount: "TotalSuggestionsCount",
        attributeSuggestionsConfig: "AttributeSuggestionsConfig",
      },
    },
    { additionalProperties: s.json() },
  );
