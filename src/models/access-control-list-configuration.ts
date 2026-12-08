import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AccessControlListConfiguration = {
  /** Path to the Amazon S3 bucket that contains the ACL files. */
  keyPath?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accessControlListConfigurationSchema: Schema<AccessControlListConfiguration> =
  s.object<AccessControlListConfiguration>(
    {
      keyPath: s.optional(s.string()),
      _keysMap: {
        keyPath: "KeyPath",
      },
    },
    { additionalProperties: s.json() },
  );
