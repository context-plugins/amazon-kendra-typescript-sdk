import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UntagResourceRequest = {
  /**
   * The Amazon Resource Name (ARN) of the index, FAQ, data source, or other resource to remove a
   * tag. For example, the ARN of an index is constructed as follows:
   * arn:aws:kendra:your-region:your-account-id:index/index-id For information on how to construct
   * an ARN for all types of Amazon Kendra resources, see Resource types.
   */
  resourceArn: string;
  /**
   * A list of tag keys to remove from the index, FAQ, data source, or other resource. If a tag key
   * doesn't exist for the resource, it is ignored.
   */
  tagKeys: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const untagResourceRequestSchema: Schema<UntagResourceRequest> = s.object<UntagResourceRequest>(
  {
    resourceArn: s.string(),
    tagKeys: s.array(s.string()),
    _keysMap: {
      resourceArn: "ResourceARN",
      tagKeys: "TagKeys",
    },
  },
  { additionalProperties: s.json() },
);
