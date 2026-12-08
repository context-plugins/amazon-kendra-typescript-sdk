import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  additionalResultAttributeSchema,
  type AdditionalResultAttribute,
} from "./additional-result-attribute.js";
import { collapsedResultDetailSchema, type CollapsedResultDetail } from "./collapsed-result-detail.js";
import { documentAttributeSchema, type DocumentAttribute } from "./document-attribute.js";
import { formatSchema, type Format } from "./format.js";
import { scoreAttributesSchema, type ScoreAttributes } from "./score-attributes.js";
import { tableExcerptSchema, type TableExcerpt } from "./table-excerpt.js";
import { textWithHighlightsSchema, type TextWithHighlights } from "./text-with-highlights.js";
import { typeQueryResultItemSchema, type TypeQueryResultItem } from "./type-query-result-item.js";

export type QueryResultItem = {
  /**
   * The unique identifier for the query result item id (Id) and the query result item document id
   * (DocumentId) combined. The value of this field changes with every request, even when you have
   * the same documents.
   */
  id?: string;
  /**
   * The type of document within the response. For example, a response could include a
   * question-answer that's relevant to the query.
   */
  type?: TypeQueryResultItem;
  /**
   * If the Type of document within the response is ANSWER, then it is either a TABLE answer or TEXT
   * answer. If it's a table answer, a table excerpt is returned in TableExcerpt. If it's a text
   * answer, a text excerpt is returned in DocumentExcerpt.
   */
  format?: Format;
  /** One or more additional fields/attributes associated with the query result. */
  additionalAttributes?: AdditionalResultAttribute[];
  /** The identifier for the document. */
  documentId?: string;
  documentTitle?: TextWithHighlights;
  documentExcerpt?: TextWithHighlights;
  /** The URI of the original location of the document. */
  documentUri?: string;
  /**
   * An array of document fields/attributes assigned to a document in the search results. For
   * example, the document author (_author) or the source URI (_source_uri) of the document.
   */
  documentAttributes?: DocumentAttribute[];
  scoreAttributes?: ScoreAttributes;
  /**
   * A token that identifies a particular result from a particular query. Use this token to provide
   * click-through feedback for the result. For more information, see Submitting feedback.
   */
  feedbackToken?: string;
  tableExcerpt?: TableExcerpt;
  collapsedResultDetail?: CollapsedResultDetail;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const queryResultItemSchema: Schema<QueryResultItem> = s.object<QueryResultItem>(
  {
    id: s.optional(s.string()),
    type: s.optional(s.lazy(() => typeQueryResultItemSchema)),
    format: s.optional(s.lazy(() => formatSchema)),
    additionalAttributes: s.optional(s.array(s.lazy(() => additionalResultAttributeSchema))),
    documentId: s.optional(s.string()),
    documentTitle: s.optional(s.lazy(() => textWithHighlightsSchema)),
    documentExcerpt: s.optional(s.lazy(() => textWithHighlightsSchema)),
    documentUri: s.optional(s.string()),
    documentAttributes: s.optional(s.array(s.lazy(() => documentAttributeSchema))),
    scoreAttributes: s.optional(s.lazy(() => scoreAttributesSchema)),
    feedbackToken: s.optional(s.string()),
    tableExcerpt: s.optional(s.lazy(() => tableExcerptSchema)),
    collapsedResultDetail: s.optional(s.lazy(() => collapsedResultDetailSchema)),
    _keysMap: {
      id: "Id",
      type: "Type",
      format: "Format",
      additionalAttributes: "AdditionalAttributes",
      documentId: "DocumentId",
      documentTitle: "DocumentTitle",
      documentExcerpt: "DocumentExcerpt",
      documentUri: "DocumentURI",
      documentAttributes: "DocumentAttributes",
      scoreAttributes: "ScoreAttributes",
      feedbackToken: "FeedbackToken",
      tableExcerpt: "TableExcerpt",
      collapsedResultDetail: "CollapsedResultDetail",
    },
  },
  { additionalProperties: s.json() },
);
