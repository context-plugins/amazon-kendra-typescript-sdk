import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { documentAttributeValueSchema, type DocumentAttributeValue } from "./document-attribute-value.js";
import { facetResultSchema, type FacetResult } from "./facet-result.js";

export type DocumentAttributeValueCountPair = {
  documentAttributeValue?: DocumentAttributeValue;
  /** The number of documents in the response that have the attribute/field value for the key. */
  count?: number;
  /**
   * Contains the results of a document attribute/field that is a nested facet. A FacetResult
   * contains the counts for each facet nested within a facet. For example, the document attribute
   * or facet "Department" includes a value called "Engineering". In addition, the document
   * attribute or facet "SubDepartment" includes the values "Frontend" and "Backend" for documents
   * assigned to "Engineering". You can display nested facets in the search results so that
   * documents can be searched not only by department but also by a sub department within a
   * department. The counts for documents that belong to "Frontend"
   */
  facetResults?: FacetResult[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const documentAttributeValueCountPairSchema: Schema<DocumentAttributeValueCountPair> =
  s.object<DocumentAttributeValueCountPair>(
    {
      documentAttributeValue: s.optional(s.lazy(() => documentAttributeValueSchema)),
      count: s.optional(s.int()),
      facetResults: s.optional(s.array(s.lazy(() => facetResultSchema))),
      _keysMap: {
        documentAttributeValue: "DocumentAttributeValue",
        count: "Count",
        facetResults: "FacetResults",
      },
    },
    { additionalProperties: s.json() },
  );
