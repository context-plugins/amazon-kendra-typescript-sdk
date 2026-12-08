import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { documentAttributeSchema, type DocumentAttribute } from "./document-attribute.js";
import { expandedResultItemSchema, type ExpandedResultItem } from "./expanded-result-item.js";

export type CollapsedResultDetail = {
  documentAttribute: DocumentAttribute;
  /** A list of results in the collapsed group. */
  expandedResults?: ExpandedResultItem[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const collapsedResultDetailSchema: Schema<CollapsedResultDetail> = s.object<CollapsedResultDetail>(
  {
    documentAttribute: documentAttributeSchema,
    expandedResults: s.optional(s.array(s.lazy(() => expandedResultItemSchema))),
    _keysMap: {
      documentAttribute: "DocumentAttribute",
      expandedResults: "ExpandedResults",
    },
  },
  { additionalProperties: s.json() },
);
