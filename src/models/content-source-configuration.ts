import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContentSourceConfiguration = {
  /** The identifier of the data sources you want to use for your Amazon Kendra experience. */
  dataSourceIds?: string[];
  /** The identifier of the FAQs that you want to use for your Amazon Kendra experience. */
  faqIds?: string[];
  /** TRUE to use documents you indexed directly using the BatchPutDocument API. */
  directPutContent?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contentSourceConfigurationSchema: Schema<ContentSourceConfiguration> =
  s.object<ContentSourceConfiguration>(
    {
      dataSourceIds: s.optional(s.array(s.string())),
      faqIds: s.optional(s.array(s.string())),
      directPutContent: s.optional(s.boolean()),
      _keysMap: {
        dataSourceIds: "DataSourceIds",
        faqIds: "FaqIds",
        directPutContent: "DirectPutContent",
      },
    },
    { additionalProperties: s.json() },
  );
