import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeIndexRequest = {
  /** The identifier of the index you want to get information on. */
  id: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeIndexRequestSchema: Schema<DescribeIndexRequest> = s.object<DescribeIndexRequest>(
  {
    id: s.string(),
    _keysMap: {
      id: "Id",
    },
  },
  { additionalProperties: s.json() },
);
