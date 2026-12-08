import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListAccessControlConfigurationsRequest = {
  /** The identifier of the index for the access control configuration. */
  indexId: string;
  /**
   * If the previous response was incomplete (because there's more data to retrieve), Amazon Kendra
   * returns a pagination token in the response. You can use this pagination token to retrieve the
   * next set of access control configurations.
   */
  nextToken?: string;
  /** The maximum number of access control configurations to return. */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAccessControlConfigurationsRequestSchema: Schema<ListAccessControlConfigurationsRequest> =
  s.object<ListAccessControlConfigurationsRequest>(
    {
      indexId: s.string(),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      _keysMap: {
        indexId: "IndexId",
        nextToken: "NextToken",
        maxResults: "MaxResults",
      },
    },
    { additionalProperties: s.json() },
  );
