import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DocumentsMetadataConfiguration = {
  /**
   * A prefix used to filter metadata configuration files in the Amazon Web Services S3 bucket. The
   * S3 bucket might contain multiple metadata files. Use S3Prefix to include only the desired
   * metadata files.
   */
  s3Prefix?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const documentsMetadataConfigurationSchema: Schema<DocumentsMetadataConfiguration> =
  s.object<DocumentsMetadataConfiguration>(
    {
      s3Prefix: s.optional(s.string()),
      _keysMap: {
        s3Prefix: "S3Prefix",
      },
    },
    { additionalProperties: s.json() },
  );
