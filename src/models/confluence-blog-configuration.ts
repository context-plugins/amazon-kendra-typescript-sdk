import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  confluenceBlogToIndexFieldMappingSchema,
  type ConfluenceBlogToIndexFieldMapping,
} from "./confluence-blog-to-index-field-mapping.js";

export type ConfluenceBlogConfiguration = {
  /**
   * Maps attributes or field names of Confluence blogs to Amazon Kendra index field names. To
   * create custom fields, use the UpdateIndex API before you map to Confluence fields. For more
   * information, see Mapping data source fields. The Confluence data source field names must exist
   * in your Confluence custom metadata. If you specify the BlogFieldMappings parameter, you must
   * specify at least one field mapping.
   */
  blogFieldMappings?: ConfluenceBlogToIndexFieldMapping[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const confluenceBlogConfigurationSchema: Schema<ConfluenceBlogConfiguration> =
  s.object<ConfluenceBlogConfiguration>(
    {
      blogFieldMappings: s.optional(s.array(s.lazy(() => confluenceBlogToIndexFieldMappingSchema))),
      _keysMap: {
        blogFieldMappings: "BlogFieldMappings",
      },
    },
    { additionalProperties: s.json() },
  );
