import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { s3PathSchema, type S3Path } from "./s3-path.js";

export type OneDriveUsers = {
  /**
   * A list of users whose documents should be indexed. Specify the user names in email format, for
   * example, username@tenantdomain. If you need to index the documents of more than 10 users, use
   * the OneDriveUserS3Path field to specify the location of a file containing a list of users.
   */
  oneDriveUserList?: string[];
  oneDriveUserS3Path?: S3Path;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const oneDriveUsersSchema: Schema<OneDriveUsers> = s.object<OneDriveUsers>(
  {
    oneDriveUserList: s.optional(s.array(s.string())),
    oneDriveUserS3Path: s.optional(s.lazy(() => s3PathSchema)),
    _keysMap: {
      oneDriveUserList: "OneDriveUserList",
      oneDriveUserS3Path: "OneDriveUserS3Path",
    },
  },
  { additionalProperties: s.json() },
);
