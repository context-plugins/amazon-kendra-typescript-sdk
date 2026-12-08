import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { relevanceSchema, type Relevance } from "./relevance.js";
import { searchSchema, type Search } from "./search.js";
import {
  typeAwsKendraFrontendServiceIndexesApiSchema,
  type TypeAwsKendraFrontendServiceIndexesApi,
} from "./type-aws-kendra-frontend-service-indexes-api.js";

export type DocumentMetadataConfiguration = {
  /** The name of the index field. */
  name: string;
  /** The data type of the index field. */
  type: TypeAwsKendraFrontendServiceIndexesApi;
  relevance?: Relevance;
  search?: Search;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const documentMetadataConfigurationSchema: Schema<DocumentMetadataConfiguration> =
  s.object<DocumentMetadataConfiguration>(
    {
      name: s.string(),
      type: typeAwsKendraFrontendServiceIndexesApiSchema,
      relevance: s.optional(s.lazy(() => relevanceSchema)),
      search: s.optional(s.lazy(() => searchSchema)),
      _keysMap: {
        name: "Name",
        type: "Type",
        relevance: "Relevance",
        search: "Search",
      },
    },
    { additionalProperties: s.json() },
  );
