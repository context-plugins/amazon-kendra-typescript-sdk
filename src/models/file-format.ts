import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The format of the FAQ input file. You can choose between a basic CSV format, a CSV format that
 * includes customs attributes in a header, and a JSON format that includes custom attributes. The
 * default format is CSV. The format must match the format of the file stored in the S3 bucket
 * identified in the S3Path parameter. For more information, see Adding questions and answers.
 */
export const FileFormat = {
  Csv: "CSV",
  CsvWithHeader: "CSV_WITH_HEADER",
  Json: "JSON",
} as const;
export type FileFormat = (typeof FileFormat)[keyof typeof FileFormat] | (string & {});

export const fileFormatSchema: EnumSchema<FileFormat> = s.enumOf<FileFormat>(FileFormat);
