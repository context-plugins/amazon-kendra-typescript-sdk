import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetDeleteAccessControlConfigurationSchema,
  type XAmzTargetDeleteAccessControlConfiguration,
} from "../models/xamz-target-delete-access-control-configuration.js";
import {
  xAmzTargetDescribeAccessControlConfigurationSchema,
  type XAmzTargetDescribeAccessControlConfiguration,
} from "../models/xamz-target-describe-access-control-configuration.js";
import {
  xAmzTargetListAccessControlConfigurationsSchema,
  type XAmzTargetListAccessControlConfigurations,
} from "../models/xamz-target-list-access-control-configurations.js";
import {
  xAmzTargetUpdateAccessControlConfigurationSchema,
  type XAmzTargetUpdateAccessControlConfiguration,
} from "../models/xamz-target-update-access-control-configuration.js";
import { xAmzTargetSchema, type XAmzTarget } from "../models/xamz-target.js";
import type { Servers } from "../servers.js";

export class AccessControlConfiguration {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Access Control Configuration
   *
   * @remarks
   * Creates an access configuration for your documents. This includes user and group access
   * information for your documents. This is useful for user context filtering, where search results
   * are filtered based on the user or their group access to documents. You can use this to
   * re-configure your existing document level access control without indexing all of your documents
   * again. For example, your index contains top-secret company documents that only certain
   * employees or users should access. One of these users leaves the company or switches to a team
   * that should be blocked from accessing top-secret documents. The user still has access to
   * top-secret documents because the user had access when your documents were previously indexed.
   * You can create a specific access control configuration for the user with deny access. You can
   * later update the access control configuration to allow access if the user returns to the
   * company and re-joins the 'top-secret' team. You can re-configure access control for your
   * documents as circumstances change. To apply your access control configuration to certain
   * documents, you call the BatchPutDocument API with the AccessControlConfigurationId included in
   * the Document
   *
   * @returns Success
   *
   * @throws {@link AccessControlConfiguration.CreateAccessControlConfigurationError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonKendraError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createAccessControlConfiguration(
    request: AccessControlConfiguration.CreateAccessControlConfigurationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AccessControlConfiguration.CreateAccessControlConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateAccessControlConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AccessControlConfiguration.CreateAccessControlConfigurationError,
      },
      options,
    );
  }

  /**
   * Delete Access Control Configuration
   *
   * @remarks
   * Deletes an access control configuration that you created for your documents in an index. This
   * includes user and group access information for your documents. This is useful for user context
   * filtering, where search results are filtered based on the user or their group access to
   * documents.
   *
   * @returns Success
   *
   * @throws {@link AccessControlConfiguration.DeleteAccessControlConfigurationError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonKendraError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteAccessControlConfiguration(
    request: AccessControlConfiguration.DeleteAccessControlConfigurationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AccessControlConfiguration.DeleteAccessControlConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteAccessControlConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDeleteAccessControlConfigurationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AccessControlConfiguration.DeleteAccessControlConfigurationError,
      },
      options,
    );
  }

  /**
   * Describe Access Control Configuration
   *
   * @remarks
   * Gets information about an access control configuration that you created for your documents in
   * an index. This includes user and group access information for your documents. This is useful
   * for user context filtering, where search results are filtered based on the user or their group
   * access to documents.
   *
   * @returns Success
   *
   * @throws {@link AccessControlConfiguration.DescribeAccessControlConfigurationError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonKendraError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeAccessControlConfiguration(
    request: AccessControlConfiguration.DescribeAccessControlConfigurationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AccessControlConfiguration.DescribeAccessControlConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeAccessControlConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeAccessControlConfigurationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AccessControlConfiguration.DescribeAccessControlConfigurationError,
      },
      options,
    );
  }

  /**
   * List Access Control Configurations
   *
   * @remarks
   * Lists one or more access control configurations for an index. This includes user and group
   * access information for your documents. This is useful for user context filtering, where search
   * results are filtered based on the user or their group access to documents.
   *
   * @returns Success
   *
   * @throws {@link AccessControlConfiguration.ListAccessControlConfigurationsError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonKendraError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listAccessControlConfigurations(
    request: AccessControlConfiguration.ListAccessControlConfigurationsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AccessControlConfiguration.ListAccessControlConfigurationsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListAccessControlConfigurations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListAccessControlConfigurationsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AccessControlConfiguration.ListAccessControlConfigurationsError,
      },
      options,
    );
  }

  /**
   * Update Access Control Configuration
   *
   * @remarks
   * Updates an access control configuration for your documents in an index. This includes user and
   * group access information for your documents. This is useful for user context filtering, where
   * search results are filtered based on the user or their group access to documents. You can
   * update an access control configuration you created without indexing all of your documents
   * again. For example, your index contains top-secret company documents that only certain
   * employees or users should access. You created an 'allow' access control configuration for one
   * user who recently joined the 'top-secret' team, switching from a team with 'deny' access to
   * top-secret documents. However, the user suddenly returns to their previous team and should no
   * longer have access to top secret documents. You can update the access control configuration to
   * re-configure access control for your documents as circumstances change. You call the
   * BatchPutDocument API to apply the updated access control configuration, with the
   * AccessControlConfigurationId included in the Document object. If you use an S3 bucket as a data
   * source, you synchronize your data source to apply the AccessControlConfigurationId in the
   * .metadata.json fi
   *
   * @returns Success
   *
   * @throws {@link AccessControlConfiguration.UpdateAccessControlConfigurationError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonKendraError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateAccessControlConfiguration(
    request: AccessControlConfiguration.UpdateAccessControlConfigurationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AccessControlConfiguration.UpdateAccessControlConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateAccessControlConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetUpdateAccessControlConfigurationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AccessControlConfiguration.UpdateAccessControlConfigurationError,
      },
      options,
    );
  }
}

export namespace AccessControlConfiguration {
  export type CreateAccessControlConfigurationRequestParams = {
    xAmzTarget: XAmzTarget;
  };

  export class CreateAccessControlConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error402", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateAccessControlConfigurationError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 402, kind: "error402", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteAccessControlConfigurationRequestParams = {
    xAmzTarget: XAmzTargetDeleteAccessControlConfiguration;
  };

  export class DeleteAccessControlConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteAccessControlConfigurationError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeAccessControlConfigurationRequestParams = {
    xAmzTarget: XAmzTargetDescribeAccessControlConfiguration;
  };

  export class DescribeAccessControlConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeAccessControlConfigurationError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListAccessControlConfigurationsRequestParams = {
    xAmzTarget: XAmzTargetListAccessControlConfigurations;
  };

  export class ListAccessControlConfigurationsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListAccessControlConfigurationsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateAccessControlConfigurationRequestParams = {
    xAmzTarget: XAmzTargetUpdateAccessControlConfiguration;
  };

  export class UpdateAccessControlConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error402", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateAccessControlConfigurationError> = [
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
