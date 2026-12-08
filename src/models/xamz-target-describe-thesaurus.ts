import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeThesaurus = {
  AwsKendraFrontendServiceDescribeThesaurus: "AWSKendraFrontendService.DescribeThesaurus",
} as const;
export type XAmzTargetDescribeThesaurus =
  | (typeof XAmzTargetDescribeThesaurus)[keyof typeof XAmzTargetDescribeThesaurus]
  | (string & {});

export const xAmzTargetDescribeThesaurusSchema: EnumSchema<XAmzTargetDescribeThesaurus> =
  s.enumOf<XAmzTargetDescribeThesaurus>(XAmzTargetDescribeThesaurus);
