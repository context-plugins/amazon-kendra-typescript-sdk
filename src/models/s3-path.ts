import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type S3Path = {
  /** The name of the S3 bucket that contains the file. */
  bucket: string;
  /** The name of the file. */
  key: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const s3PathSchema: Schema<S3Path> = s.object<S3Path>(
  {
    bucket: s.string(),
    key: s.string(),
    _keysMap: {
      bucket: "Bucket",
      key: "Key",
    },
  },
  { additionalProperties: s.json() },
);
