import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { documentAttributeSchema, type DocumentAttribute } from "./document-attribute.js";
import { scoreAttributesSchema, type ScoreAttributes } from "./score-attributes.js";

export type RetrieveResultItem = {
  /** The identifier of the relevant passage result. */
  id?: string;
  /** The identifier of the document. */
  documentId?: string;
  /** The title of the document. */
  documentTitle?: string;
  /** The contents of the relevant passage. */
  content?: string;
  /** The URI of the original location of the document. */
  documentUri?: string;
  /**
   * An array of document fields/attributes assigned to a document in the search results. For
   * example, the document author (_author) or the source URI (_source_uri) of the document.
   */
  documentAttributes?: DocumentAttribute[];
  scoreAttributes?: ScoreAttributes;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const retrieveResultItemSchema: Schema<RetrieveResultItem> = s.object<RetrieveResultItem>(
  {
    id: s.optional(s.string()),
    documentId: s.optional(s.string()),
    documentTitle: s.optional(s.string()),
    content: s.optional(s.string()),
    documentUri: s.optional(s.string()),
    documentAttributes: s.optional(s.array(s.lazy(() => documentAttributeSchema))),
    scoreAttributes: s.optional(s.lazy(() => scoreAttributesSchema)),
    _keysMap: {
      id: "Id",
      documentId: "DocumentId",
      documentTitle: "DocumentTitle",
      content: "Content",
      documentUri: "DocumentURI",
      documentAttributes: "DocumentAttributes",
      scoreAttributes: "ScoreAttributes",
    },
  },
  { additionalProperties: s.json() },
);
