import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListThesauri = {
  AwsKendraFrontendServiceListThesauri: "AWSKendraFrontendService.ListThesauri",
} as const;
export type XAmzTargetListThesauri =
  | (typeof XAmzTargetListThesauri)[keyof typeof XAmzTargetListThesauri]
  | (string & {});

export const xAmzTargetListThesauriSchema: EnumSchema<XAmzTargetListThesauri> =
  s.enumOf<XAmzTargetListThesauri>(XAmzTargetListThesauri);
