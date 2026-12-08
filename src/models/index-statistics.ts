import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { faqStatisticsSchema, type FaqStatistics } from "./faq-statistics.js";
import { textDocumentStatisticsSchema, type TextDocumentStatistics } from "./text-document-statistics.js";

export type IndexStatistics = {
  faqStatistics: FaqStatistics;
  textDocumentStatistics: TextDocumentStatistics;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const indexStatisticsSchema: Schema<IndexStatistics> = s.object<IndexStatistics>(
  {
    faqStatistics: faqStatisticsSchema,
    textDocumentStatistics: textDocumentStatisticsSchema,
    _keysMap: {
      faqStatistics: "FaqStatistics",
      textDocumentStatistics: "TextDocumentStatistics",
    },
  },
  { additionalProperties: s.json() },
);
