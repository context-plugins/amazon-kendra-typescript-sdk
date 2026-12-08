import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The identifier of the release that the ServiceNow host is running. If the host is not running the
 * LONDON release, use OTHERS.
 */
export const ServiceNowBuildVersion = {
  London: "LONDON",
  Others: "OTHERS",
} as const;
export type ServiceNowBuildVersion =
  | (typeof ServiceNowBuildVersion)[keyof typeof ServiceNowBuildVersion]
  | (string & {});

export const serviceNowBuildVersionSchema: EnumSchema<ServiceNowBuildVersion> =
  s.enumOf<ServiceNowBuildVersion>(ServiceNowBuildVersion);
