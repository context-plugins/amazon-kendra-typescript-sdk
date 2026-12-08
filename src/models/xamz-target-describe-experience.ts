import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeExperience = {
  AwsKendraFrontendServiceDescribeExperience: "AWSKendraFrontendService.DescribeExperience",
} as const;
export type XAmzTargetDescribeExperience =
  | (typeof XAmzTargetDescribeExperience)[keyof typeof XAmzTargetDescribeExperience]
  | (string & {});

export const xAmzTargetDescribeExperienceSchema: EnumSchema<XAmzTargetDescribeExperience> =
  s.enumOf<XAmzTargetDescribeExperience>(XAmzTargetDescribeExperience);
