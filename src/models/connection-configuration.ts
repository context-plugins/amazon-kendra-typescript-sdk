import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ConnectionConfiguration = {
  /**
   * The name of the host for the database. Can be either a string (host.subdomain.domain.tld) or an
   * IPv4 or IPv6 address.
   */
  databaseHost: string;
  /** The port that the database uses for connections. */
  databasePort: number;
  /** The name of the database containing the document data. */
  databaseName: string;
  /** The name of the table that contains the document data. */
  tableName: string;
  /**
   * The Amazon Resource Name (ARN) of an Secrets Manager secret that stores the credentials. The
   * credentials should be a user-password pair. For more information, see Using a Database Data
   * Source. For more information about Secrets Manager, see What Is Secrets Manager in the Secrets
   * Manager user guide.
   */
  secretArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectionConfigurationSchema: Schema<ConnectionConfiguration> =
  s.object<ConnectionConfiguration>(
    {
      databaseHost: s.string(),
      databasePort: s.int(),
      databaseName: s.string(),
      tableName: s.string(),
      secretArn: s.string(),
      _keysMap: {
        databaseHost: "DatabaseHost",
        databasePort: "DatabasePort",
        databaseName: "DatabaseName",
        tableName: "TableName",
        secretArn: "SecretArn",
      },
    },
    { additionalProperties: s.json() },
  );
