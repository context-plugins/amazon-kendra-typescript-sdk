import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  confluencePageToIndexFieldMappingSchema,
  type ConfluencePageToIndexFieldMapping,
} from "./confluence-page-to-index-field-mapping.js";

export type ConfluencePageConfiguration = {
  /**
   * Maps attributes or field names of Confluence pages to Amazon Kendra index field names. To
   * create custom fields, use the UpdateIndex API before you map to Confluence fields. For more
   * information, see Mapping data source fields. The Confluence data source field names must exist
   * in your Confluence custom metadata. If you specify the PageFieldMappings parameter, you must
   * specify at least one field mapping.
   */
  pageFieldMappings?: ConfluencePageToIndexFieldMapping[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const confluencePageConfigurationSchema: Schema<ConfluencePageConfiguration> =
  s.object<ConfluencePageConfiguration>(
    {
      pageFieldMappings: s.optional(s.array(s.lazy(() => confluencePageToIndexFieldMappingSchema))),
      _keysMap: {
        pageFieldMappings: "PageFieldMappings",
      },
    },
    { additionalProperties: s.json() },
  );
