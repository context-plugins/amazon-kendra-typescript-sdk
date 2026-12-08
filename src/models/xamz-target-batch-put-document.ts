import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetBatchPutDocument = {
  AwsKendraFrontendServiceBatchPutDocument: "AWSKendraFrontendService.BatchPutDocument",
} as const;
export type XAmzTargetBatchPutDocument =
  | (typeof XAmzTargetBatchPutDocument)[keyof typeof XAmzTargetBatchPutDocument]
  | (string & {});

export const xAmzTargetBatchPutDocumentSchema: EnumSchema<XAmzTargetBatchPutDocument> =
  s.enumOf<XAmzTargetBatchPutDocument>(XAmzTargetBatchPutDocument);
