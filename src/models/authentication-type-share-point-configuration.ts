import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Whether you want to connect to SharePoint Online using basic authentication of user name and
 * password, or OAuth authentication of user name, password, client ID, and client secret, or AD
 * App-only authentication of client secret.
 */
export const AuthenticationTypeSharePointConfiguration = {
  HttpBasic: "HTTP_BASIC",
  Oauth2: "OAUTH2",
} as const;
export type AuthenticationTypeSharePointConfiguration =
  | (typeof AuthenticationTypeSharePointConfiguration)[keyof typeof AuthenticationTypeSharePointConfiguration]
  | (string & {});

export const authenticationTypeSharePointConfigurationSchema: EnumSchema<AuthenticationTypeSharePointConfiguration> =
  s.enumOf<AuthenticationTypeSharePointConfiguration>(AuthenticationTypeSharePointConfiguration);
