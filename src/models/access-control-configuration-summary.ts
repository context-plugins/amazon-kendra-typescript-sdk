import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AccessControlConfigurationSummary = {
  /** The identifier of the access control configuration. */
  id: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accessControlConfigurationSummarySchema: Schema<AccessControlConfigurationSummary> =
  s.object<AccessControlConfigurationSummary>(
    {
      id: s.string(),
      _keysMap: {
        id: "Id",
      },
    },
    { additionalProperties: s.json() },
  );
