import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { s3PathSchema, type S3Path } from "./s3-path.js";

export type UpdateThesaurusRequest = {
  /** The identifier of the thesaurus you want to update. */
  id: string;
  /** A new name for the thesaurus. */
  name?: string;
  /** The identifier of the index for the thesaurus. */
  indexId: string;
  /** A new description for the thesaurus. */
  description?: string;
  /**
   * An IAM role that gives Amazon Kendra permissions to access thesaurus file specified in
   * SourceS3Path.
   */
  roleArn?: string;
  sourceS3Path?: S3Path;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateThesaurusRequestSchema: Schema<UpdateThesaurusRequest> = s.object<UpdateThesaurusRequest>(
  {
    id: s.string(),
    name: s.optional(s.string()),
    indexId: s.string(),
    description: s.optional(s.string()),
    roleArn: s.optional(s.string()),
    sourceS3Path: s.optional(s.lazy(() => s3PathSchema)),
    _keysMap: {
      id: "Id",
      name: "Name",
      indexId: "IndexId",
      description: "Description",
      roleArn: "RoleArn",
      sourceS3Path: "SourceS3Path",
    },
  },
  { additionalProperties: s.json() },
);
