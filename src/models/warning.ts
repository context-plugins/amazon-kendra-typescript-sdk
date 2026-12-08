import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { codeSchema, type Code } from "./code.js";

export type Warning = {
  /** The message that explains the problem with the query. */
  message?: string;
  /** The code used to show the type of warning for the query. */
  code?: Code;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const warningSchema: Schema<Warning> = s.object<Warning>(
  {
    message: s.optional(s.string()),
    code: s.optional(s.lazy(() => codeSchema)),
    _keysMap: {
      message: "Message",
      code: "Code",
    },
  },
  { additionalProperties: s.json() },
);
