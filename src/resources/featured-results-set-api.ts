import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAwsKendraFrontendServiceFeaturedResultsSetApiSchema,
  type XAmzTargetAwsKendraFrontendServiceFeaturedResultsSetApi,
} from "../models/xamz-target-aws-kendra-frontend-service-featured-results-set-api.js";
import {
  xAmzTargetCreateFeaturedResultsSetSchema,
  type XAmzTargetCreateFeaturedResultsSet,
} from "../models/xamz-target-create-featured-results-set.js";
import {
  xAmzTargetDescribeFeaturedResultsSetSchema,
  type XAmzTargetDescribeFeaturedResultsSet,
} from "../models/xamz-target-describe-featured-results-set.js";
import {
  xAmzTargetListFeaturedResultsSetsSchema,
  type XAmzTargetListFeaturedResultsSets,
} from "../models/xamz-target-list-featured-results-sets.js";
import {
  xAmzTargetUpdateFeaturedResultsSetSchema,
  type XAmzTargetUpdateFeaturedResultsSet,
} from "../models/xamz-target-update-featured-results-set.js";
import type { Servers } from "../servers.js";

export class FeaturedResultsSetApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Batch Delete Featured Results Set
   *
   * @remarks
   * Removes one or more sets of featured results. Features results are placed above all other
   * results for certain queries. If there's an exact match of a query, then one or more specific
   * documents are featured in the search results.
   *
   * @returns Success
   *
   * @throws {@link FeaturedResultsSetApi.BatchDeleteFeaturedResultsSetApiError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonKendraError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  batchDeleteFeaturedResultsSet(
    request: FeaturedResultsSetApi.BatchDeleteFeaturedResultsSetRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, FeaturedResultsSetApi.BatchDeleteFeaturedResultsSetApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#BatchDeleteFeaturedResultsSet"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAwsKendraFrontendServiceFeaturedResultsSetApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: FeaturedResultsSetApi.BatchDeleteFeaturedResultsSetApiError,
      },
      options,
    );
  }

  /**
   * Create Featured Results Set
   *
   * @remarks
   * Creates a set of featured results to display at the top of the search results page. Featured
   * results are placed above all other results for certain queries. You map specific queries to
   * specific documents for featuring in the results. If a query contains an exact match, then one
   * or more specific documents are featured in the search results. You can create up to 50 sets of
   * featured results per index. You can request to increase this limit by contacting Support.
   *
   * @returns Success
   *
   * @throws {@link FeaturedResultsSetApi.CreateFeaturedResultsSetError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonKendraError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createFeaturedResultsSet(
    request: FeaturedResultsSetApi.CreateFeaturedResultsSetRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, FeaturedResultsSetApi.CreateFeaturedResultsSetError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateFeaturedResultsSet"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetCreateFeaturedResultsSetSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: FeaturedResultsSetApi.CreateFeaturedResultsSetError,
      },
      options,
    );
  }

  /**
   * Describe Featured Results Set
   *
   * @remarks
   * Gets information about a set of featured results. Features results are placed above all other
   * results for certain queries. If there's an exact match of a query, then one or more specific
   * documents are featured in the search results.
   *
   * @returns Success
   *
   * @throws {@link FeaturedResultsSetApi.DescribeFeaturedResultsSetError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonKendraError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeFeaturedResultsSet(
    request: FeaturedResultsSetApi.DescribeFeaturedResultsSetRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, FeaturedResultsSetApi.DescribeFeaturedResultsSetError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeFeaturedResultsSet"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeFeaturedResultsSetSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: FeaturedResultsSetApi.DescribeFeaturedResultsSetError,
      },
      options,
    );
  }

  /**
   * List Featured Results Sets
   *
   * @remarks
   * Lists all your sets of featured results for a given index. Features results are placed above
   * all other results for certain queries. If there's an exact match of a query, then one or more
   * specific documents are featured in the search results.
   *
   * @returns Success
   *
   * @throws {@link FeaturedResultsSetApi.ListFeaturedResultsSetsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonKendraError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listFeaturedResultsSets(
    request: FeaturedResultsSetApi.ListFeaturedResultsSetsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, FeaturedResultsSetApi.ListFeaturedResultsSetsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListFeaturedResultsSets"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListFeaturedResultsSetsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: FeaturedResultsSetApi.ListFeaturedResultsSetsError,
      },
      options,
    );
  }

  /**
   * Update Featured Results Set
   *
   * @remarks
   * Updates a set of featured results. Features results are placed above all other results for
   * certain queries. You map specific queries to specific documents for featuring in the results.
   * If a query contains an exact match of a query, then one or more specific documents are featured
   * in the search results.
   *
   * @returns Success
   *
   * @throws {@link FeaturedResultsSetApi.UpdateFeaturedResultsSetError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonKendraError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateFeaturedResultsSet(
    request: FeaturedResultsSetApi.UpdateFeaturedResultsSetRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, FeaturedResultsSetApi.UpdateFeaturedResultsSetError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateFeaturedResultsSet"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetUpdateFeaturedResultsSetSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: FeaturedResultsSetApi.UpdateFeaturedResultsSetError,
      },
      options,
    );
  }
}

export namespace FeaturedResultsSetApi {
  export type BatchDeleteFeaturedResultsSetRequestParams = {
    xAmzTarget: XAmzTargetAwsKendraFrontendServiceFeaturedResultsSetApi;
  };

  export class BatchDeleteFeaturedResultsSetApiError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<BatchDeleteFeaturedResultsSetApiError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type CreateFeaturedResultsSetRequestParams = {
    xAmzTarget: XAmzTargetCreateFeaturedResultsSet;
  };

  export class CreateFeaturedResultsSetError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateFeaturedResultsSetError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeFeaturedResultsSetRequestParams = {
    xAmzTarget: XAmzTargetDescribeFeaturedResultsSet;
  };

  export class DescribeFeaturedResultsSetError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeFeaturedResultsSetError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListFeaturedResultsSetsRequestParams = {
    xAmzTarget: XAmzTargetListFeaturedResultsSets;
  };

  export class ListFeaturedResultsSetsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListFeaturedResultsSetsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateFeaturedResultsSetRequestParams = {
    xAmzTarget: XAmzTargetUpdateFeaturedResultsSet;
  };

  export class UpdateFeaturedResultsSetError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateFeaturedResultsSetError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
