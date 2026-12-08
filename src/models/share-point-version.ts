import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The version of Microsoft SharePoint that you use. */
export const SharePointVersion = {
  Sharepoint2013: "SHAREPOINT_2013",
  Sharepoint2016: "SHAREPOINT_2016",
  SharepointOnline: "SHAREPOINT_ONLINE",
  Sharepoint2019: "SHAREPOINT_2019",
} as const;
export type SharePointVersion = (typeof SharePointVersion)[keyof typeof SharePointVersion] | (string & {});

export const sharePointVersionSchema: EnumSchema<SharePointVersion> =
  s.enumOf<SharePointVersion>(SharePointVersion);
