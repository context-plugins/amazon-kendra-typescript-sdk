import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAwsKendraFrontendServiceDataSourceSyncJobApiSchema,
  type XAmzTargetAwsKendraFrontendServiceDataSourceSyncJobApi,
} from "../models/xamz-target-aws-kendra-frontend-service-data-source-sync-job-api.js";
import {
  xAmzTargetStartDataSourceSyncJobSchema,
  type XAmzTargetStartDataSourceSyncJob,
} from "../models/xamz-target-start-data-source-sync-job.js";
import {
  xAmzTargetStopDataSourceSyncJobSchema,
  type XAmzTargetStopDataSourceSyncJob,
} from "../models/xamz-target-stop-data-source-sync-job.js";
import type { Servers } from "../servers.js";

export class DataSourceSyncJobApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * List Data Source Sync Jobs
   *
   * @remarks
   * Gets statistics about synchronizing a data source connector.
   *
   * @returns Success
   *
   * @throws {@link DataSourceSyncJobApi.ListDataSourceSyncJobsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonKendraError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listDataSourceSyncJobs(
    request: DataSourceSyncJobApi.ListDataSourceSyncJobsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, DataSourceSyncJobApi.ListDataSourceSyncJobsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListDataSourceSyncJobs"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAwsKendraFrontendServiceDataSourceSyncJobApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: DataSourceSyncJobApi.ListDataSourceSyncJobsError,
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
   * @throws {@link DataSourceSyncJobApi.StartDataSourceSyncJobError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonKendraError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  startDataSourceSyncJob(
    request: DataSourceSyncJobApi.StartDataSourceSyncJobRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, DataSourceSyncJobApi.StartDataSourceSyncJobError> {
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
        errorFactory: DataSourceSyncJobApi.StartDataSourceSyncJobError,
      },
      options,
    );
  }

  /**
   * Stop Data Source Sync Job
   *
   * @remarks
   * Stops a synchronization job that is currently running. You can't stop a scheduled
   * synchronization job.
   *
   * @returns Success
   *
   * @throws {@link DataSourceSyncJobApi.StopDataSourceSyncJobError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonKendraError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  stopDataSourceSyncJob(
    request: DataSourceSyncJobApi.StopDataSourceSyncJobRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, DataSourceSyncJobApi.StopDataSourceSyncJobError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#StopDataSourceSyncJob"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetStopDataSourceSyncJobSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: DataSourceSyncJobApi.StopDataSourceSyncJobError,
      },
      options,
    );
  }
}

export namespace DataSourceSyncJobApi {
  export type ListDataSourceSyncJobsRequestParams = {
    xAmzTarget: XAmzTargetAwsKendraFrontendServiceDataSourceSyncJobApi;
  };

  export class ListDataSourceSyncJobsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListDataSourceSyncJobsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type StartDataSourceSyncJobRequestParams = {
    xAmzTarget: XAmzTargetStartDataSourceSyncJob;
  };

  export class StartDataSourceSyncJobError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartDataSourceSyncJobError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type StopDataSourceSyncJobRequestParams = {
    xAmzTarget: XAmzTargetStopDataSourceSyncJob;
  };

  export class StopDataSourceSyncJobError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<StopDataSourceSyncJobError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
