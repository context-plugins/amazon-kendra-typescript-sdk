import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateRescoreExecutionPlanResponse = {
  /** The identifier of the rescore execution plan. */
  id: string;
  /** The Amazon Resource Name (ARN) of the rescore execution plan. */
  arn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createRescoreExecutionPlanResponseSchema: Schema<CreateRescoreExecutionPlanResponse> =
  s.object<CreateRescoreExecutionPlanResponse>(
    {
      id: s.string(),
      arn: s.string(),
      _keysMap: {
        id: "Id",
        arn: "Arn",
      },
    },
    { additionalProperties: s.json() },
  );
