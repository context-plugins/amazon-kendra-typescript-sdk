import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { documentAttributeSchema, type DocumentAttribute } from "./document-attribute.js";
import { textWithHighlightsSchema, type TextWithHighlights } from "./text-with-highlights.js";

export type ExpandedResultItem = {
  /** The identifier for the expanded result. */
  id?: string;
  /** The idenitifier of the document. */
  documentId?: string;
  documentTitle?: TextWithHighlights;
  documentExcerpt?: TextWithHighlights;
  /** The URI of the original location of the document. */
  documentUri?: string;
  /**
   * An array of document attributes assigned to a document in the search results. For example, the
   * document author ("_author") or the source URI ("_source_uri") of the document.
   */
  documentAttributes?: DocumentAttribute[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const expandedResultItemSchema: Schema<ExpandedResultItem> = s.object<ExpandedResultItem>(
  {
    id: s.optional(s.string()),
    documentId: s.optional(s.string()),
    documentTitle: s.optional(s.lazy(() => textWithHighlightsSchema)),
    documentExcerpt: s.optional(s.lazy(() => textWithHighlightsSchema)),
    documentUri: s.optional(s.string()),
    documentAttributes: s.optional(s.array(s.lazy(() => documentAttributeSchema))),
    _keysMap: {
      id: "Id",
      documentId: "DocumentId",
      documentTitle: "DocumentTitle",
      documentExcerpt: "DocumentExcerpt",
      documentUri: "DocumentURI",
      documentAttributes: "DocumentAttributes",
    },
  },
  { additionalProperties: s.json() },
);
