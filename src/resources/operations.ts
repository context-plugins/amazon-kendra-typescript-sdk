import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAssociateEntitiesToExperienceSchema,
  type XAmzTargetAssociateEntitiesToExperience,
} from "../models/xamz-target-associate-entities-to-experience.js";
import {
  xAmzTargetAssociatePersonasToEntitiesSchema,
  type XAmzTargetAssociatePersonasToEntities,
} from "../models/xamz-target-associate-personas-to-entities.js";
import {
  xAmzTargetAwsKendraFrontendServiceOperationsApiSchema,
  type XAmzTargetAwsKendraFrontendServiceOperationsApi,
} from "../models/xamz-target-aws-kendra-frontend-service-operations-api.js";
import {
  xAmzTargetBatchGetDocumentStatusSchema,
  type XAmzTargetBatchGetDocumentStatus,
} from "../models/xamz-target-batch-get-document-status.js";
import {
  xAmzTargetDescribeQuerySuggestionsConfigSchema,
  type XAmzTargetDescribeQuerySuggestionsConfig,
} from "../models/xamz-target-describe-query-suggestions-config.js";
import {
  xAmzTargetDisassociateEntitiesFromExperienceSchema,
  type XAmzTargetDisassociateEntitiesFromExperience,
} from "../models/xamz-target-disassociate-entities-from-experience.js";
import {
  xAmzTargetDisassociatePersonasFromEntitiesSchema,
  type XAmzTargetDisassociatePersonasFromEntities,
} from "../models/xamz-target-disassociate-personas-from-entities.js";
import {
  xAmzTargetGetSnapshotsSchema,
  type XAmzTargetGetSnapshots,
} from "../models/xamz-target-get-snapshots.js";
import {
  xAmzTargetListEntityPersonasSchema,
  type XAmzTargetListEntityPersonas,
} from "../models/xamz-target-list-entity-personas.js";
import {
  xAmzTargetListExperienceEntitiesSchema,
  type XAmzTargetListExperienceEntities,
} from "../models/xamz-target-list-experience-entities.js";
import {
  xAmzTargetListGroupsOlderThanOrderingIdSchema,
  type XAmzTargetListGroupsOlderThanOrderingId,
} from "../models/xamz-target-list-groups-older-than-ordering-id.js";
import {
  xAmzTargetListIndicesSchema,
  type XAmzTargetListIndices,
} from "../models/xamz-target-list-indices.js";
import {
  xAmzTargetListTagsForResourceSchema,
  type XAmzTargetListTagsForResource,
} from "../models/xamz-target-list-tags-for-resource.js";
import {
  xAmzTargetListThesauriSchema,
  type XAmzTargetListThesauri,
} from "../models/xamz-target-list-thesauri.js";
import { xAmzTargetQuerySchema, type XAmzTargetQuery } from "../models/xamz-target-query.js";
import { xAmzTargetRescoreSchema, type XAmzTargetRescore } from "../models/xamz-target-rescore.js";
import { xAmzTargetRetrieveSchema, type XAmzTargetRetrieve } from "../models/xamz-target-retrieve.js";
import {
  xAmzTargetSubmitFeedbackSchema,
  type XAmzTargetSubmitFeedback,
} from "../models/xamz-target-submit-feedback.js";
import {
  xAmzTargetTagResourceSchema,
  type XAmzTargetTagResource,
} from "../models/xamz-target-tag-resource.js";
import {
  xAmzTargetUntagResourceSchema,
  type XAmzTargetUntagResource,
} from "../models/xamz-target-untag-resource.js";
import {
  xAmzTargetUpdateQuerySuggestionsConfigSchema,
  type XAmzTargetUpdateQuerySuggestionsConfig,
} from "../models/xamz-target-update-query-suggestions-config.js";
import type { Servers } from "../servers.js";

export class Operations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Associate Entities To Experience
   *
   * @remarks
   * Grants users or groups in your IAM Identity Center identity source access to your Amazon Kendra
   * experience. You can create an Amazon Kendra experience such as a search application. For more
   * information on creating a search application experience, see Building a search experience with
   * no code.
   *
   * @returns Success
   *
   * @throws {@link Operations.AssociateEntitiesToExperienceError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonKendraError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  associateEntitiesToExperience(
    request: Operations.AssociateEntitiesToExperienceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.AssociateEntitiesToExperienceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#AssociateEntitiesToExperience"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAssociateEntitiesToExperienceSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.AssociateEntitiesToExperienceError,
      },
      options,
    );
  }

  /**
   * Associate Personas To Entities
   *
   * @remarks
   * Defines the specific permissions of users or groups in your IAM Identity Center identity source
   * with access to your Amazon Kendra experience. You can create an Amazon Kendra experience such
   * as a search application. For more information on creating a search application experience, see
   * Building a search experience with no code.
   *
   * @returns Success
   *
   * @throws {@link Operations.AssociatePersonasToEntitiesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonKendraError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  associatePersonasToEntities(
    request: Operations.AssociatePersonasToEntitiesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.AssociatePersonasToEntitiesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#AssociatePersonasToEntities"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAssociatePersonasToEntitiesSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.AssociatePersonasToEntitiesError,
      },
      options,
    );
  }

  /**
   * Batch Get Document Status
   *
   * @remarks
   * Returns the indexing status for one or more documents submitted with the BatchPutDocument API.
   * When you use the BatchPutDocument API, documents are indexed asynchronously. You can use the
   * BatchGetDocumentStatus API to get the current status of a list of documents so that you can
   * determine if they have been successfully indexed. You can also use the BatchGetDocumentStatus
   * API to check the status of the BatchDeleteDocument API. When a document is deleted from the
   * index, Amazon Kendra returns NOT_FOUND as the status.
   *
   * @returns Success
   *
   * @throws {@link Operations.BatchGetDocumentStatus2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonKendraError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  batchGetDocumentStatus2(
    request: Operations.BatchGetDocumentStatus2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.BatchGetDocumentStatus2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#BatchGetDocumentStatus"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetBatchGetDocumentStatusSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.BatchGetDocumentStatus2Error,
      },
      options,
    );
  }

  /**
   * Clear Query Suggestions
   *
   * @remarks
   * Clears existing query suggestions from an index. This deletes existing suggestions only, not
   * the queries in the query log. After you clear suggestions, Amazon Kendra learns new suggestions
   * based on new queries added to the query log from the time you cleared suggestions. If you do
   * not see any new suggestions, then please allow Amazon Kendra to collect enough queries to learn
   * new suggestions. ClearQuerySuggestions is currently not supported in the Amazon Web Services
   * GovCloud (US-West) region.
   *
   * @returns Success
   *
   * @throws {@link Operations.ClearQuerySuggestionsError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonKendraError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  clearQuerySuggestions(
    request: Operations.ClearQuerySuggestionsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ClearQuerySuggestionsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ClearQuerySuggestions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAwsKendraFrontendServiceOperationsApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ClearQuerySuggestionsError,
      },
      options,
    );
  }

  /**
   * Describe Query Suggestions Config
   *
   * @remarks
   * Gets information on the settings of query suggestions for an index. This is used to check the
   * current settings applied to query suggestions. DescribeQuerySuggestionsConfig is currently not
   * supported in the Amazon Web Services GovCloud (US-West) region.
   *
   * @returns Success
   *
   * @throws {@link Operations.DescribeQuerySuggestionsConfigError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonKendraError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeQuerySuggestionsConfig(
    request: Operations.DescribeQuerySuggestionsConfigRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DescribeQuerySuggestionsConfigError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeQuerySuggestionsConfig"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeQuerySuggestionsConfigSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DescribeQuerySuggestionsConfigError,
      },
      options,
    );
  }

  /**
   * Disassociate Entities From Experience
   *
   * @remarks
   * Prevents users or groups in your IAM Identity Center identity source from accessing your Amazon
   * Kendra experience. You can create an Amazon Kendra experience such as a search application. For
   * more information on creating a search application experience, see Building a search experience
   * with no code.
   *
   * @returns Success
   *
   * @throws {@link Operations.DisassociateEntitiesFromExperienceError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonKendraError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  disassociateEntitiesFromExperience(
    request: Operations.DisassociateEntitiesFromExperienceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DisassociateEntitiesFromExperienceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DisassociateEntitiesFromExperience"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDisassociateEntitiesFromExperienceSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DisassociateEntitiesFromExperienceError,
      },
      options,
    );
  }

  /**
   * Disassociate Personas From Entities
   *
   * @remarks
   * Removes the specific permissions of users or groups in your IAM Identity Center identity source
   * with access to your Amazon Kendra experience. You can create an Amazon Kendra experience such
   * as a search application. For more information on creating a search application experience, see
   * Building a search experience with no code.
   *
   * @returns Success
   *
   * @throws {@link Operations.DisassociatePersonasFromEntitiesError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonKendraError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  disassociatePersonasFromEntities(
    request: Operations.DisassociatePersonasFromEntitiesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DisassociatePersonasFromEntitiesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DisassociatePersonasFromEntities"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDisassociatePersonasFromEntitiesSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DisassociatePersonasFromEntitiesError,
      },
      options,
    );
  }

  /**
   * Get Snapshots
   *
   * @remarks
   * Retrieves search metrics data. The data provides a snapshot of how your users interact with
   * your search application and how effective the application is.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetSnapshotsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonKendraError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getSnapshots(
    request: Operations.GetSnapshotsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetSnapshotsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetSnapshots"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetSnapshotsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetSnapshotsError,
      },
      options,
    );
  }

  /**
   * List Entity Personas
   *
   * @remarks
   * Lists specific permissions of users and groups with access to your Amazon Kendra experience.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListEntityPersonasError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonKendraError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listEntityPersonas(
    request: Operations.ListEntityPersonasRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListEntityPersonasError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListEntityPersonas"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListEntityPersonasSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListEntityPersonasError,
      },
      options,
    );
  }

  /**
   * List Experience Entities
   *
   * @remarks
   * Lists users or groups in your IAM Identity Center identity source that are granted access to
   * your Amazon Kendra experience. You can create an Amazon Kendra experience such as a search
   * application. For more information on creating a search application experience, see Building a
   * search experience with no code.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListExperienceEntitiesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonKendraError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listExperienceEntities(
    request: Operations.ListExperienceEntitiesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListExperienceEntitiesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListExperienceEntities"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListExperienceEntitiesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListExperienceEntitiesError,
      },
      options,
    );
  }

  /**
   * List Groups Older Than Ordering Id
   *
   * @remarks
   * Provides a list of groups that are mapped to users before a given ordering or timestamp
   * identifier. ListGroupsOlderThanOrderingId is currently not supported in the Amazon Web Services
   * GovCloud (US-West) region.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListGroupsOlderThanOrderingIdError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonKendraError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listGroupsOlderThanOrderingId(
    request: Operations.ListGroupsOlderThanOrderingIdRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListGroupsOlderThanOrderingIdError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListGroupsOlderThanOrderingId"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListGroupsOlderThanOrderingIdSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListGroupsOlderThanOrderingIdError,
      },
      options,
    );
  }

  /**
   * List Indices
   *
   * @remarks
   * Lists the Amazon Kendra indexes that you created.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListIndicesError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonKendraError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listIndices(
    request: Operations.ListIndicesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListIndicesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListIndices"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListIndicesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListIndicesError,
      },
      options,
    );
  }

  /**
   * List Tags For Resource
   *
   * @remarks
   * Gets a list of tags associated with a resource. Indexes, FAQs, data sources, and other
   * resources can have tags associated with them.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListTagsForResourceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonKendraError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listTagsForResource(
    request: Operations.ListTagsForResourceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListTagsForResourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListTagsForResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListTagsForResourceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListTagsForResourceError,
      },
      options,
    );
  }

  /**
   * List Thesauri
   *
   * @remarks
   * Lists the thesauri for an index.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListThesauriError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonKendraError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listThesauri(
    request: Operations.ListThesauriRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListThesauriError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListThesauri"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListThesauriSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListThesauriError,
      },
      options,
    );
  }

  /**
   * Query
   *
   * @remarks
   * Searches an index given an input query. If you are working with large language models (LLMs) or
   * implementing retrieval augmented generation (RAG) systems, you can use Amazon Kendra's Retrieve
   * API, which can return longer semantically relevant passages. We recommend using the Retrieve
   * API instead of filing a service limit increase to increase the Query API document excerpt
   * length. You can configure boosting or relevance tuning at the query level to override boosting
   * at the index level, filter based on document fields/attributes and faceted search, and filter
   * based on the user or their group access to documents. You can also include certain fields in
   * the response that might provide useful additional information. A query response contains three
   * types of results. Relevant suggested answers. The answers can be either a text excerpt or table
   * excerpt. The answer can be highlighted in the excerpt. Matching FAQs or questions-answer from
   * your FAQ file. Relevant documents. This result type includes an excerpt of the document with
   * the document title. The searched terms can be highlighted in the excerpt. You can specify that
   * the query return only one type of result using the QueryResultTypeFilt
   *
   * @returns Success
   *
   * @throws {@link Operations.QueryError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonKendraError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  query(
    request: Operations.QueryRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.QueryError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#Query"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetQuerySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.QueryError,
      },
      options,
    );
  }

  /**
   * Rescore
   *
   * @remarks
   * Rescores or re-ranks search results from a search service such as OpenSearch (self managed).
   * You use the semantic search capabilities of Amazon Kendra Intelligent Ranking to improve the
   * search service's results.
   *
   * @returns Success
   *
   * @throws {@link Operations.RescoreError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonKendraError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  rescore(
    request: Operations.RescoreRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.RescoreError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#Rescore"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetRescoreSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.RescoreError,
      },
      options,
    );
  }

  /**
   * Retrieve
   *
   * @remarks
   * Retrieves relevant passages or text excerpts given an input query. This API is similar to the
   * Query API. However, by default, the Query API only returns excerpt passages of up to 100 token
   * words. With the Retrieve API, you can retrieve longer passages of up to 200 token words and up
   * to 100 semantically relevant passages. This doesn't include question-answer or FAQ type
   * responses from your index. The passages are text excerpts that can be semantically extracted
   * from multiple documents and multiple parts of the same document. If in extreme cases your
   * documents produce zero passages using the Retrieve API, you can alternatively use the Query API
   * and its types of responses. You can also do the following: Override boosting at the index level
   * Filter based on document fields or attributes Filter based on the user or their group access to
   * documents View the confidence score bucket for a retrieved passage result. The confidence
   * bucket provides a relative ranking that indicates how confident Amazon Kendra is that the
   * response is relevant to the query. Confidence score buckets are currently available only for
   * English. You can also include certain fields in the response that might provide usef
   *
   * @returns Success
   *
   * @throws {@link Operations.RetrieveError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonKendraError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  retrieve(
    request: Operations.RetrieveRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.RetrieveError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#Retrieve"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetRetrieveSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.RetrieveError,
      },
      options,
    );
  }

  /**
   * Submit Feedback
   *
   * @remarks
   * Enables you to provide feedback to Amazon Kendra to improve the performance of your index.
   * SubmitFeedback is currently not supported in the Amazon Web Services GovCloud (US-West) region.
   *
   * @returns Success
   *
   * @throws {@link Operations.SubmitFeedbackError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonKendraError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  submitFeedback(
    request: Operations.SubmitFeedbackRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.SubmitFeedbackError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#SubmitFeedback"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetSubmitFeedbackSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.SubmitFeedbackError,
      },
      options,
    );
  }

  /**
   * Tag Resource
   *
   * @remarks
   * Adds the specified tag to the specified index, FAQ, data source, or other resource. If the tag
   * already exists, the existing value is replaced with the new value.
   *
   * @returns Success
   *
   * @throws {@link Operations.TagResourceError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonKendraError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  tagResource(
    request: Operations.TagResourceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.TagResourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#TagResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetTagResourceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.TagResourceError,
      },
      options,
    );
  }

  /**
   * Untag Resource
   *
   * @remarks
   * Removes a tag from an index, FAQ, data source, or other resource.
   *
   * @returns Success
   *
   * @throws {@link Operations.UntagResourceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonKendraError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  untagResource(
    request: Operations.UntagResourceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.UntagResourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UntagResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUntagResourceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.UntagResourceError,
      },
      options,
    );
  }

  /**
   * Update Query Suggestions Config
   *
   * @remarks
   * Updates the settings of query suggestions for an index. Amazon Kendra supports partial updates,
   * so you only need to provide the fields you want to update. If an update is currently
   * processing, you need to wait for the update to finish before making another update. Updates to
   * query suggestions settings might not take effect right away. The time for your updated settings
   * to take effect depends on the updates made and the number of search queries in your index. You
   * can still enable/disable query suggestions at any time. UpdateQuerySuggestionsConfig is
   * currently not supported in the Amazon Web Services GovCloud (US-West) region.
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdateQuerySuggestionsConfigError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonKendraError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateQuerySuggestionsConfig(
    request: Operations.UpdateQuerySuggestionsConfigRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.UpdateQuerySuggestionsConfigError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateQuerySuggestionsConfig"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetUpdateQuerySuggestionsConfigSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.UpdateQuerySuggestionsConfigError,
      },
      options,
    );
  }
}

export namespace Operations {
  export type AssociateEntitiesToExperienceRequestParams = {
    xAmzTarget: XAmzTargetAssociateEntitiesToExperience;
  };

  export class AssociateEntitiesToExperienceError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AssociateEntitiesToExperienceError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type AssociatePersonasToEntitiesRequestParams = {
    xAmzTarget: XAmzTargetAssociatePersonasToEntities;
  };

  export class AssociatePersonasToEntitiesError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AssociatePersonasToEntitiesError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type BatchGetDocumentStatus2Request = {
    xAmzTarget: XAmzTargetBatchGetDocumentStatus;
  };

  export class BatchGetDocumentStatus2Error extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<BatchGetDocumentStatus2Error> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ClearQuerySuggestionsRequestParams = {
    xAmzTarget: XAmzTargetAwsKendraFrontendServiceOperationsApi;
  };

  export class ClearQuerySuggestionsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ClearQuerySuggestionsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeQuerySuggestionsConfigRequestParams = {
    xAmzTarget: XAmzTargetDescribeQuerySuggestionsConfig;
  };

  export class DescribeQuerySuggestionsConfigError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeQuerySuggestionsConfigError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DisassociateEntitiesFromExperienceRequestParams = {
    xAmzTarget: XAmzTargetDisassociateEntitiesFromExperience;
  };

  export class DisassociateEntitiesFromExperienceError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DisassociateEntitiesFromExperienceError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DisassociatePersonasFromEntitiesRequestParams = {
    xAmzTarget: XAmzTargetDisassociatePersonasFromEntities;
  };

  export class DisassociatePersonasFromEntitiesError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DisassociatePersonasFromEntitiesError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetSnapshotsRequestParams = {
    xAmzTarget: XAmzTargetGetSnapshots;
  };

  export class GetSnapshotsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetSnapshotsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type ListEntityPersonasRequestParams = {
    xAmzTarget: XAmzTargetListEntityPersonas;
  };

  export class ListEntityPersonasError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListEntityPersonasError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListExperienceEntitiesRequestParams = {
    xAmzTarget: XAmzTargetListExperienceEntities;
  };

  export class ListExperienceEntitiesError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListExperienceEntitiesError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListGroupsOlderThanOrderingIdRequestParams = {
    xAmzTarget: XAmzTargetListGroupsOlderThanOrderingId;
  };

  export class ListGroupsOlderThanOrderingIdError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListGroupsOlderThanOrderingIdError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListIndicesRequestParams = {
    xAmzTarget: XAmzTargetListIndices;
  };

  export class ListIndicesError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListIndicesError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListTagsForResourceRequestParams = {
    xAmzTarget: XAmzTargetListTagsForResource;
  };

  export class ListTagsForResourceError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListTagsForResourceError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListThesauriRequestParams = {
    xAmzTarget: XAmzTargetListThesauri;
  };

  export class ListThesauriError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListThesauriError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type QueryRequestParams = {
    xAmzTarget: XAmzTargetQuery;
  };

  export class QueryError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error402", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<QueryError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 402, kind: "error402", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type RescoreRequestParams = {
    xAmzTarget: XAmzTargetRescore;
  };

  export class RescoreError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<RescoreError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type RetrieveRequestParams = {
    xAmzTarget: XAmzTargetRetrieve;
  };

  export class RetrieveError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error402", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<RetrieveError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 402, kind: "error402", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type SubmitFeedbackRequestParams = {
    xAmzTarget: XAmzTargetSubmitFeedback;
  };

  export class SubmitFeedbackError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<SubmitFeedbackError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type TagResourceRequestParams = {
    xAmzTarget: XAmzTargetTagResource;
  };

  export class TagResourceError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<TagResourceError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UntagResourceRequestParams = {
    xAmzTarget: XAmzTargetUntagResource;
  };

  export class UntagResourceError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UntagResourceError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateQuerySuggestionsConfigRequestParams = {
    xAmzTarget: XAmzTargetUpdateQuerySuggestionsConfig;
  };

  export class UpdateQuerySuggestionsConfigError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateQuerySuggestionsConfigError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
