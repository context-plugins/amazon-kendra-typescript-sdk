<!-- Generated file — do not edit; regenerated with the SDK. -->

# QuerySuggestions — operations

Accessor: `client.querySuggestions` · Source: `src/resources/query-suggestions.ts` · 1 operation · Request and error types: namespace `QuerySuggestions`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-kendra`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getQuerySuggestions

- **Signature**: `getQuerySuggestions(request: QuerySuggestions.GetQuerySuggestionsRequestParams, options?: RequestOptions): ApiPromise<undefined, QuerySuggestions.GetQuerySuggestionsError>`
- **Wire**: `POST /#GetQuerySuggestions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKendraError` with `kind: "api"`, an instance of `QuerySuggestions.GetQuerySuggestionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error402"` [402] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `QuerySuggestions.GetQuerySuggestionsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsKendraFrontendServiceQuerySuggestionsApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsKendraFrontendServiceQuerySuggestionsApi` | `xAmzTargetAwsKendraFrontendServiceQuerySuggestionsApiSchema` | `src/models/xamz-target-aws-kendra-frontend-service-query-suggestions-api.ts` |

