import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateThesaurus = {
  AwsKendraFrontendServiceUpdateThesaurus: "AWSKendraFrontendService.UpdateThesaurus",
} as const;
export type XAmzTargetUpdateThesaurus =
  | (typeof XAmzTargetUpdateThesaurus)[keyof typeof XAmzTargetUpdateThesaurus]
  | (string & {});

export const xAmzTargetUpdateThesaurusSchema: EnumSchema<XAmzTargetUpdateThesaurus> =
  s.enumOf<XAmzTargetUpdateThesaurus>(XAmzTargetUpdateThesaurus);
