import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type TagResourceRequest = {
  /**
   * The Amazon Resource Name (ARN) of the index, FAQ, data source, or other resource to add a tag.
   * For example, the ARN of an index is constructed as follows:
   * arn:aws:kendra:your-region:your-account-id:index/index-id For information on how to construct
   * an ARN for all types of Amazon Kendra resources, see Resource types.
   */
  resourceArn: string;
  /**
   * A list of tag keys to add to the index, FAQ, data source, or other resource. If a tag already
   * exists, the existing value is replaced with the new value.
   */
  tags: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tagResourceRequestSchema: Schema<TagResourceRequest> = s.object<TagResourceRequest>(
  {
    resourceArn: s.string(),
    tags: s.array(s.lazy(() => tagSchema)),
    _keysMap: {
      resourceArn: "ResourceARN",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
