import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The Amazon Kendra edition used for the index. You decide the edition when you create the index.
 */
export const EditionDescribeIndexResponse = {
  DeveloperEdition: "DEVELOPER_EDITION",
  EnterpriseEdition: "ENTERPRISE_EDITION",
  GenAiEnterpriseEdition: "GEN_AI_ENTERPRISE_EDITION",
} as const;
export type EditionDescribeIndexResponse =
  | (typeof EditionDescribeIndexResponse)[keyof typeof EditionDescribeIndexResponse]
  | (string & {});

export const editionDescribeIndexResponseSchema: EnumSchema<EditionDescribeIndexResponse> =
  s.enumOf<EditionDescribeIndexResponse>(EditionDescribeIndexResponse);
