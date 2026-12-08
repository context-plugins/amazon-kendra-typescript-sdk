import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type KendraRankingTag = {
  /** The key for the tag. Keys are not case sensitive and must be unique. */
  key: string;
  /** The value associated with the tag. The value can be an empty string but it can't be null. */
  value: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const kendraRankingTagSchema: Schema<KendraRankingTag> = s.object<KendraRankingTag>(
  {
    key: s.string(),
    value: s.string(),
    _keysMap: {
      key: "Key",
      value: "Value",
    },
  },
  { additionalProperties: s.json() },
);
