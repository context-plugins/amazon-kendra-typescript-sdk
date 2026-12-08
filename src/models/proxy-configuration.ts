import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ProxyConfiguration = {
  /**
   * The name of the website host you want to connect to via a web proxy server. For example, the
   * host name of https://a.example.com/page1.html is "a.example.com".
   */
  host: string;
  /**
   * The port number of the website host you want to connect to via a web proxy server. For example,
   * the port for https://a.example.com/page1.html is 443, the standard port for HTTPS.
   */
  port: number;
  /**
   * The Amazon Resource Name (ARN) of an Secrets Manager secret. You create a secret to store your
   * credentials in Secrets Manager The credentials are optional. You use a secret if web proxy
   * credentials are required to connect to a website host. Amazon Kendra currently support basic
   * authentication to connect to a web proxy server. The secret stores your credentials.
   */
  credentials?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const proxyConfigurationSchema: Schema<ProxyConfiguration> = s.object<ProxyConfiguration>(
  {
    host: s.string(),
    port: s.int(),
    credentials: s.optional(s.string()),
    _keysMap: {
      host: "Host",
      port: "Port",
      credentials: "Credentials",
    },
  },
  { additionalProperties: s.json() },
);
