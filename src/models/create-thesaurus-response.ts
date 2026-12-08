import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateThesaurusResponse = {
  /** The identifier of the thesaurus. */
  id?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createThesaurusResponseSchema: Schema<CreateThesaurusResponse> =
  s.object<CreateThesaurusResponse>(
    {
      id: s.optional(s.string()),
      _keysMap: {
        id: "Id",
      },
    },
    { additionalProperties: s.json() },
  );
