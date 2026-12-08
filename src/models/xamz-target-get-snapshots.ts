import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetSnapshots = {
  AwsKendraFrontendServiceGetSnapshots: "AWSKendraFrontendService.GetSnapshots",
} as const;
export type XAmzTargetGetSnapshots =
  | (typeof XAmzTargetGetSnapshots)[keyof typeof XAmzTargetGetSnapshots]
  | (string & {});

export const xAmzTargetGetSnapshotsSchema: EnumSchema<XAmzTargetGetSnapshots> =
  s.enumOf<XAmzTargetGetSnapshots>(XAmzTargetGetSnapshots);
