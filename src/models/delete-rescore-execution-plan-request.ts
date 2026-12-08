import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteRescoreExecutionPlanRequest = {
  /** The identifier of the rescore execution plan that you want to delete. */
  id: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteRescoreExecutionPlanRequestSchema: Schema<DeleteRescoreExecutionPlanRequest> =
  s.object<DeleteRescoreExecutionPlanRequest>(
    {
      id: s.string(),
      _keysMap: {
        id: "Id",
      },
    },
    { additionalProperties: s.json() },
  );
