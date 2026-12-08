import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { hierarchicalPrincipalSchema, type HierarchicalPrincipal } from "./hierarchical-principal.js";
import { principalSchema, type Principal } from "./principal.js";

export type DescribeAccessControlConfigurationResponse = {
  /** The name for the access control configuration. */
  name: string;
  /** The description for the access control configuration. */
  description?: string;
  /**
   * The error message containing details if there are issues processing the access control
   * configuration.
   */
  errorMessage?: string;
  /**
   * Information on principals (users and/or groups) and which documents they should have access to.
   * This is useful for user context filtering, where search results are filtered based on the user
   * or their group access to documents.
   */
  accessControlList?: Principal[];
  /**
   * The list of principal lists that define the hierarchy for which documents users should have
   * access to.
   */
  hierarchicalAccessControlList?: HierarchicalPrincipal[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeAccessControlConfigurationResponseSchema: Schema<DescribeAccessControlConfigurationResponse> =
  s.object<DescribeAccessControlConfigurationResponse>(
    {
      name: s.string(),
      description: s.optional(s.string()),
      errorMessage: s.optional(s.string()),
      accessControlList: s.optional(s.array(s.lazy(() => principalSchema))),
      hierarchicalAccessControlList: s.optional(s.array(s.lazy(() => hierarchicalPrincipalSchema))),
      _keysMap: {
        name: "Name",
        description: "Description",
        errorMessage: "ErrorMessage",
        accessControlList: "AccessControlList",
        hierarchicalAccessControlList: "HierarchicalAccessControlList",
      },
    },
    { additionalProperties: s.json() },
  );
