import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of authentication used to connect to the ServiceNow instance. If you choose HTTP_BASIC,
 * Amazon Kendra is authenticated using the user name and password provided in the Secrets Manager
 * secret in the SecretArn field. If you choose OAUTH2, Amazon Kendra is authenticated using the
 * credentials of client ID, client secret, user name and password. When you use OAUTH2
 * authentication, you must generate a token and a client secret using the ServiceNow console. For
 * more information, see Using a ServiceNow data source.
 */
export const AuthenticationTypeServiceNowConfiguration = {
  HttpBasic: "HTTP_BASIC",
  Oauth2: "OAUTH2",
} as const;
export type AuthenticationTypeServiceNowConfiguration =
  | (typeof AuthenticationTypeServiceNowConfiguration)[keyof typeof AuthenticationTypeServiceNowConfiguration]
  | (string & {});

export const authenticationTypeServiceNowConfigurationSchema: EnumSchema<AuthenticationTypeServiceNowConfiguration> =
  s.enumOf<AuthenticationTypeServiceNowConfiguration>(AuthenticationTypeServiceNowConfiguration);
