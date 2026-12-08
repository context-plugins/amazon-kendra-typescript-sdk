import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  jsonTokenTypeConfigurationSchema,
  type JsonTokenTypeConfiguration,
} from "./json-token-type-configuration.js";
import {
  jwtTokenTypeConfigurationSchema,
  type JwtTokenTypeConfiguration,
} from "./jwt-token-type-configuration.js";

export type UserTokenConfiguration = {
  jwtTokenTypeConfiguration?: JwtTokenTypeConfiguration;
  jsonTokenTypeConfiguration?: JsonTokenTypeConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const userTokenConfigurationSchema: Schema<UserTokenConfiguration> = s.object<UserTokenConfiguration>(
  {
    jwtTokenTypeConfiguration: s.optional(s.lazy(() => jwtTokenTypeConfigurationSchema)),
    jsonTokenTypeConfiguration: s.optional(s.lazy(() => jsonTokenTypeConfigurationSchema)),
    _keysMap: {
      jwtTokenTypeConfiguration: "JwtTokenTypeConfiguration",
      jsonTokenTypeConfiguration: "JsonTokenTypeConfiguration",
    },
  },
  { additionalProperties: s.json() },
);
