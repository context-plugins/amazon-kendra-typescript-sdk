import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { aclConfigurationSchema, type AclConfiguration } from "./acl-configuration.js";
import { columnConfigurationSchema, type ColumnConfiguration } from "./column-configuration.js";
import { connectionConfigurationSchema, type ConnectionConfiguration } from "./connection-configuration.js";
import {
  dataSourceVpcConfigurationSchema,
  type DataSourceVpcConfiguration,
} from "./data-source-vpc-configuration.js";
import { databaseEngineTypeSchema, type DatabaseEngineType } from "./database-engine-type.js";
import { sqlConfigurationSchema, type SqlConfiguration } from "./sql-configuration.js";

export type DatabaseConfiguration = {
  /** The type of database engine that runs the database. */
  databaseEngineType: DatabaseEngineType;
  connectionConfiguration: ConnectionConfiguration;
  vpcConfiguration?: DataSourceVpcConfiguration;
  columnConfiguration: ColumnConfiguration;
  aclConfiguration?: AclConfiguration;
  sqlConfiguration?: SqlConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const databaseConfigurationSchema: Schema<DatabaseConfiguration> = s.object<DatabaseConfiguration>(
  {
    databaseEngineType: databaseEngineTypeSchema,
    connectionConfiguration: connectionConfigurationSchema,
    vpcConfiguration: s.optional(s.lazy(() => dataSourceVpcConfigurationSchema)),
    columnConfiguration: columnConfigurationSchema,
    aclConfiguration: s.optional(s.lazy(() => aclConfigurationSchema)),
    sqlConfiguration: s.optional(s.lazy(() => sqlConfigurationSchema)),
    _keysMap: {
      databaseEngineType: "DatabaseEngineType",
      connectionConfiguration: "ConnectionConfiguration",
      vpcConfiguration: "VpcConfiguration",
      columnConfiguration: "ColumnConfiguration",
      aclConfiguration: "AclConfiguration",
      sqlConfiguration: "SqlConfiguration",
    },
  },
  { additionalProperties: s.json() },
);
