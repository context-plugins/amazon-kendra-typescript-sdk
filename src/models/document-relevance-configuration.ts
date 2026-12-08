import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { relevanceSchema, type Relevance } from "./relevance.js";

export type DocumentRelevanceConfiguration = {
  /** The name of the index field. */
  name: string;
  relevance: Relevance;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const documentRelevanceConfigurationSchema: Schema<DocumentRelevanceConfiguration> =
  s.object<DocumentRelevanceConfiguration>(
    {
      name: s.string(),
      relevance: relevanceSchema,
      _keysMap: {
        name: "Name",
        relevance: "Relevance",
      },
    },
    { additionalProperties: s.json() },
  );
