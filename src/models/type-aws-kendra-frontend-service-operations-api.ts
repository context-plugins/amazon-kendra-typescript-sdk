import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The highlight type. */
export const TypeAwsKendraFrontendServiceOperationsApi = {
  Standard: "STANDARD",
  ThesaurusSynonym: "THESAURUS_SYNONYM",
} as const;
export type TypeAwsKendraFrontendServiceOperationsApi =
  | (typeof TypeAwsKendraFrontendServiceOperationsApi)[keyof typeof TypeAwsKendraFrontendServiceOperationsApi]
  | (string & {});

export const typeAwsKendraFrontendServiceOperationsApiSchema: EnumSchema<TypeAwsKendraFrontendServiceOperationsApi> =
  s.enumOf<TypeAwsKendraFrontendServiceOperationsApi>(TypeAwsKendraFrontendServiceOperationsApi);
