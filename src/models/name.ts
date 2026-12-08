import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The name of the standard object. */
export const Name = {
  Account: "ACCOUNT",
  Campaign: "CAMPAIGN",
  Case: "CASE",
  Contact: "CONTACT",
  Contract: "CONTRACT",
  Document: "DOCUMENT",
  Group: "GROUP",
  Idea: "IDEA",
  Lead: "LEAD",
  Opportunity: "OPPORTUNITY",
  Partner: "PARTNER",
  Pricebook: "PRICEBOOK",
  Product: "PRODUCT",
  Profile: "PROFILE",
  Solution: "SOLUTION",
  Task: "TASK",
  User: "USER",
} as const;
export type Name = (typeof Name)[keyof typeof Name] | (string & {});

export const nameSchema: EnumSchema<Name> = s.enumOf<Name>(Name);
