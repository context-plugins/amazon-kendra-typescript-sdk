import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAwsKendraFrontendServiceFaqsApiSchema,
  type XAmzTargetAwsKendraFrontendServiceFaqsApi,
} from "../models/xamz-target-aws-kendra-frontend-service-faqs-api.js";
import { xAmzTargetDeleteFaqSchema, type XAmzTargetDeleteFaq } from "../models/xamz-target-delete-faq.js";
import {
  xAmzTargetDescribeFaqSchema,
  type XAmzTargetDescribeFaq,
} from "../models/xamz-target-describe-faq.js";
import { xAmzTargetListFaqsSchema, type XAmzTargetListFaqs } from "../models/xamz-target-list-faqs.js";
import type { Servers } from "../servers.js";

export class Faqs {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Faq
   *
   * @remarks
   * Creates a set of frequently ask questions (FAQs) using a specified FAQ file stored in an Amazon
   * S3 bucket. Adding FAQs to an index is an asynchronous operation. For an example of adding an
   * FAQ to an index using Python and Java SDKs, see Using your FAQ file.
   *
   * @returns Success
   *
   * @throws {@link Faqs.CreateFaqError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonKendraError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createFaq(
    request: Faqs.CreateFaqRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Faqs.CreateFaqError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateFaq"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAwsKendraFrontendServiceFaqsApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Faqs.CreateFaqError,
      },
      options,
    );
  }

  /**
   * Delete Faq
   *
   * @remarks
   * Removes a FAQ from an index.
   *
   * @returns Success
   *
   * @throws {@link Faqs.DeleteFaqError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonKendraError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteFaq(
    request: Faqs.DeleteFaqRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Faqs.DeleteFaqError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteFaq"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteFaqSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Faqs.DeleteFaqError,
      },
      options,
    );
  }

  /**
   * Describe Faq
   *
   * @remarks
   * Gets information about a FAQ.
   *
   * @returns Success
   *
   * @throws {@link Faqs.DescribeFaqError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonKendraError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeFaq(
    request: Faqs.DescribeFaqRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Faqs.DescribeFaqError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeFaq"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeFaqSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Faqs.DescribeFaqError,
      },
      options,
    );
  }

  /**
   * List Faqs
   *
   * @remarks
   * Gets a list of FAQs associated with an index.
   *
   * @returns Success
   *
   * @throws {@link Faqs.ListFaqsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonKendraError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listFaqs(
    request: Faqs.ListFaqsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Faqs.ListFaqsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListFaqs"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListFaqsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Faqs.ListFaqsError,
      },
      options,
    );
  }
}

export namespace Faqs {
  export type CreateFaqRequestParams = {
    xAmzTarget: XAmzTargetAwsKendraFrontendServiceFaqsApi;
  };

  export class CreateFaqError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error402", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateFaqError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 402, kind: "error402", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteFaqRequestParams = {
    xAmzTarget: XAmzTargetDeleteFaq;
  };

  export class DeleteFaqError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteFaqError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeFaqRequestParams = {
    xAmzTarget: XAmzTargetDescribeFaq;
  };

  export class DescribeFaqError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeFaqError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListFaqsRequestParams = {
    xAmzTarget: XAmzTargetListFaqs;
  };

  export class ListFaqsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListFaqsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
