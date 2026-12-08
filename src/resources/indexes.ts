import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAwsKendraFrontendServiceIndexesApiSchema,
  type XAmzTargetAwsKendraFrontendServiceIndexesApi,
} from "../models/xamz-target-aws-kendra-frontend-service-indexes-api.js";
import {
  xAmzTargetDeleteIndexSchema,
  type XAmzTargetDeleteIndex,
} from "../models/xamz-target-delete-index.js";
import {
  xAmzTargetDescribeIndexSchema,
  type XAmzTargetDescribeIndex,
} from "../models/xamz-target-describe-index.js";
import {
  xAmzTargetUpdateIndexSchema,
  type XAmzTargetUpdateIndex,
} from "../models/xamz-target-update-index.js";
import type { Servers } from "../servers.js";

export class Indexes {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Index
   *
   * @remarks
   * Creates an Amazon Kendra index. Index creation is an asynchronous API. To determine if index
   * creation has completed, check the Status field returned from a call to DescribeIndex. The
   * Status field is set to ACTIVE when the index is ready to use. Once the index is active, you can
   * index your documents using the BatchPutDocument API or using one of the supported data sources.
   * For an example of creating an index and data source using the Python SDK, see Getting started
   * with Python SDK. For an example of creating an index and data source using the Java SDK, see
   * Getting started with Java SDK.
   *
   * @returns Success
   *
   * @throws {@link Indexes.CreateIndexError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonKendraError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createIndex(
    request: Indexes.CreateIndexRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Indexes.CreateIndexError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateIndex"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAwsKendraFrontendServiceIndexesApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Indexes.CreateIndexError,
      },
      options,
    );
  }

  /**
   * Delete Index
   *
   * @remarks
   * Deletes an Amazon Kendra index. An exception is not thrown if the index is already being
   * deleted. While the index is being deleted, the Status field returned by a call to the
   * DescribeIndex API is set to DELETING.
   *
   * @returns Success
   *
   * @throws {@link Indexes.DeleteIndexError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonKendraError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteIndex(
    request: Indexes.DeleteIndexRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Indexes.DeleteIndexError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteIndex"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteIndexSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Indexes.DeleteIndexError,
      },
      options,
    );
  }

  /**
   * Describe Index
   *
   * @remarks
   * Gets information about an Amazon Kendra index.
   *
   * @returns Success
   *
   * @throws {@link Indexes.DescribeIndexError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonKendraError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeIndex(
    request: Indexes.DescribeIndexRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Indexes.DescribeIndexError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeIndex"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeIndexSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Indexes.DescribeIndexError,
      },
      options,
    );
  }

  /**
   * Update Index
   *
   * @remarks
   * Updates an Amazon Kendra index.
   *
   * @returns Success
   *
   * @throws {@link Indexes.UpdateIndexError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonKendraError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateIndex(
    request: Indexes.UpdateIndexRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Indexes.UpdateIndexError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateIndex"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateIndexSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Indexes.UpdateIndexError,
      },
      options,
    );
  }
}

export namespace Indexes {
  export type CreateIndexRequestParams = {
    xAmzTarget: XAmzTargetAwsKendraFrontendServiceIndexesApi;
  };

  export class CreateIndexError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error402", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateIndexError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 402, kind: "error402", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type DeleteIndexRequestParams = {
    xAmzTarget: XAmzTargetDeleteIndex;
  };

  export class DeleteIndexError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteIndexError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeIndexRequestParams = {
    xAmzTarget: XAmzTargetDescribeIndex;
  };

  export class DescribeIndexError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeIndexError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateIndexRequestParams = {
    xAmzTarget: XAmzTargetUpdateIndex;
  };

  export class UpdateIndexError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error402", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateIndexError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 402, kind: "error402", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
