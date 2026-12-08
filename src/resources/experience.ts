import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAwsKendraFrontendServiceExperienceApiSchema,
  type XAmzTargetAwsKendraFrontendServiceExperienceApi,
} from "../models/xamz-target-aws-kendra-frontend-service-experience-api.js";
import {
  xAmzTargetDeleteExperienceSchema,
  type XAmzTargetDeleteExperience,
} from "../models/xamz-target-delete-experience.js";
import {
  xAmzTargetDescribeExperienceSchema,
  type XAmzTargetDescribeExperience,
} from "../models/xamz-target-describe-experience.js";
import {
  xAmzTargetListExperiencesSchema,
  type XAmzTargetListExperiences,
} from "../models/xamz-target-list-experiences.js";
import {
  xAmzTargetUpdateExperienceSchema,
  type XAmzTargetUpdateExperience,
} from "../models/xamz-target-update-experience.js";
import type { Servers } from "../servers.js";

export class Experience {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Experience
   *
   * @remarks
   * Creates an Amazon Kendra experience such as a search application. For more information on
   * creating a search application experience, including using the Python and Java SDKs, see
   * Building a search experience with no code.
   *
   * @returns Success
   *
   * @throws {@link Experience.CreateExperienceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonKendraError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createExperience(
    request: Experience.CreateExperienceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Experience.CreateExperienceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateExperience"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAwsKendraFrontendServiceExperienceApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Experience.CreateExperienceError,
      },
      options,
    );
  }

  /**
   * Delete Experience
   *
   * @remarks
   * Deletes your Amazon Kendra experience such as a search application. For more information on
   * creating a search application experience, see Building a search experience with no code.
   *
   * @returns Success
   *
   * @throws {@link Experience.DeleteExperienceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonKendraError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteExperience(
    request: Experience.DeleteExperienceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Experience.DeleteExperienceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteExperience"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteExperienceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Experience.DeleteExperienceError,
      },
      options,
    );
  }

  /**
   * Describe Experience
   *
   * @remarks
   * Gets information about your Amazon Kendra experience such as a search application. For more
   * information on creating a search application experience, see Building a search experience with
   * no code.
   *
   * @returns Success
   *
   * @throws {@link Experience.DescribeExperienceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonKendraError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeExperience(
    request: Experience.DescribeExperienceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Experience.DescribeExperienceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeExperience"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeExperienceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Experience.DescribeExperienceError,
      },
      options,
    );
  }

  /**
   * List Experiences
   *
   * @remarks
   * Lists one or more Amazon Kendra experiences. You can create an Amazon Kendra experience such as
   * a search application. For more information on creating a search application experience, see
   * Building a search experience with no code.
   *
   * @returns Success
   *
   * @throws {@link Experience.ListExperiencesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonKendraError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listExperiences(
    request: Experience.ListExperiencesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Experience.ListExperiencesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListExperiences"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListExperiencesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Experience.ListExperiencesError,
      },
      options,
    );
  }

  /**
   * Update Experience
   *
   * @remarks
   * Updates your Amazon Kendra experience such as a search application. For more information on
   * creating a search application experience, see Building a search experience with no code.
   *
   * @returns Success
   *
   * @throws {@link Experience.UpdateExperienceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonKendraError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateExperience(
    request: Experience.UpdateExperienceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Experience.UpdateExperienceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateExperience"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateExperienceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Experience.UpdateExperienceError,
      },
      options,
    );
  }
}

export namespace Experience {
  export type CreateExperienceRequestParams = {
    xAmzTarget: XAmzTargetAwsKendraFrontendServiceExperienceApi;
  };

  export class CreateExperienceError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error402", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateExperienceError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 402, kind: "error402", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteExperienceRequestParams = {
    xAmzTarget: XAmzTargetDeleteExperience;
  };

  export class DeleteExperienceError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteExperienceError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeExperienceRequestParams = {
    xAmzTarget: XAmzTargetDescribeExperience;
  };

  export class DescribeExperienceError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeExperienceError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListExperiencesRequestParams = {
    xAmzTarget: XAmzTargetListExperiences;
  };

  export class ListExperiencesError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListExperiencesError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateExperienceRequestParams = {
    xAmzTarget: XAmzTargetUpdateExperience;
  };

  export class UpdateExperienceError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateExperienceError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
