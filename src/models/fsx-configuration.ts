import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataSourceToIndexFieldMappingSchema,
  type DataSourceToIndexFieldMapping,
} from "./data-source-to-index-field-mapping.js";
import {
  dataSourceVpcConfigurationSchema,
  type DataSourceVpcConfiguration,
} from "./data-source-vpc-configuration.js";

export type FsxConfiguration = {
  /**
   * The identifier of the Amazon FSx file system. You can find your file system ID on the file
   * system dashboard in the Amazon FSx console. For information on how to create a file system in
   * Amazon FSx console, using Windows File Server as an example, see Amazon FSx Getting started
   * guide.
   */
  fileSystemId: string;
  /**
   * The Amazon FSx file system type. Windows is currently the only supported type.
   *
   * @default "WINDOWS"
   */
  fileSystemType?: "WINDOWS";
  vpcConfiguration: DataSourceVpcConfiguration;
  /**
   * The Amazon Resource Name (ARN) of an Secrets Manager secret that contains the key-value pairs
   * required to connect to your Amazon FSx file system. Windows is currently the only supported
   * type. The secret must contain a JSON structure with the following keys: username—The Active
   * Directory user name, along with the Domain Name System (DNS) domain name. For example,
   * user@corp.example.com. The Active Directory user account must have read and mounting access to
   * the Amazon FSx file system for Windows. password—The password of the Active Directory user
   * account with read and mounting access to the Amaz
   */
  secretArn?: string;
  /**
   * A list of regular expression patterns to include certain files in your Amazon FSx file system.
   * Files that match the patterns are included in the index. Files that don't match the patterns
   * are excluded from the index. If a file matches both an inclusion and exclusion pattern, the
   * exclusion pattern takes precedence and the file isn't included in the index.
   */
  inclusionPatterns?: string[];
  /**
   * A list of regular expression patterns to exclude certain files in your Amazon FSx file system.
   * Files that match the patterns are excluded from the index. Files that don't match the patterns
   * are included in the index. If a file matches both an inclusion and exclusion pattern, the
   * exclusion pattern takes precedence and the file isn't included in the index.
   */
  exclusionPatterns?: string[];
  /**
   * A list of DataSourceToIndexFieldMapping objects that map Amazon FSx data source attributes or
   * field names to Amazon Kendra index field names. To create custom fields, use the UpdateIndex
   * API before you map to Amazon FSx fields. For more information, see Mapping data source fields.
   * The Amazon FSx data source field names must exist in your Amazon FSx custom metadata.
   */
  fieldMappings?: DataSourceToIndexFieldMapping[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fsxConfigurationSchema: Schema<FsxConfiguration> = s.object<FsxConfiguration>(
  {
    fileSystemId: s.string(),
    fileSystemType: s.defaulted(s.literal("WINDOWS"), "WINDOWS"),
    vpcConfiguration: dataSourceVpcConfigurationSchema,
    secretArn: s.optional(s.string()),
    inclusionPatterns: s.optional(s.array(s.string())),
    exclusionPatterns: s.optional(s.array(s.string())),
    fieldMappings: s.optional(s.array(s.lazy(() => dataSourceToIndexFieldMappingSchema))),
    _keysMap: {
      fileSystemId: "FileSystemId",
      fileSystemType: "FileSystemType",
      vpcConfiguration: "VpcConfiguration",
      secretArn: "SecretArn",
      inclusionPatterns: "InclusionPatterns",
      exclusionPatterns: "ExclusionPatterns",
      fieldMappings: "FieldMappings",
    },
  },
  { additionalProperties: s.json() },
);
