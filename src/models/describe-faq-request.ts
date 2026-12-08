import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeFaqRequest = {
  /** The identifier of the FAQ you want to get information on. */
  id: string;
  /** The identifier of the index for the FAQ. */
  indexId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeFaqRequestSchema: Schema<DescribeFaqRequest> = s.object<DescribeFaqRequest>(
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
