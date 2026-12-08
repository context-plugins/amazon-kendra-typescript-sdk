import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { documentAttributeSchema, type DocumentAttribute } from "./document-attribute.js";

export type DocumentInfo = {
  /** The identifier of the document. */
  documentId: string;
  /**
   * Attributes that identify a specific version of a document to check. The only valid attributes
   * are: version datasourceId jobExecutionId The attributes follow these rules: dataSourceId and
   * jobExecutionId must be used together. version is ignored if dataSourceId and jobExecutionId are
   * not provided. If dataSourceId and jobExecutionId are provided, but version is not, the version
   * defaults to "0".
   */
  attributes?: DocumentAttribute[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const documentInfoSchema: Schema<DocumentInfo> = s.object<DocumentInfo>(
  {
    documentId: s.string(),
    attributes: s.optional(s.array(s.lazy(() => documentAttributeSchema))),
    _keysMap: {
      documentId: "DocumentId",
      attributes: "Attributes",
    },
  },
  { additionalProperties: s.json() },
);
