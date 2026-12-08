import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeAccessControlConfigurationRequest = {
  /** The identifier of the index for an access control configuration. */
  indexId: string;
  /** The identifier of the access control configuration you want to get information on. */
  id: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeAccessControlConfigurationRequestSchema: Schema<DescribeAccessControlConfigurationRequest> =
  s.object<DescribeAccessControlConfigurationRequest>(
    {
      indexId: s.string(),
      id: s.string(),
      _keysMap: {
        indexId: "IndexId",
        id: "Id",
      },
    },
    { additionalProperties: s.json() },
  );
