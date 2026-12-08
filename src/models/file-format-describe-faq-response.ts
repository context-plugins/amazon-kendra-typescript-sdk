import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The file format used for the FAQ file. */
export const FileFormatDescribeFaqResponse = {
  Csv: "CSV",
  CsvWithHeader: "CSV_WITH_HEADER",
  Json: "JSON",
} as const;
export type FileFormatDescribeFaqResponse =
  | (typeof FileFormatDescribeFaqResponse)[keyof typeof FileFormatDescribeFaqResponse]
  | (string & {});

export const fileFormatDescribeFaqResponseSchema: EnumSchema<FileFormatDescribeFaqResponse> =
  s.enumOf<FileFormatDescribeFaqResponse>(FileFormatDescribeFaqResponse);
