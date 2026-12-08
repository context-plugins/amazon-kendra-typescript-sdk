import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { experienceConfigurationSchema, type ExperienceConfiguration } from "./experience-configuration.js";
import { experienceEndpointSchema, type ExperienceEndpoint } from "./experience-endpoint.js";
import {
  statusAwsKendraFrontendServiceExperienceApiSchema,
  type StatusAwsKendraFrontendServiceExperienceApi,
} from "./status-aws-kendra-frontend-service-experience-api.js";

export type DescribeExperienceResponse = {
  /** Shows the identifier of your Amazon Kendra experience. */
  id?: string;
  /** Shows the identifier of the index for your Amazon Kendra experience. */
  indexId?: string;
  /** Shows the name of your Amazon Kendra experience. */
  name?: string;
  /**
   * Shows the endpoint URLs for your Amazon Kendra experiences. The URLs are unique and fully
   * hosted by Amazon Web Services.
   */
  endpoints?: ExperienceEndpoint[];
  configuration?: ExperienceConfiguration;
  /** The Unix timestamp when your Amazon Kendra experience was created. */
  createdAt?: Date;
  /** The Unix timestamp when your Amazon Kendra experience was last updated. */
  updatedAt?: Date;
  /** Shows the description for your Amazon Kendra experience. */
  description?: string;
  /**
   * The current processing status of your Amazon Kendra experience. When the status is ACTIVE, your
   * Amazon Kendra experience is ready to use. When the status is FAILED, the ErrorMessage field
   * contains the reason that this failed.
   */
  status?: StatusAwsKendraFrontendServiceExperienceApi;
  /**
   * The Amazon Resource Name (ARN) of the IAM role with permission to access the Query API,
   * QuerySuggestions API, SubmitFeedback API, and IAM Identity Center that stores your users and
   * groups information.
   */
  roleArn?: string;
  /** The reason your Amazon Kendra experience could not properly process. */
  errorMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeExperienceResponseSchema: Schema<DescribeExperienceResponse> =
  s.object<DescribeExperienceResponse>(
    {
      id: s.optional(s.string()),
      indexId: s.optional(s.string()),
      name: s.optional(s.string()),
      endpoints: s.optional(s.array(s.lazy(() => experienceEndpointSchema))),
      configuration: s.optional(s.lazy(() => experienceConfigurationSchema)),
      createdAt: s.optional(s.dateTime()),
      updatedAt: s.optional(s.dateTime()),
      description: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusAwsKendraFrontendServiceExperienceApiSchema)),
      roleArn: s.optional(s.string()),
      errorMessage: s.optional(s.string()),
      _keysMap: {
        id: "Id",
        indexId: "IndexId",
        name: "Name",
        endpoints: "Endpoints",
        configuration: "Configuration",
        createdAt: "CreatedAt",
        updatedAt: "UpdatedAt",
        description: "Description",
        status: "Status",
        roleArn: "RoleArn",
        errorMessage: "ErrorMessage",
      },
    },
    { additionalProperties: s.json() },
  );
