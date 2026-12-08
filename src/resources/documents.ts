import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAwsKendraFrontendServiceDocumentsApiSchema,
  type XAmzTargetAwsKendraFrontendServiceDocumentsApi,
} from "../models/xamz-target-aws-kendra-frontend-service-documents-api.js";
import {
  xAmzTargetBatchGetDocumentStatusSchema,
  type XAmzTargetBatchGetDocumentStatus,
} from "../models/xamz-target-batch-get-document-status.js";
import {
  xAmzTargetBatchPutDocumentSchema,
  type XAmzTargetBatchPutDocument,
} from "../models/xamz-target-batch-put-document.js";
import type { Servers } from "../servers.js";

export class Documents {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Batch Delete Document
   *
   * @remarks
   * Removes one or more documents from an index. The documents must have been added with the
   * BatchPutDocument API. The documents are deleted asynchronously. You can see the progress of the
   * deletion by using Amazon Web Services CloudWatch. Any error messages related to the processing
   * of the batch are sent to your Amazon Web Services CloudWatch log. You can also use the
   * BatchGetDocumentStatus API to monitor the progress of deleting your documents. Deleting
   * documents from an index using BatchDeleteDocument could take up to an hour or more, depending
   * on the number of documents you want to delete.
   *
   * @returns Success
   *
   * @throws {@link Documents.BatchDeleteDocumentError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonKendraError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  batchDeleteDocument(
    request: Documents.BatchDeleteDocumentRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Documents.BatchDeleteDocumentError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#BatchDeleteDocument"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAwsKendraFrontendServiceDocumentsApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Documents.BatchDeleteDocumentError,
      },
      options,
    );
  }

  /**
   * Batch Get Document Status
   *
   * @remarks
   * Returns the indexing status for one or more documents submitted with the BatchPutDocument API.
   * When you use the BatchPutDocument API, documents are indexed asynchronously. You can use the
   * BatchGetDocumentStatus API to get the current status of a list of documents so that you can
   * determine if they have been successfully indexed. You can also use the BatchGetDocumentStatus
   * API to check the status of the BatchDeleteDocument API. When a document is deleted from the
   * index, Amazon Kendra returns NOT_FOUND as the status.
   *
   * @returns Success
   *
   * @throws {@link Documents.BatchGetDocumentStatusError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonKendraError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  batchGetDocumentStatus(
    request: Documents.BatchGetDocumentStatusRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Documents.BatchGetDocumentStatusError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#BatchGetDocumentStatus"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetBatchGetDocumentStatusSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Documents.BatchGetDocumentStatusError,
      },
      options,
    );
  }

  /**
   * Batch Put Document
   *
   * @remarks
   * Adds one or more documents to an index. The BatchPutDocument API enables you to ingest inline
   * documents or a set of documents stored in an Amazon S3 bucket. Use this API to ingest your text
   * and unstructured text into an index, add custom attributes to the documents, and to attach an
   * access control list to the documents added to the index. The documents are indexed
   * asynchronously. You can see the progress of the batch using Amazon Web Services CloudWatch. Any
   * error messages related to processing the batch are sent to your Amazon Web Services CloudWatch
   * log. You can also use the BatchGetDocumentStatus API to monitor the progress of indexing your
   * documents. For an example of ingesting inline documents using Python and Java SDKs, see Adding
   * files directly to an index.
   *
   * @returns Success
   *
   * @throws {@link Documents.BatchPutDocumentError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonKendraError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  batchPutDocument(
    request: Documents.BatchPutDocumentRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Documents.BatchPutDocumentError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#BatchPutDocument"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetBatchPutDocumentSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Documents.BatchPutDocumentError,
      },
      options,
    );
  }
}

export namespace Documents {
  export type BatchDeleteDocumentRequestParams = {
    xAmzTarget: XAmzTargetAwsKendraFrontendServiceDocumentsApi;
  };

  export class BatchDeleteDocumentError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<BatchDeleteDocumentError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type BatchGetDocumentStatusRequestParams = {
    xAmzTarget: XAmzTargetBatchGetDocumentStatus;
  };

  export class BatchGetDocumentStatusError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<BatchGetDocumentStatusError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type BatchPutDocumentRequestParams = {
    xAmzTarget: XAmzTargetBatchPutDocument;
  };

  export class BatchPutDocumentError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error402", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<BatchPutDocumentError> = [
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
