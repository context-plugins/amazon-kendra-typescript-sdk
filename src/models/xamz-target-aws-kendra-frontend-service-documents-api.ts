import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsKendraFrontendServiceDocumentsApi = {
  AwsKendraFrontendServiceBatchDeleteDocument: "AWSKendraFrontendService.BatchDeleteDocument",
} as const;
export type XAmzTargetAwsKendraFrontendServiceDocumentsApi =
  | (typeof XAmzTargetAwsKendraFrontendServiceDocumentsApi)[keyof typeof XAmzTargetAwsKendraFrontendServiceDocumentsApi]
  | (string & {});

export const xAmzTargetAwsKendraFrontendServiceDocumentsApiSchema: EnumSchema<XAmzTargetAwsKendraFrontendServiceDocumentsApi> =
  s.enumOf<XAmzTargetAwsKendraFrontendServiceDocumentsApi>(XAmzTargetAwsKendraFrontendServiceDocumentsApi);
