import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusQuerySuggestionsBlockListSummarySchema,
  type StatusQuerySuggestionsBlockListSummary,
} from "./status-query-suggestions-block-list-summary.js";

export type QuerySuggestionsBlockListSummary = {
  /** The identifier of a block list. */
  id?: string;
  /** The name of the block list. */
  name?: string;
  /** The status of the block list. */
  status?: StatusQuerySuggestionsBlockListSummary;
  /** The Unix timestamp when the block list was created. */
  createdAt?: Date;
  /** The Unix timestamp when the block list was last updated. */
  updatedAt?: Date;
  /** The number of items in the block list file. */
  itemCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const querySuggestionsBlockListSummarySchema: Schema<QuerySuggestionsBlockListSummary> =
  s.object<QuerySuggestionsBlockListSummary>(
    {
      id: s.optional(s.string()),
      name: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusQuerySuggestionsBlockListSummarySchema)),
      createdAt: s.optional(s.dateTime()),
      updatedAt: s.optional(s.dateTime()),
      itemCount: s.optional(s.int()),
      _keysMap: {
        id: "Id",
        name: "Name",
        status: "Status",
        createdAt: "CreatedAt",
        updatedAt: "UpdatedAt",
        itemCount: "ItemCount",
      },
    },
    { additionalProperties: s.json() },
  );
