import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataSourceToIndexFieldMappingSchema,
  type DataSourceToIndexFieldMapping,
} from "./data-source-to-index-field-mapping.js";
import { oneDriveUsersSchema, type OneDriveUsers } from "./one-drive-users.js";

export type OneDriveConfiguration = {
  /** The Azure Active Directory domain of the organization. */
  tenantDomain: string;
  /**
   * The Amazon Resource Name (ARN) of an Secrets Managersecret that contains the user name and
   * password to connect to OneDrive. The user name should be the application ID for the OneDrive
   * application, and the password is the application key for the OneDrive application.
   */
  secretArn: string;
  oneDriveUsers: OneDriveUsers;
  /**
   * A list of regular expression patterns to include certain documents in your OneDrive. Documents
   * that match the patterns are included in the index. Documents that don't match the patterns are
   * excluded from the index. If a document matches both an inclusion and exclusion pattern, the
   * exclusion pattern takes precedence and the document isn't included in the index. The pattern is
   * applied to the file name.
   */
  inclusionPatterns?: string[];
  /**
   * A list of regular expression patterns to exclude certain documents in your OneDrive. Documents
   * that match the patterns are excluded from the index. Documents that don't match the patterns
   * are included in the index. If a document matches both an inclusion and exclusion pattern, the
   * exclusion pattern takes precedence and the document isn't included in the index. The pattern is
   * applied to the file name.
   */
  exclusionPatterns?: string[];
  /**
   * A list of DataSourceToIndexFieldMapping objects that map OneDrive data source attributes or
   * field names to Amazon Kendra index field names. To create custom fields, use the UpdateIndex
   * API before you map to OneDrive fields. For more information, see Mapping data source fields.
   * The OneDrive data source field names must exist in your OneDrive custom metadata.
   */
  fieldMappings?: DataSourceToIndexFieldMapping[];
  /** TRUE to disable local groups information. */
  disableLocalGroups?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const oneDriveConfigurationSchema: Schema<OneDriveConfiguration> = s.object<OneDriveConfiguration>(
  {
    tenantDomain: s.string(),
    secretArn: s.string(),
    oneDriveUsers: oneDriveUsersSchema,
    inclusionPatterns: s.optional(s.array(s.string())),
    exclusionPatterns: s.optional(s.array(s.string())),
    fieldMappings: s.optional(s.array(s.lazy(() => dataSourceToIndexFieldMappingSchema))),
    disableLocalGroups: s.optional(s.boolean()),
    _keysMap: {
      tenantDomain: "TenantDomain",
      secretArn: "SecretArn",
      oneDriveUsers: "OneDriveUsers",
      inclusionPatterns: "InclusionPatterns",
      exclusionPatterns: "ExclusionPatterns",
      fieldMappings: "FieldMappings",
      disableLocalGroups: "DisableLocalGroups",
    },
  },
  { additionalProperties: s.json() },
);
