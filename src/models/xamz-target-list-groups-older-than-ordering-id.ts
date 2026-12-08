import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListGroupsOlderThanOrderingId = {
  AwsKendraFrontendServiceListGroupsOlderThanOrderingId:
    "AWSKendraFrontendService.ListGroupsOlderThanOrderingId",
} as const;
export type XAmzTargetListGroupsOlderThanOrderingId =
  | (typeof XAmzTargetListGroupsOlderThanOrderingId)[keyof typeof XAmzTargetListGroupsOlderThanOrderingId]
  | (string & {});

export const xAmzTargetListGroupsOlderThanOrderingIdSchema: EnumSchema<XAmzTargetListGroupsOlderThanOrderingId> =
  s.enumOf<XAmzTargetListGroupsOlderThanOrderingId>(XAmzTargetListGroupsOlderThanOrderingId);
