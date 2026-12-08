import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataSourceGroupSchema, type DataSourceGroup } from "./data-source-group.js";

export type UserContext = {
  /**
   * The user context token for filtering search results for a user. It must be a JWT or a JSON
   * token.
   */
  token?: string;
  /**
   * The identifier of the user you want to filter search results based on their access to
   * documents.
   */
  userId?: string;
  /**
   * The list of groups you want to filter search results based on the groups' access to documents.
   */
  groups?: string[];
  /**
   * The list of data source groups you want to filter search results based on groups' access to
   * documents in that data source.
   */
  dataSourceGroups?: DataSourceGroup[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const userContextSchema: Schema<UserContext> = s.object<UserContext>(
  {
    token: s.optional(s.string()),
    userId: s.optional(s.string()),
    groups: s.optional(s.array(s.string())),
    dataSourceGroups: s.optional(s.array(s.lazy(() => dataSourceGroupSchema))),
    _keysMap: {
      token: "Token",
      userId: "UserId",
      groups: "Groups",
      dataSourceGroups: "DataSourceGroups",
    },
  },
  { additionalProperties: s.json() },
);
