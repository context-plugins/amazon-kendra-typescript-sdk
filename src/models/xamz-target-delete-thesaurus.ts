import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteThesaurus = {
  AwsKendraFrontendServiceDeleteThesaurus: "AWSKendraFrontendService.DeleteThesaurus",
} as const;
export type XAmzTargetDeleteThesaurus =
  | (typeof XAmzTargetDeleteThesaurus)[keyof typeof XAmzTargetDeleteThesaurus]
  | (string & {});

export const xAmzTargetDeleteThesaurusSchema: EnumSchema<XAmzTargetDeleteThesaurus> =
  s.enumOf<XAmzTargetDeleteThesaurus>(XAmzTargetDeleteThesaurus);
