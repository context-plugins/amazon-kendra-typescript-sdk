import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FeaturedDocument = {
  /**
   * The identifier of the document to feature in the search results. You can use the Query API to
   * search for specific documents with their document IDs included in the result items, or you can
   * use the console.
   */
  id?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const featuredDocumentSchema: Schema<FeaturedDocument> = s.object<FeaturedDocument>(
  {
    id: s.optional(s.string()),
    _keysMap: {
      id: "Id",
    },
  },
  { additionalProperties: s.json() },
);
