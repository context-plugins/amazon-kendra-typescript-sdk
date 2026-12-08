import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAwsKendraFrontendServiceQuerySuggestionsApiSchema,
  type XAmzTargetAwsKendraFrontendServiceQuerySuggestionsApi,
} from "../models/xamz-target-aws-kendra-frontend-service-query-suggestions-api.js";
import type { Servers } from "../servers.js";

export class QuerySuggestions {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get Query Suggestions
   *
   * @remarks
   * Fetches the queries that are suggested to your users. GetQuerySuggestions is currently not
   * supported in the Amazon Web Services GovCloud (US-West) region.
   *
   * @returns Success
   *
   * @throws {@link QuerySuggestions.GetQuerySuggestionsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonKendraError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getQuerySuggestions(
    request: QuerySuggestions.GetQuerySuggestionsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, QuerySuggestions.GetQuerySuggestionsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetQuerySuggestions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAwsKendraFrontendServiceQuerySuggestionsApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: QuerySuggestions.GetQuerySuggestionsError,
      },
      options,
    );
  }
}

export namespace QuerySuggestions {
  export type GetQuerySuggestionsRequestParams = {
    xAmzTarget: XAmzTargetAwsKendraFrontendServiceQuerySuggestionsApi;
  };

  export class GetQuerySuggestionsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error402", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetQuerySuggestionsError> = [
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
