import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { xAmzTargetQuerySchema, type XAmzTargetQuery } from "../models/xamz-target-query.js";
import { xAmzTargetRetrieveSchema, type XAmzTargetRetrieve } from "../models/xamz-target-retrieve.js";
import type { Servers } from "../servers.js";

export class Queries {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Query
   *
   * @remarks
   * Searches an index given an input query. If you are working with large language models (LLMs) or
   * implementing retrieval augmented generation (RAG) systems, you can use Amazon Kendra's Retrieve
   * API, which can return longer semantically relevant passages. We recommend using the Retrieve
   * API instead of filing a service limit increase to increase the Query API document excerpt
   * length. You can configure boosting or relevance tuning at the query level to override boosting
   * at the index level, filter based on document fields/attributes and faceted search, and filter
   * based on the user or their group access to documents. You can also include certain fields in
   * the response that might provide useful additional information. A query response contains three
   * types of results. Relevant suggested answers. The answers can be either a text excerpt or table
   * excerpt. The answer can be highlighted in the excerpt. Matching FAQs or questions-answer from
   * your FAQ file. Relevant documents. This result type includes an excerpt of the document with
   * the document title. The searched terms can be highlighted in the excerpt. You can specify that
   * the query return only one type of result using the QueryResultTypeFilt
   *
   * @returns Success
   *
   * @throws {@link Queries.Query2Error} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonKendraError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  query2(
    request: Queries.Query2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Queries.Query2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#Query"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetQuerySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Queries.Query2Error,
      },
      options,
    );
  }

  /**
   * Retrieve
   *
   * @remarks
   * Retrieves relevant passages or text excerpts given an input query. This API is similar to the
   * Query API. However, by default, the Query API only returns excerpt passages of up to 100 token
   * words. With the Retrieve API, you can retrieve longer passages of up to 200 token words and up
   * to 100 semantically relevant passages. This doesn't include question-answer or FAQ type
   * responses from your index. The passages are text excerpts that can be semantically extracted
   * from multiple documents and multiple parts of the same document. If in extreme cases your
   * documents produce zero passages using the Retrieve API, you can alternatively use the Query API
   * and its types of responses. You can also do the following: Override boosting at the index level
   * Filter based on document fields or attributes Filter based on the user or their group access to
   * documents View the confidence score bucket for a retrieved passage result. The confidence
   * bucket provides a relative ranking that indicates how confident Amazon Kendra is that the
   * response is relevant to the query. Confidence score buckets are currently available only for
   * English. You can also include certain fields in the response that might provide usef
   *
   * @returns Success
   *
   * @throws {@link Queries.Retrieve2Error} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonKendraError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  retrieve2(
    request: Queries.Retrieve2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Queries.Retrieve2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#Retrieve"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetRetrieveSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Queries.Retrieve2Error,
      },
      options,
    );
  }
}

export namespace Queries {
  export type Query2Request = {
    xAmzTarget: XAmzTargetQuery;
  };

  export class Query2Error extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error402", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<Query2Error> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 402, kind: "error402", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type Retrieve2Request = {
    xAmzTarget: XAmzTargetRetrieve;
  };

  export class Retrieve2Error extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error402", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<Retrieve2Error> = [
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
