import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The condition operator. For example, you can use 'Contains' to partially match a string. */
export const Operator = {
  GreaterThan: "GreaterThan",
  GreaterThanOrEquals: "GreaterThanOrEquals",
  LessThan: "LessThan",
  LessThanOrEquals: "LessThanOrEquals",
  Equals: "Equals",
  NotEquals: "NotEquals",
  Contains: "Contains",
  NotContains: "NotContains",
  Exists: "Exists",
  NotExists: "NotExists",
  BeginsWith: "BeginsWith",
} as const;
export type Operator = (typeof Operator)[keyof typeof Operator] | (string & {});

export const operatorSchema: EnumSchema<Operator> = s.enumOf<Operator>(Operator);
