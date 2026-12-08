import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current status of a document. If the document was submitted for deletion, the status is
 * NOT_FOUND after the document is deleted.
 */
export const DocumentStatus = {
  NotFound: "NOT_FOUND",
  Processing: "PROCESSING",
  Indexed: "INDEXED",
  Updated: "UPDATED",
  Failed: "FAILED",
  UpdateFailed: "UPDATE_FAILED",
} as const;
export type DocumentStatus = (typeof DocumentStatus)[keyof typeof DocumentStatus] | (string & {});

export const documentStatusSchema: EnumSchema<DocumentStatus> = s.enumOf<DocumentStatus>(DocumentStatus);
