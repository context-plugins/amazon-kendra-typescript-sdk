import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { hierarchicalPrincipalSchema, type HierarchicalPrincipal } from "./hierarchical-principal.js";
import { principalSchema, type Principal } from "./principal.js";

export type CreateAccessControlConfigurationRequest = {
  /** The identifier of the index to create an access control configuration for your documents. */
  indexId: string;
  /** A name for the access control configuration. */
  name: string;
  /** A description for the access control configuration. */
  description?: string;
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
  /**
   * A token that you provide to identify the request to create an access control configuration.
   * Multiple calls to the CreateAccessControlConfiguration API with the same client token will
   * create only one access control configuration.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createAccessControlConfigurationRequestSchema: Schema<CreateAccessControlConfigurationRequest> =
  s.object<CreateAccessControlConfigurationRequest>(
    {
      indexId: s.string(),
      name: s.string(),
      description: s.optional(s.string()),
      accessControlList: s.optional(s.array(s.lazy(() => principalSchema))),
      hierarchicalAccessControlList: s.optional(s.array(s.lazy(() => hierarchicalPrincipalSchema))),
      clientToken: s.optional(s.string()),
      _keysMap: {
        indexId: "IndexId",
        name: "Name",
        description: "Description",
        accessControlList: "AccessControlList",
        hierarchicalAccessControlList: "HierarchicalAccessControlList",
        clientToken: "ClientToken",
      },
    },
    { additionalProperties: s.json() },
  );
