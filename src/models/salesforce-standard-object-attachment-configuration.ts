import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataSourceToIndexFieldMappingSchema,
  type DataSourceToIndexFieldMapping,
} from "./data-source-to-index-field-mapping.js";

export type SalesforceStandardObjectAttachmentConfiguration = {
  /** The name of the field used for the document title. */
  documentTitleFieldName?: string;
  /** One or more objects that map fields in attachments to Amazon Kendra index fields. */
  fieldMappings?: DataSourceToIndexFieldMapping[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const salesforceStandardObjectAttachmentConfigurationSchema: Schema<SalesforceStandardObjectAttachmentConfiguration> =
  s.object<SalesforceStandardObjectAttachmentConfiguration>(
    {
      documentTitleFieldName: s.optional(s.string()),
      fieldMappings: s.optional(s.array(s.lazy(() => dataSourceToIndexFieldMappingSchema))),
      _keysMap: {
        documentTitleFieldName: "DocumentTitleFieldName",
        fieldMappings: "FieldMappings",
      },
    },
    { additionalProperties: s.json() },
  );
