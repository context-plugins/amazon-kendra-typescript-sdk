import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusThesaurusSummarySchema, type StatusThesaurusSummary } from "./status-thesaurus-summary.js";

export type ThesaurusSummary = {
  /** The identifier of the thesaurus. */
  id?: string;
  /** The name of the thesaurus. */
  name?: string;
  /** The status of the thesaurus. */
  status?: StatusThesaurusSummary;
  /** The Unix timestamp when the thesaurus was created. */
  createdAt?: Date;
  /** The Unix timestamp when the thesaurus was last updated. */
  updatedAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const thesaurusSummarySchema: Schema<ThesaurusSummary> = s.object<ThesaurusSummary>(
  {
    id: s.optional(s.string()),
    name: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusThesaurusSummarySchema)),
    createdAt: s.optional(s.dateTime()),
    updatedAt: s.optional(s.dateTime()),
    _keysMap: {
      id: "Id",
      name: "Name",
      status: "Status",
      createdAt: "CreatedAt",
      updatedAt: "UpdatedAt",
    },
  },
  { additionalProperties: s.json() },
);
