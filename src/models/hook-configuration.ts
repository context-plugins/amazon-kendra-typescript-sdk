import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  documentAttributeConditionSchema,
  type DocumentAttributeCondition,
} from "./document-attribute-condition.js";

export type HookConfiguration = {
  invocationCondition?: DocumentAttributeCondition;
  /**
   * The Amazon Resource Name (ARN) of an IAM role with permission to run a Lambda function during
   * ingestion. For more information, see an IAM roles for Amazon Kendra.
   */
  lambdaArn: string;
  /**
   * Stores the original, raw documents or the structured, parsed documents before and after
   * altering them. For more information, see Data contracts for Lambda functions.
   */
  s3Bucket: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const hookConfigurationSchema: Schema<HookConfiguration> = s.object<HookConfiguration>(
  {
    invocationCondition: s.optional(s.lazy(() => documentAttributeConditionSchema)),
    lambdaArn: s.string(),
    s3Bucket: s.string(),
    _keysMap: {
      invocationCondition: "InvocationCondition",
      lambdaArn: "LambdaArn",
      s3Bucket: "S3Bucket",
    },
  },
  { additionalProperties: s.json() },
);
