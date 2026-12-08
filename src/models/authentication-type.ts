import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Whether you want to connect to Confluence using basic authentication of user name and password,
 * or a personal access token. You can use a personal access token for Confluence Server.
 */
export const AuthenticationType = {
  HttpBasic: "HTTP_BASIC",
  Pat: "PAT",
} as const;
export type AuthenticationType = (typeof AuthenticationType)[keyof typeof AuthenticationType] | (string & {});

export const authenticationTypeSchema: EnumSchema<AuthenticationType> =
  s.enumOf<AuthenticationType>(AuthenticationType);
