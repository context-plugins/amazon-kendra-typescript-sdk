import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAwsKendraFrontendServiceQuerySuggestionsBlockListApiSchema,
  type XAmzTargetAwsKendraFrontendServiceQuerySuggestionsBlockListApi,
} from "../models/xamz-target-aws-kendra-frontend-service-query-suggestions-block-list-api.js";
import {
  xAmzTargetDeleteQuerySuggestionsBlockListSchema,
  type XAmzTargetDeleteQuerySuggestionsBlockList,
} from "../models/xamz-target-delete-query-suggestions-block-list.js";
import {
  xAmzTargetDescribeQuerySuggestionsBlockListSchema,
  type XAmzTargetDescribeQuerySuggestionsBlockList,
} from "../models/xamz-target-describe-query-suggestions-block-list.js";
import {
  xAmzTargetListQuerySuggestionsBlockListsSchema,
  type XAmzTargetListQuerySuggestionsBlockLists,
} from "../models/xamz-target-list-query-suggestions-block-lists.js";
import {
  xAmzTargetUpdateQuerySuggestionsBlockListSchema,
  type XAmzTargetUpdateQuerySuggestionsBlockList,
} from "../models/xamz-target-update-query-suggestions-block-list.js";
import type { Servers } from "../servers.js";

export class QuerySuggestionsBlockList {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Query Suggestions Block List
   *
   * @remarks
   * Creates a block list to exlcude certain queries from suggestions. Any query that contains words
   * or phrases specified in the block list is blocked or filtered out from being shown as a
   * suggestion. You need to provide the file location of your block list text file in your S3
   * bucket. In your text file, enter each block word or phrase on a separate line. For information
   * on the current quota limits for block lists, see Quotas for Amazon Kendra.
   * CreateQuerySuggestionsBlockList is currently not supported in the Amazon Web Services GovCloud
   * (US-West) region. For an example of creating a block list for query suggestions using the
   * Python SDK, see Query suggestions block list.
   *
   * @returns Success
   *
   * @throws {@link QuerySuggestionsBlockList.CreateQuerySuggestionsBlockListError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonKendraError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createQuerySuggestionsBlockList(
    request: QuerySuggestionsBlockList.CreateQuerySuggestionsBlockListRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, QuerySuggestionsBlockList.CreateQuerySuggestionsBlockListError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateQuerySuggestionsBlockList"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAwsKendraFrontendServiceQuerySuggestionsBlockListApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: QuerySuggestionsBlockList.CreateQuerySuggestionsBlockListError,
      },
      options,
    );
  }

  /**
   * Delete Query Suggestions Block List
   *
   * @remarks
   * Deletes a block list used for query suggestions for an index. A deleted block list might not
   * take effect right away. Amazon Kendra needs to refresh the entire suggestions list to add back
   * the queries that were previously blocked. DeleteQuerySuggestionsBlockList is currently not
   * supported in the Amazon Web Services GovCloud (US-West) region.
   *
   * @returns Success
   *
   * @throws {@link QuerySuggestionsBlockList.DeleteQuerySuggestionsBlockListError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonKendraError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteQuerySuggestionsBlockList(
    request: QuerySuggestionsBlockList.DeleteQuerySuggestionsBlockListRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, QuerySuggestionsBlockList.DeleteQuerySuggestionsBlockListError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteQuerySuggestionsBlockList"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDeleteQuerySuggestionsBlockListSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: QuerySuggestionsBlockList.DeleteQuerySuggestionsBlockListError,
      },
      options,
    );
  }

  /**
   * Describe Query Suggestions Block List
   *
   * @remarks
   * Gets information about a block list used for query suggestions for an index. This is used to
   * check the current settings that are applied to a block list. DescribeQuerySuggestionsBlockList
   * is currently not supported in the Amazon Web Services GovCloud (US-West) region.
   *
   * @returns Success
   *
   * @throws {@link QuerySuggestionsBlockList.DescribeQuerySuggestionsBlockListError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonKendraError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeQuerySuggestionsBlockList(
    request: QuerySuggestionsBlockList.DescribeQuerySuggestionsBlockListRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, QuerySuggestionsBlockList.DescribeQuerySuggestionsBlockListError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeQuerySuggestionsBlockList"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeQuerySuggestionsBlockListSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: QuerySuggestionsBlockList.DescribeQuerySuggestionsBlockListError,
      },
      options,
    );
  }

  /**
   * List Query Suggestions Block Lists
   *
   * @remarks
   * Lists the block lists used for query suggestions for an index. For information on the current
   * quota limits for block lists, see Quotas for Amazon Kendra. ListQuerySuggestionsBlockLists is
   * currently not supported in the Amazon Web Services GovCloud (US-West) region.
   *
   * @returns Success
   *
   * @throws {@link QuerySuggestionsBlockList.ListQuerySuggestionsBlockListsError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonKendraError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listQuerySuggestionsBlockLists(
    request: QuerySuggestionsBlockList.ListQuerySuggestionsBlockListsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, QuerySuggestionsBlockList.ListQuerySuggestionsBlockListsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListQuerySuggestionsBlockLists"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListQuerySuggestionsBlockListsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: QuerySuggestionsBlockList.ListQuerySuggestionsBlockListsError,
      },
      options,
    );
  }

  /**
   * Update Query Suggestions Block List
   *
   * @remarks
   * Updates a block list used for query suggestions for an index. Updates to a block list might not
   * take effect right away. Amazon Kendra needs to refresh the entire suggestions list to apply any
   * updates to the block list. Other changes not related to the block list apply immediately. If a
   * block list is updating, then you need to wait for the first update to finish before submitting
   * another update. Amazon Kendra supports partial updates, so you only need to provide the fields
   * you want to update. UpdateQuerySuggestionsBlockList is currently not supported in the Amazon
   * Web Services GovCloud (US-West) region.
   *
   * @returns Success
   *
   * @throws {@link QuerySuggestionsBlockList.UpdateQuerySuggestionsBlockListError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonKendraError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateQuerySuggestionsBlockList(
    request: QuerySuggestionsBlockList.UpdateQuerySuggestionsBlockListRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, QuerySuggestionsBlockList.UpdateQuerySuggestionsBlockListError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateQuerySuggestionsBlockList"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetUpdateQuerySuggestionsBlockListSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: QuerySuggestionsBlockList.UpdateQuerySuggestionsBlockListError,
      },
      options,
    );
  }
}

export namespace QuerySuggestionsBlockList {
  export type CreateQuerySuggestionsBlockListRequestParams = {
    xAmzTarget: XAmzTargetAwsKendraFrontendServiceQuerySuggestionsBlockListApi;
  };

  export class CreateQuerySuggestionsBlockListError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error402", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateQuerySuggestionsBlockListError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 402, kind: "error402", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteQuerySuggestionsBlockListRequestParams = {
    xAmzTarget: XAmzTargetDeleteQuerySuggestionsBlockList;
  };

  export class DeleteQuerySuggestionsBlockListError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteQuerySuggestionsBlockListError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeQuerySuggestionsBlockListRequestParams = {
    xAmzTarget: XAmzTargetDescribeQuerySuggestionsBlockList;
  };

  export class DescribeQuerySuggestionsBlockListError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeQuerySuggestionsBlockListError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListQuerySuggestionsBlockListsRequestParams = {
    xAmzTarget: XAmzTargetListQuerySuggestionsBlockLists;
  };

  export class ListQuerySuggestionsBlockListsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListQuerySuggestionsBlockListsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateQuerySuggestionsBlockListRequestParams = {
    xAmzTarget: XAmzTargetUpdateQuerySuggestionsBlockList;
  };

  export class UpdateQuerySuggestionsBlockListError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateQuerySuggestionsBlockListError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
