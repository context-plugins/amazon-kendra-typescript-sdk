import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type KendraRankingDocument = {
  /** The identifier of the document from the search service. */
  id: string;
  /**
   * The optional group identifier of the document from the search service. Documents with the same
   * group identifier are grouped together and processed as one document within the service.
   */
  groupId?: string;
  /** The title of the search service's document. */
  title?: string;
  /** The body text of the search service's document. */
  body?: string;
  /**
   * The title of the search service's document represented as a list of tokens or words. You must
   * choose to provide Title or TokenizedTitle. You cannot provide both.
   */
  tokenizedTitle?: string[];
  /**
   * The body text of the search service's document represented as a list of tokens or words. You
   * must choose to provide Body or TokenizedBody. You cannot provide both.
   */
  tokenizedBody?: string[];
  /**
   * The original document score or rank from the search service. Amazon Kendra Intelligent Ranking
   * gives the document a new score or rank based on its intelligent search algorithms.
   */
  originalScore: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const kendraRankingDocumentSchema: Schema<KendraRankingDocument> = s.object<KendraRankingDocument>(
  {
    id: s.string(),
    groupId: s.optional(s.string()),
    title: s.optional(s.string()),
    body: s.optional(s.string()),
    tokenizedTitle: s.optional(s.array(s.string())),
    tokenizedBody: s.optional(s.array(s.string())),
    originalScore: s.float64(),
    _keysMap: {
      id: "Id",
      groupId: "GroupId",
      title: "Title",
      body: "Body",
      tokenizedTitle: "TokenizedTitle",
      tokenizedBody: "TokenizedBody",
      originalScore: "OriginalScore",
    },
  },
  { additionalProperties: s.json() },
);
