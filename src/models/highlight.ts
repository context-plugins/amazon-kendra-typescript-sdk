import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  typeAwsKendraFrontendServiceOperationsApiSchema,
  type TypeAwsKendraFrontendServiceOperationsApi,
} from "./type-aws-kendra-frontend-service-operations-api.js";

export type Highlight = {
  /** The zero-based location in the response string where the highlight starts. */
  beginOffset: number;
  /** The zero-based location in the response string where the highlight ends. */
  endOffset: number;
  /**
   * Indicates whether the response is the best response. True if this is the best response;
   * otherwise, false.
   */
  topAnswer?: boolean;
  /** The highlight type. */
  type?: TypeAwsKendraFrontendServiceOperationsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const highlightSchema: Schema<Highlight> = s.object<Highlight>(
  {
    beginOffset: s.int(),
    endOffset: s.int(),
    topAnswer: s.optional(s.boolean()),
    type: s.optional(s.lazy(() => typeAwsKendraFrontendServiceOperationsApiSchema)),
    _keysMap: {
      beginOffset: "BeginOffset",
      endOffset: "EndOffset",
      topAnswer: "TopAnswer",
      type: "Type",
    },
  },
  { additionalProperties: s.json() },
);
