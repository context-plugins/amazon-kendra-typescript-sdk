import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ServerSideEncryptionConfiguration = {
  /** The identifier of the KMS key. Amazon Kendra doesn't support asymmetric keys. */
  kmsKeyId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serverSideEncryptionConfigurationSchema: Schema<ServerSideEncryptionConfiguration> =
  s.object<ServerSideEncryptionConfiguration>(
    {
      kmsKeyId: s.optional(s.string()),
      _keysMap: {
        kmsKeyId: "KmsKeyId",
      },
    },
    { additionalProperties: s.json() },
  );
