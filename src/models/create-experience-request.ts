import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { experienceConfigurationSchema, type ExperienceConfiguration } from "./experience-configuration.js";

export type CreateExperienceRequest = {
  /** A name for your Amazon Kendra experience. */
  name: string;
  /** The identifier of the index for your Amazon Kendra experience. */
  indexId: string;
  /**
   * The Amazon Resource Name (ARN) of an IAM role with permission to access Query API,
   * GetQuerySuggestions API, and other required APIs. The role also must include permission to
   * access IAM Identity Center that stores your user and group information. For more information,
   * see IAM access roles for Amazon Kendra.
   */
  roleArn?: string;
  configuration?: ExperienceConfiguration;
  /** A description for your Amazon Kendra experience. */
  description?: string;
  /**
   * A token that you provide to identify the request to create your Amazon Kendra experience.
   * Multiple calls to the CreateExperience API with the same client token creates only one Amazon
   * Kendra experience.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createExperienceRequestSchema: Schema<CreateExperienceRequest> =
  s.object<CreateExperienceRequest>(
    {
      name: s.string(),
      indexId: s.string(),
      roleArn: s.optional(s.string()),
      configuration: s.optional(s.lazy(() => experienceConfigurationSchema)),
      description: s.optional(s.string()),
      clientToken: s.optional(s.string()),
      _keysMap: {
        name: "Name",
        indexId: "IndexId",
        roleArn: "RoleArn",
        configuration: "Configuration",
        description: "Description",
        clientToken: "ClientToken",
      },
    },
    { additionalProperties: s.json() },
  );
