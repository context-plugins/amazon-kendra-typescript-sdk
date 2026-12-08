import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { hierarchicalPrincipalSchema, type HierarchicalPrincipal } from "./hierarchical-principal.js";
import { principalSchema, type Principal } from "./principal.js";

export type UpdateAccessControlConfigurationRequest = {
  /** The identifier of the index for an access control configuration. */
  indexId: string;
  /** The identifier of the access control configuration you want to update. */
  id: string;
  /** A new name for the access control configuration. */
  name?: string;
  /** A new description for the access control configuration. */
  description?: string;
  /**
   * Information you want to update on principals (users and/or groups) and which documents they
   * should have access to. This is useful for user context filtering, where search results are
   * filtered based on the user or their group access to documents.
   */
  accessControlList?: Principal[];
  /**
   * The updated list of principal lists that define the hierarchy for which documents users should
   * have access to.
   */
  hierarchicalAccessControlList?: HierarchicalPrincipal[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateAccessControlConfigurationRequestSchema: Schema<UpdateAccessControlConfigurationRequest> =
  s.object<UpdateAccessControlConfigurationRequest>(
    {
      indexId: s.string(),
      id: s.string(),
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      accessControlList: s.optional(s.array(s.lazy(() => principalSchema))),
      hierarchicalAccessControlList: s.optional(s.array(s.lazy(() => hierarchicalPrincipalSchema))),
      _keysMap: {
        indexId: "IndexId",
        id: "Id",
        name: "Name",
        description: "Description",
        accessControlList: "AccessControlList",
        hierarchicalAccessControlList: "HierarchicalAccessControlList",
      },
    },
    { additionalProperties: s.json() },
  );
