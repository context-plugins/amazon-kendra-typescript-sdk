import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FeaturedDocumentWithMetadata = {
  /**
   * The identifier of the featured document with its metadata. You can use the Query API to search
   * for specific documents with their document IDs included in the result items, or you can use the
   * console.
   */
  id?: string;
  /** The main title of the featured document. */
  title?: string;
  /** The source URI location of the featured document. */
  uri?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const featuredDocumentWithMetadataSchema: Schema<FeaturedDocumentWithMetadata> =
  s.object<FeaturedDocumentWithMetadata>(
    {
      id: s.optional(s.string()),
      title: s.optional(s.string()),
      uri: s.optional(s.string()),
      _keysMap: {
        id: "Id",
        title: "Title",
        uri: "URI",
      },
    },
    { additionalProperties: s.json() },
  );
