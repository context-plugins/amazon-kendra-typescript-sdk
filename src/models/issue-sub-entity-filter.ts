import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const IssueSubEntityFilter = {
  Comments: "COMMENTS",
  Attachments: "ATTACHMENTS",
  Worklogs: "WORKLOGS",
} as const;
export type IssueSubEntityFilter =
  | (typeof IssueSubEntityFilter)[keyof typeof IssueSubEntityFilter]
  | (string & {});

export const issueSubEntityFilterSchema: EnumSchema<IssueSubEntityFilter> =
  s.enumOf<IssueSubEntityFilter>(IssueSubEntityFilter);
