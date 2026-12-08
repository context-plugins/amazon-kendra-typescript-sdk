import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Indicates whether the index is a Enterprise Edition index or a Developer Edition index. */
export const EditionAwsKendraFrontendServiceOperationsApi = {
  DeveloperEdition: "DEVELOPER_EDITION",
  EnterpriseEdition: "ENTERPRISE_EDITION",
  GenAiEnterpriseEdition: "GEN_AI_ENTERPRISE_EDITION",
} as const;
export type EditionAwsKendraFrontendServiceOperationsApi =
  | (typeof EditionAwsKendraFrontendServiceOperationsApi)[keyof typeof EditionAwsKendraFrontendServiceOperationsApi]
  | (string & {});

export const editionAwsKendraFrontendServiceOperationsApiSchema: EnumSchema<EditionAwsKendraFrontendServiceOperationsApi> =
  s.enumOf<EditionAwsKendraFrontendServiceOperationsApi>(EditionAwsKendraFrontendServiceOperationsApi);
