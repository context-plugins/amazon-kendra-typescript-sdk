<!-- Generated file — do not edit; regenerated with the SDK. -->

# QuerySuggestionsBlockList — operations

Accessor: `client.querySuggestionsBlockList` · Source: `src/resources/query-suggestions-block-list.ts` · 5 operations · Request and error types: namespace `QuerySuggestionsBlockList`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-kendra`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createQuerySuggestionsBlockList

- **Signature**: `createQuerySuggestionsBlockList(request: QuerySuggestionsBlockList.CreateQuerySuggestionsBlockListRequestParams, options?: RequestOptions): ApiPromise<undefined, QuerySuggestionsBlockList.CreateQuerySuggestionsBlockListError>`
- **Wire**: `POST /#CreateQuerySuggestionsBlockList`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKendraError` with `kind: "api"`, an instance of `QuerySuggestionsBlockList.CreateQuerySuggestionsBlockListError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error402"` [402] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `QuerySuggestionsBlockList.CreateQuerySuggestionsBlockListRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsKendraFrontendServiceQuerySuggestionsBlockListApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsKendraFrontendServiceQuerySuggestionsBlockListApi` | `xAmzTargetAwsKendraFrontendServiceQuerySuggestionsBlockListApiSchema` | `src/models/xamz-target-aws-kendra-frontend-service-query-suggestions-block-list-api.ts` |

### deleteQuerySuggestionsBlockList

- **Signature**: `deleteQuerySuggestionsBlockList(request: QuerySuggestionsBlockList.DeleteQuerySuggestionsBlockListRequestParams, options?: RequestOptions): ApiPromise<undefined, QuerySuggestionsBlockList.DeleteQuerySuggestionsBlockListError>`
- **Wire**: `POST /#DeleteQuerySuggestionsBlockList`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKendraError` with `kind: "api"`, an instance of `QuerySuggestionsBlockList.DeleteQuerySuggestionsBlockListError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `QuerySuggestionsBlockList.DeleteQuerySuggestionsBlockListRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteQuerySuggestionsBlockList` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteQuerySuggestionsBlockList` | `xAmzTargetDeleteQuerySuggestionsBlockListSchema` | `src/models/xamz-target-delete-query-suggestions-block-list.ts` |

### describeQuerySuggestionsBlockList

- **Signature**: `describeQuerySuggestionsBlockList(request: QuerySuggestionsBlockList.DescribeQuerySuggestionsBlockListRequestParams, options?: RequestOptions): ApiPromise<undefined, QuerySuggestionsBlockList.DescribeQuerySuggestionsBlockListError>`
- **Wire**: `POST /#DescribeQuerySuggestionsBlockList`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKendraError` with `kind: "api"`, an instance of `QuerySuggestionsBlockList.DescribeQuerySuggestionsBlockListError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `QuerySuggestionsBlockList.DescribeQuerySuggestionsBlockListRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeQuerySuggestionsBlockList` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeQuerySuggestionsBlockList` | `xAmzTargetDescribeQuerySuggestionsBlockListSchema` | `src/models/xamz-target-describe-query-suggestions-block-list.ts` |

### listQuerySuggestionsBlockLists

- **Signature**: `listQuerySuggestionsBlockLists(request: QuerySuggestionsBlockList.ListQuerySuggestionsBlockListsRequestParams, options?: RequestOptions): ApiPromise<undefined, QuerySuggestionsBlockList.ListQuerySuggestionsBlockListsError>`
- **Wire**: `POST /#ListQuerySuggestionsBlockLists`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKendraError` with `kind: "api"`, an instance of `QuerySuggestionsBlockList.ListQuerySuggestionsBlockListsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `QuerySuggestionsBlockList.ListQuerySuggestionsBlockListsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListQuerySuggestionsBlockLists` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListQuerySuggestionsBlockLists` | `xAmzTargetListQuerySuggestionsBlockListsSchema` | `src/models/xamz-target-list-query-suggestions-block-lists.ts` |

### updateQuerySuggestionsBlockList

- **Signature**: `updateQuerySuggestionsBlockList(request: QuerySuggestionsBlockList.UpdateQuerySuggestionsBlockListRequestParams, options?: RequestOptions): ApiPromise<undefined, QuerySuggestionsBlockList.UpdateQuerySuggestionsBlockListError>`
- **Wire**: `POST /#UpdateQuerySuggestionsBlockList`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKendraError` with `kind: "api"`, an instance of `QuerySuggestionsBlockList.UpdateQuerySuggestionsBlockListError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `QuerySuggestionsBlockList.UpdateQuerySuggestionsBlockListRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateQuerySuggestionsBlockList` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateQuerySuggestionsBlockList` | `xAmzTargetUpdateQuerySuggestionsBlockListSchema` | `src/models/xamz-target-update-query-suggestions-block-list.ts` |

