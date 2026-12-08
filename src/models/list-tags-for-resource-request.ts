import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListTagsForResourceRequest = {
  /**
   * The Amazon Resource Name (ARN) of the index, FAQ, data source, or other resource to get a list
   * of tags for. For example, the ARN of an index is constructed as follows:
   * arn:aws:kendra:your-region:your-account-id:index/index-id For information on how to construct
   * an ARN for all types of Amazon Kendra resources, see Resource types.
   */
  resourceArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listTagsForResourceRequestSchema: Schema<ListTagsForResourceRequest> =
  s.object<ListTagsForResourceRequest>(
    {
      resourceArn: s.string(),
      _keysMap: {
        resourceArn: "ResourceARN",
      },
    },
    { additionalProperties: s.json() },
  );
