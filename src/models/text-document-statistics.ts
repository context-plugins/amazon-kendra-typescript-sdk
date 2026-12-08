import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TextDocumentStatistics = {
  /** The number of text documents indexed. */
  indexedTextDocumentsCount: number;
  /** The total size, in bytes, of the indexed documents. */
  indexedTextBytes: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const textDocumentStatisticsSchema: Schema<TextDocumentStatistics> = s.object<TextDocumentStatistics>(
  {
    indexedTextDocumentsCount: s.int(),
    indexedTextBytes: s.int(),
    _keysMap: {
      indexedTextDocumentsCount: "IndexedTextDocumentsCount",
      indexedTextBytes: "IndexedTextBytes",
    },
  },
  { additionalProperties: s.json() },
);
