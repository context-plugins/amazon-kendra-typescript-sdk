import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAwsKendraFrontendServiceDataSourcesApiSchema,
  type XAmzTargetAwsKendraFrontendServiceDataSourcesApi,
} from "../models/xamz-target-aws-kendra-frontend-service-data-sources-api.js";
import {
  xAmzTargetDeleteDataSourceSchema,
  type XAmzTargetDeleteDataSource,
} from "../models/xamz-target-delete-data-source.js";
import {
  xAmzTargetDescribeDataSourceSchema,
  type XAmzTargetDescribeDataSource,
} from "../models/xamz-target-describe-data-source.js";
import {
  xAmzTargetListDataSourceSyncJobsSchema,
  type XAmzTargetListDataSourceSyncJobs,
} from "../models/xamz-target-list-data-source-sync-jobs.js";
import {
  xAmzTargetListDataSourcesSchema,
  type XAmzTargetListDataSources,
} from "../models/xamz-target-list-data-sources.js";
import {
  xAmzTargetStartDataSourceSyncJobSchema,
  type XAmzTargetStartDataSourceSyncJob,
} from "../models/xamz-target-start-data-source-sync-job.js";
import {
  xAmzTargetUpdateDataSourceSchema,
  type XAmzTargetUpdateDataSource,
} from "../models/xamz-target-update-data-source.js";
import type { Servers } from "../servers.js";

export class DataSources {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Data Source
   *
   * @remarks
   * Creates a data source connector that you want to use with an Amazon Kendra index. You specify a
   * name, data source connector type and description for your data source. You also specify
   * configuration information for the data source connector. CreateDataSource is a synchronous
   * operation. The operation returns 200 if the data source was successfully created. Otherwise, an
   * exception is raised. For an example of creating an index and data source using the Python SDK,
   * see Getting started with Python SDK. For an example of creating an index and data source using
   * the Java SDK, see Getting started with Java SDK.
   *
   * @returns Success
   *
   * @throws {@link DataSources.CreateDataSourceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonKendraError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createDataSource(
    request: DataSources.CreateDataSourceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, DataSources.CreateDataSourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateDataSource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAwsKendraFrontendServiceDataSourcesApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: DataSources.CreateDataSourceError,
      },
      options,
    );
  }

  /**
   * Delete Data Source
   *
   * @remarks
   * Deletes an Amazon Kendra data source connector. An exception is not thrown if the data source
   * is already being deleted. While the data source is being deleted, the Status field returned by
   * a call to the DescribeDataSource API is set to DELETING. For more information, see Deleting
   * Data Sources. Deleting an entire data source or re-syncing your index after deleting specific
   * documents from a data source could take up to an hour or more, depending on the number of
   * documents you want to delete.
   *
   * @returns Success
   *
   * @throws {@link DataSources.DeleteDataSourceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonKendraError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteDataSource(
    request: DataSources.DeleteDataSourceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, DataSources.DeleteDataSourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteDataSource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteDataSourceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: DataSources.DeleteDataSourceError,
      },
      options,
    );
  }

  /**
   * Describe Data Source
   *
   * @remarks
   * Gets information about an Amazon Kendra data source connector.
   *
   * @returns Success
   *
   * @throws {@link DataSources.DescribeDataSourceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonKendraError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeDataSource(
    request: DataSources.DescribeDataSourceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, DataSources.DescribeDataSourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeDataSource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeDataSourceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: DataSources.DescribeDataSourceError,
      },
      options,
    );
  }

  /**
   * List Data Source Sync Jobs
   *
   * @remarks
   * Gets statistics about synchronizing a data source connector.
   *
   * @returns Success
   *
   * @throws {@link DataSources.ListDataSourceSyncJobs2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonKendraError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listDataSourceSyncJobs2(
    request: DataSources.ListDataSourceSyncJobs2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, DataSources.ListDataSourceSyncJobs2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListDataSourceSyncJobs"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListDataSourceSyncJobsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: DataSources.ListDataSourceSyncJobs2Error,
      },
      options,
    );
  }

  /**
   * List Data Sources
   *
   * @remarks
   * Lists the data source connectors that you have created.
   *
   * @returns Success
   *
   * @throws {@link DataSources.ListDataSourcesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonKendraError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listDataSources(
    request: DataSources.ListDataSourcesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, DataSources.ListDataSourcesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListDataSources"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListDataSourcesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: DataSources.ListDataSourcesError,
      },
      options,
    );
  }

  /**
   * Start Data Source Sync Job
   *
   * @remarks
   * Starts a synchronization job for a data source connector. If a synchronization job is already
   * in progress, Amazon Kendra returns a ResourceInUseException exception. Re-syncing your data
   * source with your index after modifying, adding, or deleting documents from your data source
   * respository could take up to an hour or more, depending on the number of documents to sync.
   *
   * @returns Success
   *
   * @throws {@link DataSources.StartDataSourceSyncJob2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonKendraError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  startDataSourceSyncJob2(
    request: DataSources.StartDataSourceSyncJob2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, DataSources.StartDataSourceSyncJob2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#StartDataSourceSyncJob"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetStartDataSourceSyncJobSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: DataSources.StartDataSourceSyncJob2Error,
      },
      options,
    );
  }

  /**
   * Update Data Source
   *
   * @remarks
   * Updates an Amazon Kendra data source connector.
   *
   * @returns Success
   *
   * @throws {@link DataSources.UpdateDataSourceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonKendraError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateDataSource(
    request: DataSources.UpdateDataSourceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, DataSources.UpdateDataSourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateDataSource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateDataSourceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: DataSources.UpdateDataSourceError,
      },
      options,
    );
  }
}

export namespace DataSources {
  export type CreateDataSourceRequestParams = {
    xAmzTarget: XAmzTargetAwsKendraFrontendServiceDataSourcesApi;
  };

  export class CreateDataSourceError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error402", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateDataSourceError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 402, kind: "error402", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type DeleteDataSourceRequestParams = {
    xAmzTarget: XAmzTargetDeleteDataSource;
  };

  export class DeleteDataSourceError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteDataSourceError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeDataSourceRequestParams = {
    xAmzTarget: XAmzTargetDescribeDataSource;
  };

  export class DescribeDataSourceError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeDataSourceError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListDataSourceSyncJobs2Request = {
    xAmzTarget: XAmzTargetListDataSourceSyncJobs;
  };

  export class ListDataSourceSyncJobs2Error extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListDataSourceSyncJobs2Error> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListDataSourcesRequestParams = {
    xAmzTarget: XAmzTargetListDataSources;
  };

  export class ListDataSourcesError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListDataSourcesError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type StartDataSourceSyncJob2Request = {
    xAmzTarget: XAmzTargetStartDataSourceSyncJob;
  };

  export class StartDataSourceSyncJob2Error extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartDataSourceSyncJob2Error> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type UpdateDataSourceRequestParams = {
    xAmzTarget: XAmzTargetUpdateDataSource;
  };

  export class UpdateDataSourceError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateDataSourceError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
