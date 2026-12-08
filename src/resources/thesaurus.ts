import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAwsKendraFrontendServiceThesaurusApiSchema,
  type XAmzTargetAwsKendraFrontendServiceThesaurusApi,
} from "../models/xamz-target-aws-kendra-frontend-service-thesaurus-api.js";
import {
  xAmzTargetDeleteThesaurusSchema,
  type XAmzTargetDeleteThesaurus,
} from "../models/xamz-target-delete-thesaurus.js";
import {
  xAmzTargetDescribeThesaurusSchema,
  type XAmzTargetDescribeThesaurus,
} from "../models/xamz-target-describe-thesaurus.js";
import {
  xAmzTargetListThesauriSchema,
  type XAmzTargetListThesauri,
} from "../models/xamz-target-list-thesauri.js";
import {
  xAmzTargetUpdateThesaurusSchema,
  type XAmzTargetUpdateThesaurus,
} from "../models/xamz-target-update-thesaurus.js";
import type { Servers } from "../servers.js";

export class Thesaurus {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Thesaurus
   *
   * @remarks
   * Creates a thesaurus for an index. The thesaurus contains a list of synonyms in Solr format. For
   * an example of adding a thesaurus file to an index, see Adding custom synonyms to an index.
   *
   * @returns Success
   *
   * @throws {@link Thesaurus.CreateThesaurusError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonKendraError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createThesaurus(
    request: Thesaurus.CreateThesaurusRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Thesaurus.CreateThesaurusError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateThesaurus"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAwsKendraFrontendServiceThesaurusApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Thesaurus.CreateThesaurusError,
      },
      options,
    );
  }

  /**
   * Delete Thesaurus
   *
   * @remarks
   * Deletes an Amazon Kendra thesaurus.
   *
   * @returns Success
   *
   * @throws {@link Thesaurus.DeleteThesaurusError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonKendraError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteThesaurus(
    request: Thesaurus.DeleteThesaurusRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Thesaurus.DeleteThesaurusError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteThesaurus"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteThesaurusSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Thesaurus.DeleteThesaurusError,
      },
      options,
    );
  }

  /**
   * Describe Thesaurus
   *
   * @remarks
   * Gets information about an Amazon Kendra thesaurus.
   *
   * @returns Success
   *
   * @throws {@link Thesaurus.DescribeThesaurusError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonKendraError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeThesaurus(
    request: Thesaurus.DescribeThesaurusRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Thesaurus.DescribeThesaurusError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeThesaurus"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeThesaurusSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Thesaurus.DescribeThesaurusError,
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
   * @throws {@link Thesaurus.ListThesauri2Error} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonKendraError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listThesauri2(
    request: Thesaurus.ListThesauri2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Thesaurus.ListThesauri2Error> {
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
        errorFactory: Thesaurus.ListThesauri2Error,
      },
      options,
    );
  }

  /**
   * Update Thesaurus
   *
   * @remarks
   * Updates a thesaurus for an index.
   *
   * @returns Success
   *
   * @throws {@link Thesaurus.UpdateThesaurusError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonKendraError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateThesaurus(
    request: Thesaurus.UpdateThesaurusRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Thesaurus.UpdateThesaurusError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateThesaurus"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateThesaurusSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Thesaurus.UpdateThesaurusError,
      },
      options,
    );
  }
}

export namespace Thesaurus {
  export type CreateThesaurusRequestParams = {
    xAmzTarget: XAmzTargetAwsKendraFrontendServiceThesaurusApi;
  };

  export class CreateThesaurusError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error402", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateThesaurusError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 402, kind: "error402", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteThesaurusRequestParams = {
    xAmzTarget: XAmzTargetDeleteThesaurus;
  };

  export class DeleteThesaurusError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteThesaurusError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeThesaurusRequestParams = {
    xAmzTarget: XAmzTargetDescribeThesaurus;
  };

  export class DescribeThesaurusError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeThesaurusError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListThesauri2Request = {
    xAmzTarget: XAmzTargetListThesauri;
  };

  export class ListThesauri2Error extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListThesauri2Error> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateThesaurusRequestParams = {
    xAmzTarget: XAmzTargetUpdateThesaurus;
  };

  export class UpdateThesaurusError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateThesaurusError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
