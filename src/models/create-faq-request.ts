import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fileFormatSchema, type FileFormat } from "./file-format.js";
import { s3PathSchema, type S3Path } from "./s3-path.js";
import { tagSchema, type Tag } from "./tag.js";

export type CreateFaqRequest = {
  /** The identifier of the index for the FAQ. */
  indexId: string;
  /** A name for the FAQ. */
  name: string;
  /** A description for the FAQ. */
  description?: string;
  s3Path: S3Path;
  /**
   * The Amazon Resource Name (ARN) of an IAM role with permission to access the S3 bucket that
   * contains the FAQ file. For more information, see IAM access roles for Amazon Kendra.
   */
  roleArn: string;
  /**
   * A list of key-value pairs that identify the FAQ. You can use the tags to identify and organize
   * your resources and to control access to resources.
   */
  tags?: Tag[];
  /**
   * The format of the FAQ input file. You can choose between a basic CSV format, a CSV format that
   * includes customs attributes in a header, and a JSON format that includes custom attributes. The
   * default format is CSV. The format must match the format of the file stored in the S3 bucket
   * identified in the S3Path parameter. For more information, see Adding questions and answers.
   */
  fileFormat?: FileFormat;
  /**
   * A token that you provide to identify the request to create a FAQ. Multiple calls to the
   * CreateFaqRequest API with the same client token will create only one FAQ.
   */
  clientToken?: string;
  /**
   * The code for a language. This allows you to support a language for the FAQ document. English is
   * supported by default. For more information on supported languages, including their codes, see
   * Adding documents in languages other than English.
   */
  languageCode?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createFaqRequestSchema: Schema<CreateFaqRequest> = s.object<CreateFaqRequest>(
  {
    indexId: s.string(),
    name: s.string(),
    description: s.optional(s.string()),
    s3Path: s3PathSchema,
    roleArn: s.string(),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    fileFormat: s.optional(s.lazy(() => fileFormatSchema)),
    clientToken: s.optional(s.string()),
    languageCode: s.optional(s.string()),
    _keysMap: {
      indexId: "IndexId",
      name: "Name",
      description: "Description",
      s3Path: "S3Path",
      roleArn: "RoleArn",
      tags: "Tags",
      fileFormat: "FileFormat",
      clientToken: "ClientToken",
      languageCode: "LanguageCode",
    },
  },
  { additionalProperties: s.json() },
);
