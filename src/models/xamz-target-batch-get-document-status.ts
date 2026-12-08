import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetBatchGetDocumentStatus = {
  AwsKendraFrontendServiceBatchGetDocumentStatus: "AWSKendraFrontendService.BatchGetDocumentStatus",
} as const;
export type XAmzTargetBatchGetDocumentStatus =
  | (typeof XAmzTargetBatchGetDocumentStatus)[keyof typeof XAmzTargetBatchGetDocumentStatus]
  | (string & {});

export const xAmzTargetBatchGetDocumentStatusSchema: EnumSchema<XAmzTargetBatchGetDocumentStatus> =
  s.enumOf<XAmzTargetBatchGetDocumentStatus>(XAmzTargetBatchGetDocumentStatus);
