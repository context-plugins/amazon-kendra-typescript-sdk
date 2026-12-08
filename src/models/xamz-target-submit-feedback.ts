import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetSubmitFeedback = {
  AwsKendraFrontendServiceSubmitFeedback: "AWSKendraFrontendService.SubmitFeedback",
} as const;
export type XAmzTargetSubmitFeedback =
  | (typeof XAmzTargetSubmitFeedback)[keyof typeof XAmzTargetSubmitFeedback]
  | (string & {});

export const xAmzTargetSubmitFeedbackSchema: EnumSchema<XAmzTargetSubmitFeedback> =
  s.enumOf<XAmzTargetSubmitFeedback>(XAmzTargetSubmitFeedback);
