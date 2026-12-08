import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Facet = {
  /** The unique key for the document attribute. */
  documentAttributeKey?: string;
  /**
   * An array of document attributes that are nested facets within a facet. For example, the
   * document attribute or facet "Department" includes a value called "Engineering". In addition,
   * the document attribute or facet "SubDepartment" includes the values "Frontend" and "Backend"
   * for documents assigned to "Engineering". You can display nested facets in the search results so
   * that documents can be searched not only by department but also by a sub department within a
   * department. This helps your users further narrow their search. You can only have one nested
   * facet within a facet. If you want to increase
   */
  facets?: Facet[];
  /**
   * Maximum number of facet values per facet. The default is 10. You can use this to limit the
   * number of facet values to less than 10. If you want to increase the default, contact Support.
   */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const facetSchema: Schema<Facet> = s.object<Facet>(
  {
    documentAttributeKey: s.optional(s.string()),
    facets: s.optional(s.array(s.lazy(() => facetSchema))),
    maxResults: s.optional(s.int()),
    _keysMap: {
      documentAttributeKey: "DocumentAttributeKey",
      facets: "Facets",
      maxResults: "MaxResults",
    },
  },
  { additionalProperties: s.json() },
);
