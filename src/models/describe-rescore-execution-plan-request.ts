import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeRescoreExecutionPlanRequest = {
  /** The identifier of the rescore execution plan that you want to get information on. */
  id: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeRescoreExecutionPlanRequestSchema: Schema<DescribeRescoreExecutionPlanRequest> =
  s.object<DescribeRescoreExecutionPlanRequest>(
    {
      id: s.string(),
      _keysMap: {
        id: "Id",
      },
    },
    { additionalProperties: s.json() },
  );
