import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { kendraRankingDocumentSchema, type KendraRankingDocument } from "./kendra-ranking-document.js";

export type RescoreRequest = {
  /**
   * The identifier of the rescore execution plan. A rescore execution plan is an Amazon Kendra
   * Intelligent Ranking resource used for provisioning the Rescore API.
   */
  rescoreExecutionPlanId: string;
  /** The input query from the search service. */
  searchQuery: string;
  /** The list of documents for Amazon Kendra Intelligent Ranking to rescore or rank on. */
  documents: KendraRankingDocument[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rescoreRequestSchema: Schema<RescoreRequest> = s.object<RescoreRequest>(
  {
    rescoreExecutionPlanId: s.string(),
    searchQuery: s.string(),
    documents: s.array(s.lazy(() => kendraRankingDocumentSchema)),
    _keysMap: {
      rescoreExecutionPlanId: "RescoreExecutionPlanId",
      searchQuery: "SearchQuery",
      documents: "Documents",
    },
  },
  { additionalProperties: s.json() },
);
