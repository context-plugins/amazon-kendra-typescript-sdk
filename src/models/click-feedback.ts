import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ClickFeedback = {
  /** The identifier of the search result that was clicked. */
  resultId: string;
  /** The Unix timestamp when the result was clicked. */
  clickTime: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const clickFeedbackSchema: Schema<ClickFeedback> = s.object<ClickFeedback>(
  {
    resultId: s.string(),
    clickTime: s.dateTime(),
    _keysMap: {
      resultId: "ResultId",
      clickTime: "ClickTime",
    },
  },
  { additionalProperties: s.json() },
);
