import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { s3PathSchema, type S3Path } from "./s3-path.js";
import {
  statusAwsKendraFrontendServiceQuerySuggestionsBlockListApiSchema,
  type StatusAwsKendraFrontendServiceQuerySuggestionsBlockListApi,
} from "./status-aws-kendra-frontend-service-query-suggestions-block-list-api.js";

export type DescribeQuerySuggestionsBlockListResponse = {
  /** The identifier of the index for the block list. */
  indexId?: string;
  /** The identifier of the block list. */
  id?: string;
  /** The name of the block list. */
  name?: string;
  /** The description for the block list. */
  description?: string;
  /**
   * The current status of the block list. When the value is ACTIVE, the block list is ready for
   * use.
   */
  status?: StatusAwsKendraFrontendServiceQuerySuggestionsBlockListApi;
  /** The error message containing details if there are issues processing the block list. */
  errorMessage?: string;
  /** The Unix timestamp when a block list for query suggestions was created. */
  createdAt?: Date;
  /** The Unix timestamp when a block list for query suggestions was last updated. */
  updatedAt?: Date;
  sourceS3Path?: S3Path;
  /** The current number of valid, non-empty words or phrases in the block list text file. */
  itemCount?: number;
  /** The current size of the block list text file in S3. */
  fileSizeBytes?: number;
  /**
   * The IAM (Identity and Access Management) role used by Amazon Kendra to access the block list
   * text file in S3. The role needs S3 read permissions to your file in S3 and needs to give STS
   * (Security Token Service) assume role permissions to Amazon Kendra.
   */
  roleArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeQuerySuggestionsBlockListResponseSchema: Schema<DescribeQuerySuggestionsBlockListResponse> =
  s.object<DescribeQuerySuggestionsBlockListResponse>(
    {
      indexId: s.optional(s.string()),
      id: s.optional(s.string()),
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusAwsKendraFrontendServiceQuerySuggestionsBlockListApiSchema)),
      errorMessage: s.optional(s.string()),
      createdAt: s.optional(s.dateTime()),
      updatedAt: s.optional(s.dateTime()),
      sourceS3Path: s.optional(s.lazy(() => s3PathSchema)),
      itemCount: s.optional(s.int()),
      fileSizeBytes: s.optional(s.int()),
      roleArn: s.optional(s.string()),
      _keysMap: {
        indexId: "IndexId",
        id: "Id",
        name: "Name",
        description: "Description",
        status: "Status",
        errorMessage: "ErrorMessage",
        createdAt: "CreatedAt",
        updatedAt: "UpdatedAt",
        sourceS3Path: "SourceS3Path",
        itemCount: "ItemCount",
        fileSizeBytes: "FileSizeBytes",
        roleArn: "RoleArn",
      },
    },
    { additionalProperties: s.json() },
  );
