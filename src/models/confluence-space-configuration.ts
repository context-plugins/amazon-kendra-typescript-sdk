import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  confluenceSpaceToIndexFieldMappingSchema,
  type ConfluenceSpaceToIndexFieldMapping,
} from "./confluence-space-to-index-field-mapping.js";

export type ConfluenceSpaceConfiguration = {
  /**
   * TRUE to index personal spaces. You can add restrictions to items in personal spaces. If
   * personal spaces are indexed, queries without user context information may return restricted
   * items from a personal space in their results. For more information, see Filtering on user
   * context.
   */
  crawlPersonalSpaces?: boolean;
  /** TRUE to index archived spaces. */
  crawlArchivedSpaces?: boolean;
  /**
   * A list of space keys for Confluence spaces. If you include a key, the blogs, documents, and
   * attachments in the space are indexed. Spaces that aren't in the list aren't indexed. A space in
   * the list must exist. Otherwise, Amazon Kendra logs an error when the data source is
   * synchronized. If a space is in both the IncludeSpaces and the ExcludeSpaces list, the space is
   * excluded.
   */
  includeSpaces?: string[];
  /**
   * A list of space keys of Confluence spaces. If you include a key, the blogs, documents, and
   * attachments in the space are not indexed. If a space is in both the ExcludeSpaces and the
   * IncludeSpaces list, the space is excluded.
   */
  excludeSpaces?: string[];
  /**
   * Maps attributes or field names of Confluence spaces to Amazon Kendra index field names. To
   * create custom fields, use the UpdateIndex API before you map to Confluence fields. For more
   * information, see Mapping data source fields. The Confluence data source field names must exist
   * in your Confluence custom metadata. If you specify the SpaceFieldMappings parameter, you must
   * specify at least one field mapping.
   */
  spaceFieldMappings?: ConfluenceSpaceToIndexFieldMapping[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const confluenceSpaceConfigurationSchema: Schema<ConfluenceSpaceConfiguration> =
  s.object<ConfluenceSpaceConfiguration>(
    {
      crawlPersonalSpaces: s.optional(s.boolean()),
      crawlArchivedSpaces: s.optional(s.boolean()),
      includeSpaces: s.optional(s.array(s.string())),
      excludeSpaces: s.optional(s.array(s.string())),
      spaceFieldMappings: s.optional(s.array(s.lazy(() => confluenceSpaceToIndexFieldMappingSchema))),
      _keysMap: {
        crawlPersonalSpaces: "CrawlPersonalSpaces",
        crawlArchivedSpaces: "CrawlArchivedSpaces",
        includeSpaces: "IncludeSpaces",
        excludeSpaces: "ExcludeSpaces",
        spaceFieldMappings: "SpaceFieldMappings",
      },
    },
    { additionalProperties: s.json() },
  );
