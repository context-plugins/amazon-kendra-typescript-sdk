import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribePrincipalMappingRequest = {
  /**
   * The identifier of the index required to check the processing of PUT and DELETE actions for
   * mapping users to their groups.
   */
  indexId: string;
  /**
   * The identifier of the data source to check the processing of PUT and DELETE actions for mapping
   * users to their groups.
   */
  dataSourceId?: string;
  /**
   * The identifier of the group required to check the processing of PUT and DELETE actions for
   * mapping users to their groups.
   */
  groupId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describePrincipalMappingRequestSchema: Schema<DescribePrincipalMappingRequest> =
  s.object<DescribePrincipalMappingRequest>(
    {
      indexId: s.string(),
      dataSourceId: s.optional(s.string()),
      groupId: s.string(),
      _keysMap: {
        indexId: "IndexId",
        dataSourceId: "DataSourceId",
        groupId: "GroupId",
      },
    },
    { additionalProperties: s.json() },
  );
