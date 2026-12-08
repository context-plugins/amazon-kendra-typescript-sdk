import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { accessSchema, type Access } from "./access.js";
import { typeSchema, type Type } from "./type.js";

export type Principal = {
  /** The name of the user or group. */
  name: string;
  /** The type of principal. */
  type: Type;
  /** Whether to allow or deny document access to the principal. */
  access: Access;
  /** The identifier of the data source the principal should access documents from. */
  dataSourceId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const principalSchema: Schema<Principal> = s.object<Principal>(
  {
    name: s.string(),
    type: typeSchema,
    access: accessSchema,
    dataSourceId: s.optional(s.string()),
    _keysMap: {
      name: "Name",
      type: "Type",
      access: "Access",
      dataSourceId: "DataSourceId",
    },
  },
  { additionalProperties: s.json() },
);
