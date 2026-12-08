import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAwsKendraFrontendServiceRescoreExecutionPlanApiSchema,
  type XAmzTargetAwsKendraFrontendServiceRescoreExecutionPlanApi,
} from "../models/xamz-target-aws-kendra-frontend-service-rescore-execution-plan-api.js";
import {
  xAmzTargetDeleteRescoreExecutionPlanSchema,
  type XAmzTargetDeleteRescoreExecutionPlan,
} from "../models/xamz-target-delete-rescore-execution-plan.js";
import {
  xAmzTargetDescribeRescoreExecutionPlanSchema,
  type XAmzTargetDescribeRescoreExecutionPlan,
} from "../models/xamz-target-describe-rescore-execution-plan.js";
import {
  xAmzTargetListRescoreExecutionPlansSchema,
  type XAmzTargetListRescoreExecutionPlans,
} from "../models/xamz-target-list-rescore-execution-plans.js";
import {
  xAmzTargetUpdateRescoreExecutionPlanSchema,
  type XAmzTargetUpdateRescoreExecutionPlan,
} from "../models/xamz-target-update-rescore-execution-plan.js";
import type { Servers } from "../servers.js";

export class RescoreExecutionPlan {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Rescore Execution Plan
   *
   * @remarks
   * Creates a rescore execution plan. A rescore execution plan is an Amazon Kendra Intelligent
   * Ranking resource used for provisioning the Rescore API. You set the number of capacity units
   * that you require for Amazon Kendra Intelligent Ranking to rescore or re-rank a search service's
   * results. For an example of using the CreateRescoreExecutionPlan API, including using the Python
   * and Java SDKs, see Semantically ranking a search service's results.
   *
   * @returns Success
   *
   * @throws {@link RescoreExecutionPlan.CreateRescoreExecutionPlanError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonKendraError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createRescoreExecutionPlan(
    request: RescoreExecutionPlan.CreateRescoreExecutionPlanRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, RescoreExecutionPlan.CreateRescoreExecutionPlanError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#CreateRescoreExecutionPlan"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAwsKendraFrontendServiceRescoreExecutionPlanApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: RescoreExecutionPlan.CreateRescoreExecutionPlanError,
      },
      options,
    );
  }

  /**
   * Delete Rescore Execution Plan
   *
   * @remarks
   * Deletes a rescore execution plan. A rescore execution plan is an Amazon Kendra Intelligent
   * Ranking resource used for provisioning the Rescore API.
   *
   * @returns Success
   *
   * @throws {@link RescoreExecutionPlan.DeleteRescoreExecutionPlanError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonKendraError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteRescoreExecutionPlan(
    request: RescoreExecutionPlan.DeleteRescoreExecutionPlanRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, RescoreExecutionPlan.DeleteRescoreExecutionPlanError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#DeleteRescoreExecutionPlan"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDeleteRescoreExecutionPlanSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: RescoreExecutionPlan.DeleteRescoreExecutionPlanError,
      },
      options,
    );
  }

  /**
   * Describe Rescore Execution Plan
   *
   * @remarks
   * Gets information about a rescore execution plan. A rescore execution plan is an Amazon Kendra
   * Intelligent Ranking resource used for provisioning the Rescore API.
   *
   * @returns Success
   *
   * @throws {@link RescoreExecutionPlan.DescribeRescoreExecutionPlanError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonKendraError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeRescoreExecutionPlan(
    request: RescoreExecutionPlan.DescribeRescoreExecutionPlanRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, RescoreExecutionPlan.DescribeRescoreExecutionPlanError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#DescribeRescoreExecutionPlan"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeRescoreExecutionPlanSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: RescoreExecutionPlan.DescribeRescoreExecutionPlanError,
      },
      options,
    );
  }

  /**
   * List Rescore Execution Plans
   *
   * @remarks
   * Lists your rescore execution plans. A rescore execution plan is an Amazon Kendra Intelligent
   * Ranking resource used for provisioning the Rescore API.
   *
   * @returns Success
   *
   * @throws {@link RescoreExecutionPlan.ListRescoreExecutionPlansError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonKendraError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listRescoreExecutionPlans(
    request: RescoreExecutionPlan.ListRescoreExecutionPlansRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, RescoreExecutionPlan.ListRescoreExecutionPlansError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#ListRescoreExecutionPlans"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListRescoreExecutionPlansSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: RescoreExecutionPlan.ListRescoreExecutionPlansError,
      },
      options,
    );
  }

  /**
   * Update Rescore Execution Plan
   *
   * @remarks
   * Updates a rescore execution plan. A rescore execution plan is an Amazon Kendra Intelligent
   * Ranking resource used for provisioning the Rescore API. You can update the number of capacity
   * units you require for Amazon Kendra Intelligent Ranking to rescore or re-rank a search
   * service's results.
   *
   * @returns Success
   *
   * @throws {@link RescoreExecutionPlan.UpdateRescoreExecutionPlanError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonKendraError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateRescoreExecutionPlan(
    request: RescoreExecutionPlan.UpdateRescoreExecutionPlanRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, RescoreExecutionPlan.UpdateRescoreExecutionPlanError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#UpdateRescoreExecutionPlan"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetUpdateRescoreExecutionPlanSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: RescoreExecutionPlan.UpdateRescoreExecutionPlanError,
      },
      options,
    );
  }
}

export namespace RescoreExecutionPlan {
  export type CreateRescoreExecutionPlanRequestParams = {
    xAmzTarget: XAmzTargetAwsKendraFrontendServiceRescoreExecutionPlanApi;
  };

  export class CreateRescoreExecutionPlanError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error402", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateRescoreExecutionPlanError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 402, kind: "error402", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteRescoreExecutionPlanRequestParams = {
    xAmzTarget: XAmzTargetDeleteRescoreExecutionPlan;
  };

  export class DeleteRescoreExecutionPlanError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteRescoreExecutionPlanError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeRescoreExecutionPlanRequestParams = {
    xAmzTarget: XAmzTargetDescribeRescoreExecutionPlan;
  };

  export class DescribeRescoreExecutionPlanError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeRescoreExecutionPlanError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListRescoreExecutionPlansRequestParams = {
    xAmzTarget: XAmzTargetListRescoreExecutionPlans;
  };

  export class ListRescoreExecutionPlansError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListRescoreExecutionPlansError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateRescoreExecutionPlanRequestParams = {
    xAmzTarget: XAmzTargetUpdateRescoreExecutionPlan;
  };

  export class UpdateRescoreExecutionPlanError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error402", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateRescoreExecutionPlanError> = [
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
