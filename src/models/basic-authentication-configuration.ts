import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BasicAuthenticationConfiguration = {
  /**
   * The name of the website host you want to connect to using authentication credentials. For
   * example, the host name of https://a.example.com/page1.html is "a.example.com".
   */
  host: string;
  /**
   * The port number of the website host you want to connect to using authentication credentials.
   * For example, the port for https://a.example.com/page1.html is 443, the standard port for HTTPS.
   */
  port: number;
  /**
   * The Amazon Resource Name (ARN) of an Secrets Manager secret. You create a secret to store your
   * credentials in Secrets Manager You use a secret if basic authentication credentials are
   * required to connect to a website. The secret stores your credentials of user name and password.
   */
  credentials: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const basicAuthenticationConfigurationSchema: Schema<BasicAuthenticationConfiguration> =
  s.object<BasicAuthenticationConfiguration>(
    {
      host: s.string(),
      port: s.int(),
      credentials: s.string(),
      _keysMap: {
        host: "Host",
        port: "Port",
        credentials: "Credentials",
      },
    },
    { additionalProperties: s.json() },
  );
