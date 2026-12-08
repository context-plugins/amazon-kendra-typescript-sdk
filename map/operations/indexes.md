<!-- Generated file — do not edit; regenerated with the SDK. -->

# Indexes — operations

Accessor: `client.indexes` · Source: `src/resources/indexes.ts` · 4 operations · Request and error types: namespace `Indexes`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-kendra`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createIndex

- **Signature**: `createIndex(request: Indexes.CreateIndexRequestParams, options?: RequestOptions): ApiPromise<undefined, Indexes.CreateIndexError>`
- **Wire**: `POST /#CreateIndex`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKendraError` with `kind: "api"`, an instance of `Indexes.CreateIndexError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error402"` [402] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Indexes.CreateIndexRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsKendraFrontendServiceIndexesApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsKendraFrontendServiceIndexesApi` | `xAmzTargetAwsKendraFrontendServiceIndexesApiSchema` | `src/models/xamz-target-aws-kendra-frontend-service-indexes-api.ts` |

### deleteIndex

- **Signature**: `deleteIndex(request: Indexes.DeleteIndexRequestParams, options?: RequestOptions): ApiPromise<undefined, Indexes.DeleteIndexError>`
- **Wire**: `POST /#DeleteIndex`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKendraError` with `kind: "api"`, an instance of `Indexes.DeleteIndexError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Indexes.DeleteIndexRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteIndex` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteIndex` | `xAmzTargetDeleteIndexSchema` | `src/models/xamz-target-delete-index.ts` |

### describeIndex

- **Signature**: `describeIndex(request: Indexes.DescribeIndexRequestParams, options?: RequestOptions): ApiPromise<undefined, Indexes.DescribeIndexError>`
- **Wire**: `POST /#DescribeIndex`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKendraError` with `kind: "api"`, an instance of `Indexes.DescribeIndexError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Indexes.DescribeIndexRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeIndex` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeIndex` | `xAmzTargetDescribeIndexSchema` | `src/models/xamz-target-describe-index.ts` |

### updateIndex

- **Signature**: `updateIndex(request: Indexes.UpdateIndexRequestParams, options?: RequestOptions): ApiPromise<undefined, Indexes.UpdateIndexError>`
- **Wire**: `POST /#UpdateIndex`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKendraError` with `kind: "api"`, an instance of `Indexes.UpdateIndexError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error402"` [402] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Indexes.UpdateIndexRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateIndex` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateIndex` | `xAmzTargetUpdateIndexSchema` | `src/models/xamz-target-update-index.ts` |

