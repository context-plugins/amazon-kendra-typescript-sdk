import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { documentAttributeSchema, type DocumentAttribute } from "./document-attribute.js";

export type SourceDocument = {
  /** The identifier of the document used for a query suggestion. */
  documentId?: string;
  /** The document fields/attributes used for a query suggestion. */
  suggestionAttributes?: string[];
  /**
   * The additional fields/attributes to include in the response. You can use additional fields to
   * provide extra information in the response. Additional fields are not used to based suggestions
   * on.
   */
  additionalAttributes?: DocumentAttribute[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sourceDocumentSchema: Schema<SourceDocument> = s.object<SourceDocument>(
  {
    documentId: s.optional(s.string()),
    suggestionAttributes: s.optional(s.array(s.string())),
    additionalAttributes: s.optional(s.array(s.lazy(() => documentAttributeSchema))),
    _keysMap: {
      documentId: "DocumentId",
      suggestionAttributes: "SuggestionAttributes",
      additionalAttributes: "AdditionalAttributes",
    },
  },
  { additionalProperties: s.json() },
);
