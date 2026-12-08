import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fileFormatFaqSummarySchema, type FileFormatFaqSummary } from "./file-format-faq-summary.js";
import { statusFaqSummarySchema, type StatusFaqSummary } from "./status-faq-summary.js";

export type FaqSummary = {
  /** The identifier of the FAQ. */
  id?: string;
  /** The name that you assigned the FAQ when you created or updated the FAQ. */
  name?: string;
  /** The current status of the FAQ. When the status is ACTIVE the FAQ is ready for use. */
  status?: StatusFaqSummary;
  /** The Unix timestamp when the FAQ was created. */
  createdAt?: Date;
  /** The Unix timestamp when the FAQ was last updated. */
  updatedAt?: Date;
  /** The file type used to create the FAQ. */
  fileFormat?: FileFormatFaqSummary;
  /**
   * The code for a language. This shows a supported language for the FAQ document as part of the
   * summary information for FAQs. English is supported by default. For more information on
   * supported languages, including their codes, see Adding documents in languages other than
   * English.
   */
  languageCode?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const faqSummarySchema: Schema<FaqSummary> = s.object<FaqSummary>(
  {
    id: s.optional(s.string()),
    name: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusFaqSummarySchema)),
    createdAt: s.optional(s.dateTime()),
    updatedAt: s.optional(s.dateTime()),
    fileFormat: s.optional(s.lazy(() => fileFormatFaqSummarySchema)),
    languageCode: s.optional(s.string()),
    _keysMap: {
      id: "Id",
      name: "Name",
      status: "Status",
      createdAt: "CreatedAt",
      updatedAt: "UpdatedAt",
      fileFormat: "FileFormat",
      languageCode: "LanguageCode",
    },
  },
  { additionalProperties: s.json() },
);
