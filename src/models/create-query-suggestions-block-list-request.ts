import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { s3PathSchema, type S3Path } from "./s3-path.js";
import { tagSchema, type Tag } from "./tag.js";

export type CreateQuerySuggestionsBlockListRequest = {
  /** The identifier of the index you want to create a query suggestions block list for. */
  indexId: string;
  /**
   * A name for the block list. For example, the name 'offensive-words', which includes all
   * offensive words that could appear in user queries and need to be blocked from suggestions.
   */
  name: string;
  /**
   * A description for the block list. For example, the description "List of all offensive words
   * that can appear in user queries and need to be blocked from suggestions."
   */
  description?: string;
  sourceS3Path: S3Path;
  /** A token that you provide to identify the request to create a query suggestions block list. */
  clientToken?: string;
  /**
   * The Amazon Resource Name (ARN) of an IAM role with permission to access your S3 bucket that
   * contains the block list text file. For more information, see IAM access roles for Amazon
   * Kendra.
   */
  roleArn: string;
  /**
   * A list of key-value pairs that identify or categorize the block list. Tag keys and values can
   * consist of Unicode letters, digits, white space, and any of the following symbols: _ . : / = +
   * - \@.
   */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createQuerySuggestionsBlockListRequestSchema: Schema<CreateQuerySuggestionsBlockListRequest> =
  s.object<CreateQuerySuggestionsBlockListRequest>(
    {
      indexId: s.string(),
      name: s.string(),
      description: s.optional(s.string()),
      sourceS3Path: s3PathSchema,
      clientToken: s.optional(s.string()),
      roleArn: s.string(),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      _keysMap: {
        indexId: "IndexId",
        name: "Name",
        description: "Description",
        sourceS3Path: "SourceS3Path",
        clientToken: "ClientToken",
        roleArn: "RoleArn",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
