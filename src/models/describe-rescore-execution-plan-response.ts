import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  kendraRankingCapacityUnitsConfigurationSchema,
  type KendraRankingCapacityUnitsConfiguration,
} from "./kendra-ranking-capacity-units-configuration.js";
import {
  statusAwsKendraFrontendServiceRescoreExecutionPlanApiSchema,
  type StatusAwsKendraFrontendServiceRescoreExecutionPlanApi,
} from "./status-aws-kendra-frontend-service-rescore-execution-plan-api.js";

export type DescribeRescoreExecutionPlanResponse = {
  /** The identifier of the rescore execution plan. */
  id?: string;
  /** The Amazon Resource Name (ARN) of the rescore execution plan. */
  arn?: string;
  /** The name for the rescore execution plan. */
  name?: string;
  /** The description for the rescore execution plan. */
  description?: string;
  capacityUnits?: KendraRankingCapacityUnitsConfiguration;
  /** The Unix timestamp of when the rescore execution plan was created. */
  createdAt?: Date;
  /** The Unix timestamp of when the rescore execution plan was last updated. */
  updatedAt?: Date;
  /**
   * The current status of the rescore execution plan. When the value is ACTIVE, the rescore
   * execution plan is ready for use. If the Status field value is FAILED, the ErrorMessage field
   * contains a message that explains why.
   */
  status?: StatusAwsKendraFrontendServiceRescoreExecutionPlanApi;
  /**
   * When the Status field value is FAILED, the ErrorMessage field contains a message that explains
   * why.
   */
  errorMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeRescoreExecutionPlanResponseSchema: Schema<DescribeRescoreExecutionPlanResponse> =
  s.object<DescribeRescoreExecutionPlanResponse>(
    {
      id: s.optional(s.string()),
      arn: s.optional(s.string()),
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      capacityUnits: s.optional(s.lazy(() => kendraRankingCapacityUnitsConfigurationSchema)),
      createdAt: s.optional(s.dateTime()),
      updatedAt: s.optional(s.dateTime()),
      status: s.optional(s.lazy(() => statusAwsKendraFrontendServiceRescoreExecutionPlanApiSchema)),
      errorMessage: s.optional(s.string()),
      _keysMap: {
        id: "Id",
        arn: "Arn",
        name: "Name",
        description: "Description",
        capacityUnits: "CapacityUnits",
        createdAt: "CreatedAt",
        updatedAt: "UpdatedAt",
        status: "Status",
        errorMessage: "ErrorMessage",
      },
    },
    { additionalProperties: s.json() },
  );
