import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sourceDocumentSchema, type SourceDocument } from "./source-document.js";
import { suggestionValueSchema, type SuggestionValue } from "./suggestion-value.js";

export type Suggestion = {
  /** The UUID (universally unique identifier) of a single query suggestion. */
  id?: string;
  value?: SuggestionValue;
  /**
   * The list of document IDs and their fields/attributes that are used for a single query
   * suggestion, if document fields set to use for query suggestions.
   */
  sourceDocuments?: SourceDocument[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const suggestionSchema: Schema<Suggestion> = s.object<Suggestion>(
  {
    id: s.optional(s.string()),
    value: s.optional(s.lazy(() => suggestionValueSchema)),
    sourceDocuments: s.optional(s.array(s.lazy(() => sourceDocumentSchema))),
    _keysMap: {
      id: "Id",
      value: "Value",
      sourceDocuments: "SourceDocuments",
    },
  },
  { additionalProperties: s.json() },
);
