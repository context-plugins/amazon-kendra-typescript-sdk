import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  basicAuthenticationConfigurationSchema,
  type BasicAuthenticationConfiguration,
} from "./basic-authentication-configuration.js";

export type AuthenticationConfiguration = {
  /**
   * The list of configuration information that's required to connect to and crawl a website host
   * using basic authentication credentials. The list includes the name and port number of the
   * website host.
   */
  basicAuthentication?: BasicAuthenticationConfiguration[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const authenticationConfigurationSchema: Schema<AuthenticationConfiguration> =
  s.object<AuthenticationConfiguration>(
    {
      basicAuthentication: s.optional(s.array(s.lazy(() => basicAuthenticationConfigurationSchema))),
      _keysMap: {
        basicAuthentication: "BasicAuthentication",
      },
    },
    { additionalProperties: s.json() },
  );
