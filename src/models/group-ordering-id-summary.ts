import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAwsKendraFrontendServicePrincipalMappingApiSchema,
  type StatusAwsKendraFrontendServicePrincipalMappingApi,
} from "./status-aws-kendra-frontend-service-principal-mapping-api.js";

export type GroupOrderingIdSummary = {
  /**
   * The current processing status of actions for mapping users to their groups. The status can be
   * either PROCESSING, SUCCEEDED, DELETING, DELETED, or FAILED.
   */
  status?: StatusAwsKendraFrontendServicePrincipalMappingApi;
  /**
   * The Unix timestamp when an action was last updated. An action can be a PUT or DELETE action for
   * mapping users to their groups.
   */
  lastUpdatedAt?: Date;
  /**
   * The Unix timestamp when an action was received by Amazon Kendra. An action can be a PUT or
   * DELETE action for mapping users to their groups.
   */
  receivedAt?: Date;
  /**
   * The order in which actions should complete processing. An action can be a PUT or DELETE action
   * for mapping users to their groups.
   */
  orderingId?: number;
  /**
   * The reason an action could not be processed. An action can be a PUT or DELETE action for
   * mapping users to their groups.
   */
  failureReason?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const groupOrderingIdSummarySchema: Schema<GroupOrderingIdSummary> = s.object<GroupOrderingIdSummary>(
  {
    status: s.optional(s.lazy(() => statusAwsKendraFrontendServicePrincipalMappingApiSchema)),
    lastUpdatedAt: s.optional(s.dateTime()),
    receivedAt: s.optional(s.dateTime()),
    orderingId: s.optional(s.int()),
    failureReason: s.optional(s.string()),
    _keysMap: {
      status: "Status",
      lastUpdatedAt: "LastUpdatedAt",
      receivedAt: "ReceivedAt",
      orderingId: "OrderingId",
      failureReason: "FailureReason",
    },
  },
  { additionalProperties: s.json() },
);
