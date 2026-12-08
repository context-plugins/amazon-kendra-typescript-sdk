import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateAccessControlConfigurationResponse = {
  /** The identifier of the access control configuration for your documents in an index. */
  id: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createAccessControlConfigurationResponseSchema: Schema<CreateAccessControlConfigurationResponse> =
  s.object<CreateAccessControlConfigurationResponse>(
    {
      id: s.string(),
      _keysMap: {
        id: "Id",
      },
    },
    { additionalProperties: s.json() },
  );
