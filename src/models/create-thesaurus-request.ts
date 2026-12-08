import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { s3PathSchema, type S3Path } from "./s3-path.js";
import { tagSchema, type Tag } from "./tag.js";

export type CreateThesaurusRequest = {
  /** The identifier of the index for the thesaurus. */
  indexId: string;
  /** A name for the thesaurus. */
  name: string;
  /** A description for the thesaurus. */
  description?: string;
  /**
   * The Amazon Resource Name (ARN) of an IAM role with permission to access your S3 bucket that
   * contains the thesaurus file. For more information, see IAM access roles for Amazon Kendra.
   */
  roleArn: string;
  /**
   * A list of key-value pairs that identify or categorize the thesaurus. You can also use tags to
   * help control access to the thesaurus. Tag keys and values can consist of Unicode letters,
   * digits, white space, and any of the following symbols: _ . : / = + - \@.
   */
  tags?: Tag[];
  sourceS3Path: S3Path;
  /**
   * A token that you provide to identify the request to create a thesaurus. Multiple calls to the
   * CreateThesaurus API with the same client token will create only one thesaurus.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createThesaurusRequestSchema: Schema<CreateThesaurusRequest> = s.object<CreateThesaurusRequest>(
  {
    indexId: s.string(),
    name: s.string(),
    description: s.optional(s.string()),
    roleArn: s.string(),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    sourceS3Path: s3PathSchema,
    clientToken: s.optional(s.string()),
    _keysMap: {
      indexId: "IndexId",
      name: "Name",
      description: "Description",
      roleArn: "RoleArn",
      tags: "Tags",
      sourceS3Path: "SourceS3Path",
      clientToken: "ClientToken",
    },
  },
  { additionalProperties: s.json() },
);
