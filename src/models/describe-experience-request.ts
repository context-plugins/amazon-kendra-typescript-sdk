import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeExperienceRequest = {
  /** The identifier of your Amazon Kendra experience you want to get information on. */
  id: string;
  /** The identifier of the index for your Amazon Kendra experience. */
  indexId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeExperienceRequestSchema: Schema<DescribeExperienceRequest> =
  s.object<DescribeExperienceRequest>(
    {
      id: s.string(),
      indexId: s.string(),
      _keysMap: {
        id: "Id",
        indexId: "IndexId",
      },
    },
    { additionalProperties: s.json() },
  );
