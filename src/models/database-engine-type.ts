import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of database engine that runs the database. */
export const DatabaseEngineType = {
  RdsAuroraMysql: "RDS_AURORA_MYSQL",
  RdsAuroraPostgresql: "RDS_AURORA_POSTGRESQL",
  RdsMysql: "RDS_MYSQL",
  RdsPostgresql: "RDS_POSTGRESQL",
} as const;
export type DatabaseEngineType = (typeof DatabaseEngineType)[keyof typeof DatabaseEngineType] | (string & {});

export const databaseEngineTypeSchema: EnumSchema<DatabaseEngineType> =
  s.enumOf<DatabaseEngineType>(DatabaseEngineType);
