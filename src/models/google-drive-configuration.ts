import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataSourceToIndexFieldMappingSchema,
  type DataSourceToIndexFieldMapping,
} from "./data-source-to-index-field-mapping.js";

export type GoogleDriveConfiguration = {
  /**
   * The Amazon Resource Name (ARN) of a Secrets Managersecret that contains the credentials
   * required to connect to Google Drive. For more information, see Using a Google Workspace Drive
   * data source.
   */
  secretArn: string;
  /**
   * A list of regular expression patterns to include certain items in your Google Drive, including
   * shared drives and users' My Drives. Items that match the patterns are included in the index.
   * Items that don't match the patterns are excluded from the index. If an item matches both an
   * inclusion and exclusion pattern, the exclusion pattern takes precedence and the item isn't
   * included in the index.
   */
  inclusionPatterns?: string[];
  /**
   * A list of regular expression patterns to exclude certain items in your Google Drive, including
   * shared drives and users' My Drives. Items that match the patterns are excluded from the index.
   * Items that don't match the patterns are included in the index. If an item matches both an
   * inclusion and exclusion pattern, the exclusion pattern takes precedence and the item isn't
   * included in the index.
   */
  exclusionPatterns?: string[];
  /**
   * Maps Google Drive data source attributes or field names to Amazon Kendra index field names. To
   * create custom fields, use the UpdateIndex API before you map to Google Drive fields. For more
   * information, see Mapping data source fields. The Google Drive data source field names must
   * exist in your Google Drive custom metadata.
   */
  fieldMappings?: DataSourceToIndexFieldMapping[];
  /**
   * A list of MIME types to exclude from the index. All documents matching the specified MIME type
   * are excluded. For a list of MIME types, see Using a Google Workspace Drive data source.
   */
  excludeMimeTypes?: string[];
  /**
   * A list of email addresses of the users. Documents owned by these users are excluded from the
   * index. Documents shared with excluded users are indexed unless they are excluded in another
   * way.
   */
  excludeUserAccounts?: string[];
  /**
   * A list of identifiers or shared drives to exclude from the index. All files and folders stored
   * on the shared drive are excluded.
   */
  excludeSharedDrives?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const googleDriveConfigurationSchema: Schema<GoogleDriveConfiguration> =
  s.object<GoogleDriveConfiguration>(
    {
      secretArn: s.string(),
      inclusionPatterns: s.optional(s.array(s.string())),
      exclusionPatterns: s.optional(s.array(s.string())),
      fieldMappings: s.optional(s.array(s.lazy(() => dataSourceToIndexFieldMappingSchema))),
      excludeMimeTypes: s.optional(s.array(s.string())),
      excludeUserAccounts: s.optional(s.array(s.string())),
      excludeSharedDrives: s.optional(s.array(s.string())),
      _keysMap: {
        secretArn: "SecretArn",
        inclusionPatterns: "InclusionPatterns",
        exclusionPatterns: "ExclusionPatterns",
        fieldMappings: "FieldMappings",
        excludeMimeTypes: "ExcludeMimeTypes",
        excludeUserAccounts: "ExcludeUserAccounts",
        excludeSharedDrives: "ExcludeSharedDrives",
      },
    },
    { additionalProperties: s.json() },
  );
