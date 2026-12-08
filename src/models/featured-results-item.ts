import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  additionalResultAttributeSchema,
  type AdditionalResultAttribute,
} from "./additional-result-attribute.js";
import { documentAttributeSchema, type DocumentAttribute } from "./document-attribute.js";
import { textWithHighlightsSchema, type TextWithHighlights } from "./text-with-highlights.js";
import { typeFeaturedResultsItemSchema, type TypeFeaturedResultsItem } from "./type-featured-results-item.js";

export type FeaturedResultsItem = {
  /** The identifier of the featured result. */
  id?: string;
  /**
   * The type of document within the featured result response. For example, a response could include
   * a question-answer type that's relevant to the query.
   */
  type?: TypeFeaturedResultsItem;
  /** One or more additional attributes associated with the featured result. */
  additionalAttributes?: AdditionalResultAttribute[];
  /** The identifier of the featured document. */
  documentId?: string;
  documentTitle?: TextWithHighlights;
  documentExcerpt?: TextWithHighlights;
  /** The source URI location of the featured document. */
  documentUri?: string;
  /**
   * An array of document attributes assigned to a featured document in the search results. For
   * example, the document author (_author) or the source URI (_source_uri) of the document.
   */
  documentAttributes?: DocumentAttribute[];
  /**
   * A token that identifies a particular featured result from a particular query. Use this token to
   * provide click-through feedback for the result. For more information, see Submitting feedback.
   */
  feedbackToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const featuredResultsItemSchema: Schema<FeaturedResultsItem> = s.object<FeaturedResultsItem>(
  {
    id: s.optional(s.string()),
    type: s.optional(s.lazy(() => typeFeaturedResultsItemSchema)),
    additionalAttributes: s.optional(s.array(s.lazy(() => additionalResultAttributeSchema))),
    documentId: s.optional(s.string()),
    documentTitle: s.optional(s.lazy(() => textWithHighlightsSchema)),
    documentExcerpt: s.optional(s.lazy(() => textWithHighlightsSchema)),
    documentUri: s.optional(s.string()),
    documentAttributes: s.optional(s.array(s.lazy(() => documentAttributeSchema))),
    feedbackToken: s.optional(s.string()),
    _keysMap: {
      id: "Id",
      type: "Type",
      additionalAttributes: "AdditionalAttributes",
      documentId: "DocumentId",
      documentTitle: "DocumentTitle",
      documentExcerpt: "DocumentExcerpt",
      documentUri: "DocumentURI",
      documentAttributes: "DocumentAttributes",
      feedbackToken: "FeedbackToken",
    },
  },
  { additionalProperties: s.json() },
);
