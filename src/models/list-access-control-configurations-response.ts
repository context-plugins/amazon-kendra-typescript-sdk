import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  accessControlConfigurationSummarySchema,
  type AccessControlConfigurationSummary,
} from "./access-control-configuration-summary.js";

export type ListAccessControlConfigurationsResponse = {
  /**
   * If the response is truncated, Amazon Kendra returns this token, which you can use in the
   * subsequent request to retrieve the next set of access control configurations.
   */
  nextToken?: string;
  /** The details of your access control configurations. */
  accessControlConfigurations: AccessControlConfigurationSummary[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAccessControlConfigurationsResponseSchema: Schema<ListAccessControlConfigurationsResponse> =
  s.object<ListAccessControlConfigurationsResponse>(
    {
      nextToken: s.optional(s.string()),
      accessControlConfigurations: s.array(s.lazy(() => accessControlConfigurationSummarySchema)),
      _keysMap: {
        nextToken: "NextToken",
        accessControlConfigurations: "AccessControlConfigurations",
      },
    },
    { additionalProperties: s.json() },
  );
