import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsKendraFrontendServiceThesaurusApi = {
  AwsKendraFrontendServiceCreateThesaurus: "AWSKendraFrontendService.CreateThesaurus",
} as const;
export type XAmzTargetAwsKendraFrontendServiceThesaurusApi =
  | (typeof XAmzTargetAwsKendraFrontendServiceThesaurusApi)[keyof typeof XAmzTargetAwsKendraFrontendServiceThesaurusApi]
  | (string & {});

export const xAmzTargetAwsKendraFrontendServiceThesaurusApiSchema: EnumSchema<XAmzTargetAwsKendraFrontendServiceThesaurusApi> =
  s.enumOf<XAmzTargetAwsKendraFrontendServiceThesaurusApi>(XAmzTargetAwsKendraFrontendServiceThesaurusApi);
