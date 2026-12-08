import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The data type of the index field. */
export const TypeAwsKendraFrontendServiceIndexesApi = {
  StringValue: "STRING_VALUE",
  StringListValue: "STRING_LIST_VALUE",
  LongValue: "LONG_VALUE",
  DateValue: "DATE_VALUE",
} as const;
export type TypeAwsKendraFrontendServiceIndexesApi =
  | (typeof TypeAwsKendraFrontendServiceIndexesApi)[keyof typeof TypeAwsKendraFrontendServiceIndexesApi]
  | (string & {});

export const typeAwsKendraFrontendServiceIndexesApiSchema: EnumSchema<TypeAwsKendraFrontendServiceIndexesApi> =
  s.enumOf<TypeAwsKendraFrontendServiceIndexesApi>(TypeAwsKendraFrontendServiceIndexesApi);
