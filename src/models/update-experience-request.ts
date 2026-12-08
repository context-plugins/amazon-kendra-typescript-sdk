import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { experienceConfigurationSchema, type ExperienceConfiguration } from "./experience-configuration.js";

export type UpdateExperienceRequest = {
  /** The identifier of your Amazon Kendra experience you want to update. */
  id: string;
  /** A new name for your Amazon Kendra experience. */
  name?: string;
  /** The identifier of the index for your Amazon Kendra experience. */
  indexId: string;
  /**
   * The Amazon Resource Name (ARN) of an IAM role with permission to access the Query API,
   * QuerySuggestions API, SubmitFeedback API, and IAM Identity Center that stores your users and
   * groups information. For more information, see IAM roles for Amazon Kendra.
   */
  roleArn?: string;
  configuration?: ExperienceConfiguration;
  /** A new description for your Amazon Kendra experience. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateExperienceRequestSchema: Schema<UpdateExperienceRequest> =
  s.object<UpdateExperienceRequest>(
    {
      id: s.string(),
      name: s.optional(s.string()),
      indexId: s.string(),
      roleArn: s.optional(s.string()),
      configuration: s.optional(s.lazy(() => experienceConfigurationSchema)),
      description: s.optional(s.string()),
      _keysMap: {
        id: "Id",
        name: "Name",
        indexId: "IndexId",
        roleArn: "RoleArn",
        configuration: "Configuration",
        description: "Description",
      },
    },
    { additionalProperties: s.json() },
  );
