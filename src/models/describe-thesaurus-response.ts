import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { s3PathSchema, type S3Path } from "./s3-path.js";
import {
  statusAwsKendraFrontendServiceThesaurusApiSchema,
  type StatusAwsKendraFrontendServiceThesaurusApi,
} from "./status-aws-kendra-frontend-service-thesaurus-api.js";

export type DescribeThesaurusResponse = {
  /** The identifier of the thesaurus. */
  id?: string;
  /** The identifier of the index for the thesaurus. */
  indexId?: string;
  /** The thesaurus name. */
  name?: string;
  /** The thesaurus description. */
  description?: string;
  /**
   * The current status of the thesaurus. When the value is ACTIVE, queries are able to use the
   * thesaurus. If the Status field value is FAILED, the ErrorMessage field provides more
   * information. If the status is ACTIVE_BUT_UPDATE_FAILED, it means that Amazon Kendra could not
   * ingest the new thesaurus file. The old thesaurus file is still active.
   */
  status?: StatusAwsKendraFrontendServiceThesaurusApi;
  /** When the Status field value is FAILED, the ErrorMessage field provides more information. */
  errorMessage?: string;
  /** The Unix timestamp when the thesaurus was created. */
  createdAt?: Date;
  /** The Unix timestamp when the thesaurus was last updated. */
  updatedAt?: Date;
  /**
   * An IAM role that gives Amazon Kendra permissions to access thesaurus file specified in
   * SourceS3Path.
   */
  roleArn?: string;
  sourceS3Path?: S3Path;
  /** The size of the thesaurus file in bytes. */
  fileSizeBytes?: number;
  /**
   * The number of unique terms in the thesaurus file. For example, the synonyms a,b,c and a=>d, the
   * term count would be 4.
   */
  termCount?: number;
  /** The number of synonym rules in the thesaurus file. */
  synonymRuleCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeThesaurusResponseSchema: Schema<DescribeThesaurusResponse> =
  s.object<DescribeThesaurusResponse>(
    {
      id: s.optional(s.string()),
      indexId: s.optional(s.string()),
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusAwsKendraFrontendServiceThesaurusApiSchema)),
      errorMessage: s.optional(s.string()),
      createdAt: s.optional(s.dateTime()),
      updatedAt: s.optional(s.dateTime()),
      roleArn: s.optional(s.string()),
      sourceS3Path: s.optional(s.lazy(() => s3PathSchema)),
      fileSizeBytes: s.optional(s.int()),
      termCount: s.optional(s.int()),
      synonymRuleCount: s.optional(s.int()),
      _keysMap: {
        id: "Id",
        indexId: "IndexId",
        name: "Name",
        description: "Description",
        status: "Status",
        errorMessage: "ErrorMessage",
        createdAt: "CreatedAt",
        updatedAt: "UpdatedAt",
        roleArn: "RoleArn",
        sourceS3Path: "SourceS3Path",
        fileSizeBytes: "FileSizeBytes",
        termCount: "TermCount",
        synonymRuleCount: "SynonymRuleCount",
      },
    },
    { additionalProperties: s.json() },
  );
