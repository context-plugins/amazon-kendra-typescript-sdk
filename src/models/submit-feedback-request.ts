import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { clickFeedbackSchema, type ClickFeedback } from "./click-feedback.js";
import { relevanceFeedbackSchema, type RelevanceFeedback } from "./relevance-feedback.js";

export type SubmitFeedbackRequest = {
  /** The identifier of the index that was queried. */
  indexId: string;
  /**
   * The identifier of the specific query for which you are submitting feedback. The query ID is
   * returned in the response to the Query API.
   */
  queryId: string;
  /** Tells Amazon Kendra that a particular search result link was chosen by the user. */
  clickFeedbackItems?: ClickFeedback[];
  /**
   * Provides Amazon Kendra with relevant or not relevant feedback for whether a particular item was
   * relevant to the search.
   */
  relevanceFeedbackItems?: RelevanceFeedback[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const submitFeedbackRequestSchema: Schema<SubmitFeedbackRequest> = s.object<SubmitFeedbackRequest>(
  {
    indexId: s.string(),
    queryId: s.string(),
    clickFeedbackItems: s.optional(s.array(s.lazy(() => clickFeedbackSchema))),
    relevanceFeedbackItems: s.optional(s.array(s.lazy(() => relevanceFeedbackSchema))),
    _keysMap: {
      indexId: "IndexId",
      queryId: "QueryId",
      clickFeedbackItems: "ClickFeedbackItems",
      relevanceFeedbackItems: "RelevanceFeedbackItems",
    },
  },
  { additionalProperties: s.json() },
);
