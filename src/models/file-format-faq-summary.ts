import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The file type used to create the FAQ. */
export const FileFormatFaqSummary = {
  Csv: "CSV",
  CsvWithHeader: "CSV_WITH_HEADER",
  Json: "JSON",
} as const;
export type FileFormatFaqSummary =
  | (typeof FileFormatFaqSummary)[keyof typeof FileFormatFaqSummary]
  | (string & {});

export const fileFormatFaqSummarySchema: EnumSchema<FileFormatFaqSummary> =
  s.enumOf<FileFormatFaqSummary>(FileFormatFaqSummary);
