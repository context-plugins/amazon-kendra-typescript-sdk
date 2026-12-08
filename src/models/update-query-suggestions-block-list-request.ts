import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { s3PathSchema, type S3Path } from "./s3-path.js";

export type UpdateQuerySuggestionsBlockListRequest = {
  /** The identifier of the index for the block list. */
  indexId: string;
  /** The identifier of the block list you want to update. */
  id: string;
  /** A new name for the block list. */
  name?: string;
  /** A new description for the block list. */
  description?: string;
  sourceS3Path?: S3Path;
  /**
   * The IAM (Identity and Access Management) role used to access the block list text file in S3.
   */
  roleArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateQuerySuggestionsBlockListRequestSchema: Schema<UpdateQuerySuggestionsBlockListRequest> =
  s.object<UpdateQuerySuggestionsBlockListRequest>(
    {
      indexId: s.string(),
      id: s.string(),
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      sourceS3Path: s.optional(s.lazy(() => s3PathSchema)),
      roleArn: s.optional(s.string()),
      _keysMap: {
        indexId: "IndexId",
        id: "Id",
        name: "Name",
        description: "Description",
        sourceS3Path: "SourceS3Path",
        roleArn: "RoleArn",
      },
    },
    { additionalProperties: s.json() },
  );
