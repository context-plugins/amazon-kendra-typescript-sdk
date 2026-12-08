import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  accessControlListConfigurationSchema,
  type AccessControlListConfiguration,
} from "./access-control-list-configuration.js";
import {
  documentsMetadataConfigurationSchema,
  type DocumentsMetadataConfiguration,
} from "./documents-metadata-configuration.js";

export type S3DataSourceConfiguration = {
  /** The name of the bucket that contains the documents. */
  bucketName: string;
  /** A list of S3 prefixes for the documents that should be included in the index. */
  inclusionPrefixes?: string[];
  /**
   * A list of glob patterns (patterns that can expand a wildcard pattern into a list of path names
   * that match the given pattern) for certain file names and file types to include in your index.
   * If a document matches both an inclusion and exclusion prefix or pattern, the exclusion prefix
   * takes precendence and the document is not indexed. Examples of glob patterns include:
   * /myapp/config/*—All files inside config directory. **&#47;*.png—All .png files in all
   * directories. **&#47;*.{png, ico, md}—All .png, .ico or .md files in all directories.
   * /myapp/src/**&#47;*.ts—All .ts files inside src directory (and all its s
   */
  inclusionPatterns?: string[];
  /**
   * A list of glob patterns (patterns that can expand a wildcard pattern into a list of path names
   * that match the given pattern) for certain file names and file types to exclude from your index.
   * If a document matches both an inclusion and exclusion prefix or pattern, the exclusion prefix
   * takes precendence and the document is not indexed. Examples of glob patterns include:
   * /myapp/config/*—All files inside config directory. **&#47;*.png—All .png files in all
   * directories. **&#47;*.{png, ico, md}—All .png, .ico or .md files in all directories.
   * /myapp/src/**&#47;*.ts—All .ts files inside src directory (and all its
   */
  exclusionPatterns?: string[];
  documentsMetadataConfiguration?: DocumentsMetadataConfiguration;
  accessControlListConfiguration?: AccessControlListConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const s3DataSourceConfigurationSchema: Schema<S3DataSourceConfiguration> =
  s.object<S3DataSourceConfiguration>(
    {
      bucketName: s.string(),
      inclusionPrefixes: s.optional(s.array(s.string())),
      inclusionPatterns: s.optional(s.array(s.string())),
      exclusionPatterns: s.optional(s.array(s.string())),
      documentsMetadataConfiguration: s.optional(s.lazy(() => documentsMetadataConfigurationSchema)),
      accessControlListConfiguration: s.optional(s.lazy(() => accessControlListConfigurationSchema)),
      _keysMap: {
        bucketName: "BucketName",
        inclusionPrefixes: "InclusionPrefixes",
        inclusionPatterns: "InclusionPatterns",
        exclusionPatterns: "ExclusionPatterns",
        documentsMetadataConfiguration: "DocumentsMetadataConfiguration",
        accessControlListConfiguration: "AccessControlListConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
