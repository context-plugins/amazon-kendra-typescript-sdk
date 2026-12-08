import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  fileFormatDescribeFaqResponseSchema,
  type FileFormatDescribeFaqResponse,
} from "./file-format-describe-faq-response.js";
import { s3PathSchema, type S3Path } from "./s3-path.js";
import {
  statusAwsKendraFrontendServiceFaqsApiSchema,
  type StatusAwsKendraFrontendServiceFaqsApi,
} from "./status-aws-kendra-frontend-service-faqs-api.js";

export type DescribeFaqResponse = {
  /** The identifier of the FAQ. */
  id?: string;
  /** The identifier of the index for the FAQ. */
  indexId?: string;
  /** The name that you gave the FAQ when it was created. */
  name?: string;
  /** The description of the FAQ that you provided when it was created. */
  description?: string;
  /** The Unix timestamp when the FAQ was created. */
  createdAt?: Date;
  /** The Unix timestamp when the FAQ was last updated. */
  updatedAt?: Date;
  s3Path?: S3Path;
  /** The status of the FAQ. It is ready to use when the status is ACTIVE. */
  status?: StatusAwsKendraFrontendServiceFaqsApi;
  /**
   * The Amazon Resource Name (ARN) of the IAM role that provides access to the S3 bucket containing
   * the FAQ file.
   */
  roleArn?: string;
  /**
   * If the Status field is FAILED, the ErrorMessage field contains the reason why the FAQ failed.
   */
  errorMessage?: string;
  /** The file format used for the FAQ file. */
  fileFormat?: FileFormatDescribeFaqResponse;
  /**
   * The code for a language. This shows a supported language for the FAQ document. English is
   * supported by default. For more information on supported languages, including their codes, see
   * Adding documents in languages other than English.
   */
  languageCode?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeFaqResponseSchema: Schema<DescribeFaqResponse> = s.object<DescribeFaqResponse>(
  {
    id: s.optional(s.string()),
    indexId: s.optional(s.string()),
    name: s.optional(s.string()),
    description: s.optional(s.string()),
    createdAt: s.optional(s.dateTime()),
    updatedAt: s.optional(s.dateTime()),
    s3Path: s.optional(s.lazy(() => s3PathSchema)),
    status: s.optional(s.lazy(() => statusAwsKendraFrontendServiceFaqsApiSchema)),
    roleArn: s.optional(s.string()),
    errorMessage: s.optional(s.string()),
    fileFormat: s.optional(s.lazy(() => fileFormatDescribeFaqResponseSchema)),
    languageCode: s.optional(s.string()),
    _keysMap: {
      id: "Id",
      indexId: "IndexId",
      name: "Name",
      description: "Description",
      createdAt: "CreatedAt",
      updatedAt: "UpdatedAt",
      s3Path: "S3Path",
      status: "Status",
      roleArn: "RoleArn",
      errorMessage: "ErrorMessage",
      fileFormat: "FileFormat",
      languageCode: "LanguageCode",
    },
  },
  { additionalProperties: s.json() },
);
