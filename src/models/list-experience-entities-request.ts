import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListExperienceEntitiesRequest = {
  /** The identifier of your Amazon Kendra experience. */
  id: string;
  /** The identifier of the index for your Amazon Kendra experience. */
  indexId: string;
  /**
   * If the previous response was incomplete (because there is more data to retrieve), Amazon Kendra
   * returns a pagination token in the response. You can use this pagination token to retrieve the
   * next set of users or groups.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listExperienceEntitiesRequestSchema: Schema<ListExperienceEntitiesRequest> =
  s.object<ListExperienceEntitiesRequest>(
    {
      id: s.string(),
      indexId: s.string(),
      nextToken: s.optional(s.string()),
      _keysMap: {
        id: "Id",
        indexId: "IndexId",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
