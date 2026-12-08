import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * If the Status field is set to FAILED, the ErrorCode field indicates the reason the
 * synchronization failed.
 */
export const ErrorCode = {
  InternalError: "InternalError",
  InvalidRequest: "InvalidRequest",
} as const;
export type ErrorCode = (typeof ErrorCode)[keyof typeof ErrorCode] | (string & {});

export const errorCodeSchema: EnumSchema<ErrorCode> = s.enumOf<ErrorCode>(ErrorCode);
