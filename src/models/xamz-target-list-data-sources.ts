import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListDataSources = {
  AwsKendraFrontendServiceListDataSources: "AWSKendraFrontendService.ListDataSources",
} as const;
export type XAmzTargetListDataSources =
  | (typeof XAmzTargetListDataSources)[keyof typeof XAmzTargetListDataSources]
  | (string & {});

export const xAmzTargetListDataSourcesSchema: EnumSchema<XAmzTargetListDataSources> =
  s.enumOf<XAmzTargetListDataSources>(XAmzTargetListDataSources);
