import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { expandConfigurationSchema, type ExpandConfiguration } from "./expand-configuration.js";
import {
  missingAttributeKeyStrategySchema,
  type MissingAttributeKeyStrategy,
} from "./missing-attribute-key-strategy.js";
import { sortingConfigurationSchema, type SortingConfiguration } from "./sorting-configuration.js";

export type CollapseConfiguration = {
  /**
   * The document attribute used to group search results. You can use any attribute that has the
   * Sortable flag set to true. You can also sort by any of the following built-in
   * attributes:"_category","_created_at", "_last_updated_at", "_version", "_view_count".
   */
  documentAttributeKey: string;
  /**
   * A prioritized list of document attributes/fields that determine the primary document among
   * those in a collapsed group.
   */
  sortingConfigurations?: SortingConfiguration[];
  /**
   * Specifies the behavior for documents without a value for the collapse attribute. Amazon Kendra
   * offers three customization options: Choose to COLLAPSE all documents with null or missing
   * values in one group. This is the default configuration. Choose to IGNORE documents with null or
   * missing values. Ignored documents will not appear in query results. Choose to EXPAND each
   * document with a null or missing value into a group of its own.
   */
  missingAttributeKeyStrategy?: MissingAttributeKeyStrategy;
  /** Specifies whether to expand the collapsed results. */
  expand?: boolean;
  expandConfiguration?: ExpandConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const collapseConfigurationSchema: Schema<CollapseConfiguration> = s.object<CollapseConfiguration>(
  {
    documentAttributeKey: s.string(),
    sortingConfigurations: s.optional(s.array(s.lazy(() => sortingConfigurationSchema))),
    missingAttributeKeyStrategy: s.optional(s.lazy(() => missingAttributeKeyStrategySchema)),
    expand: s.optional(s.boolean()),
    expandConfiguration: s.optional(s.lazy(() => expandConfigurationSchema)),
    _keysMap: {
      documentAttributeKey: "DocumentAttributeKey",
      sortingConfigurations: "SortingConfigurations",
      missingAttributeKeyStrategy: "MissingAttributeKeyStrategy",
      expand: "Expand",
      expandConfiguration: "ExpandConfiguration",
    },
  },
  { additionalProperties: s.json() },
);
