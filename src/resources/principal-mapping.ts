import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAwsKendraFrontendServicePrincipalMappingApiSchema,
  type XAmzTargetAwsKendraFrontendServicePrincipalMappingApi,
} from "../models/xamz-target-aws-kendra-frontend-service-principal-mapping-api.js";
import {
  xAmzTargetDescribePrincipalMappingSchema,
  type XAmzTargetDescribePrincipalMapping,
} from "../models/xamz-target-describe-principal-mapping.js";
import {
  xAmzTargetPutPrincipalMappingSchema,
  type XAmzTargetPutPrincipalMapping,
} from "../models/xamz-target-put-principal-mapping.js";
import type { Servers } from "../servers.js";

export class PrincipalMapping {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete Principal Mapping
   *
   * @remarks
   * Deletes a group so that all users that belong to the group can no longer access documents only
   * available to that group. For example, after deleting the group "Summer Interns", all interns
   * who belonged to that group no longer see intern-only documents in their search results. If you
   * want to delete or replace users or sub groups of a group, you need to use the
   * PutPrincipalMapping operation. For example, if a user in the group "Engineering" leaves the
   * engineering team and another user takes their place, you provide an updated list of users or
   * sub groups that belong to the "Engineering" group when calling PutPrincipalMapping. You can
   * update your internal list of users or sub groups and input this list when calling
   * PutPrincipalMapping. DeletePrincipalMapping is currently not supported in the Amazon Web
   * Services GovCloud (US-West) region.
   *
   * @returns Success
   *
   * @throws {@link PrincipalMapping.DeletePrincipalMappingError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonKendraError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deletePrincipalMapping(
    request: PrincipalMapping.DeletePrincipalMappingRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, PrincipalMapping.DeletePrincipalMappingError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeletePrincipalMapping"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAwsKendraFrontendServicePrincipalMappingApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: PrincipalMapping.DeletePrincipalMappingError,
      },
      options,
    );
  }

  /**
   * Describe Principal Mapping
   *
   * @remarks
   * Describes the processing of PUT and DELETE actions for mapping users to their groups. This
   * includes information on the status of actions currently processing or yet to be processed, when
   * actions were last updated, when actions were received by Amazon Kendra, the latest action that
   * should process and apply after other actions, and useful error messages if an action could not
   * be processed. DescribePrincipalMapping is currently not supported in the Amazon Web Services
   * GovCloud (US-West) region.
   *
   * @returns Success
   *
   * @throws {@link PrincipalMapping.DescribePrincipalMappingError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonKendraError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describePrincipalMapping(
    request: PrincipalMapping.DescribePrincipalMappingRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, PrincipalMapping.DescribePrincipalMappingError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribePrincipalMapping"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribePrincipalMappingSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: PrincipalMapping.DescribePrincipalMappingError,
      },
      options,
    );
  }

  /**
   * Put Principal Mapping
   *
   * @remarks
   * Maps users to their groups so that you only need to provide the user ID when you issue the
   * query. You can also map sub groups to groups. For example, the group "Company Intellectual
   * Property Teams" includes sub groups "Research" and "Engineering". These sub groups include
   * their own list of users or people who work in these teams. Only users who work in research and
   * engineering, and therefore belong in the intellectual property group, can see top-secret
   * company documents in their search results. This is useful for user context filtering, where
   * search results are filtered based on the user or their group access to documents. For more
   * information, see Filtering on user context. If more than five PUT actions for a group are
   * currently processing, a validation exception is thrown.
   *
   * @returns Success
   *
   * @throws {@link PrincipalMapping.PutPrincipalMappingError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonKendraError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putPrincipalMapping(
    request: PrincipalMapping.PutPrincipalMappingRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, PrincipalMapping.PutPrincipalMappingError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#PutPrincipalMapping"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetPutPrincipalMappingSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: PrincipalMapping.PutPrincipalMappingError,
      },
      options,
    );
  }
}

export namespace PrincipalMapping {
  export type DeletePrincipalMappingRequestParams = {
    xAmzTarget: XAmzTargetAwsKendraFrontendServicePrincipalMappingApi;
  };

  export class DeletePrincipalMappingError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeletePrincipalMappingError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribePrincipalMappingRequestParams = {
    xAmzTarget: XAmzTargetDescribePrincipalMapping;
  };

  export class DescribePrincipalMappingError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribePrincipalMappingError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type PutPrincipalMappingRequestParams = {
    xAmzTarget: XAmzTargetPutPrincipalMapping;
  };

  export class PutPrincipalMappingError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error402", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutPrincipalMappingError> = [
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
