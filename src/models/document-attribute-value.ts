import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DocumentAttributeValue = {
  /** A string, such as "department". */
  stringValue?: string;
  /** A list of strings. The default maximum length or number of strings is 10. */
  stringListValue?: string[];
  /** A long integer value. */
  longValue?: number;
  /**
   * A date expressed as an ISO 8601 string. It is important for the time zone to be included in the
   * ISO 8601 date-time format. For example, 2012-03-25T12:30:10+01:00 is the ISO 8601 date-time
   * format for March 25th 2012 at 12:30PM (plus 10 seconds) in Central European Time.
   */
  dateValue?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const documentAttributeValueSchema: Schema<DocumentAttributeValue> = s.object<DocumentAttributeValue>(
  {
    stringValue: s.optional(s.string()),
    stringListValue: s.optional(s.array(s.string())),
    longValue: s.optional(s.int()),
    dateValue: s.optional(s.dateTime()),
    _keysMap: {
      stringValue: "StringValue",
      stringListValue: "StringListValue",
      longValue: "LongValue",
      dateValue: "DateValue",
    },
  },
  { additionalProperties: s.json() },
);
