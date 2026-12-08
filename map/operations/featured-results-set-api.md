<!-- Generated file — do not edit; regenerated with the SDK. -->

# FeaturedResultsSetApi — operations

Accessor: `client.featuredResultsSetApi` · Source: `src/resources/featured-results-set-api.ts` · 5 operations · Request and error types: namespace `FeaturedResultsSetApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-kendra`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### batchDeleteFeaturedResultsSet

- **Signature**: `batchDeleteFeaturedResultsSet(request: FeaturedResultsSetApi.BatchDeleteFeaturedResultsSetRequestParams, options?: RequestOptions): ApiPromise<undefined, FeaturedResultsSetApi.BatchDeleteFeaturedResultsSetApiError>`
- **Wire**: `POST /#BatchDeleteFeaturedResultsSet`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKendraError` with `kind: "api"`, an instance of `FeaturedResultsSetApi.BatchDeleteFeaturedResultsSetApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `FeaturedResultsSetApi.BatchDeleteFeaturedResultsSetRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsKendraFrontendServiceFeaturedResultsSetApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsKendraFrontendServiceFeaturedResultsSetApi` | `xAmzTargetAwsKendraFrontendServiceFeaturedResultsSetApiSchema` | `src/models/xamz-target-aws-kendra-frontend-service-featured-results-set-api.ts` |

### createFeaturedResultsSet

- **Signature**: `createFeaturedResultsSet(request: FeaturedResultsSetApi.CreateFeaturedResultsSetRequestParams, options?: RequestOptions): ApiPromise<undefined, FeaturedResultsSetApi.CreateFeaturedResultsSetError>`
- **Wire**: `POST /#CreateFeaturedResultsSet`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKendraError` with `kind: "api"`, an instance of `FeaturedResultsSetApi.CreateFeaturedResultsSetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `FeaturedResultsSetApi.CreateFeaturedResultsSetRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateFeaturedResultsSet` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateFeaturedResultsSet` | `xAmzTargetCreateFeaturedResultsSetSchema` | `src/models/xamz-target-create-featured-results-set.ts` |

### describeFeaturedResultsSet

- **Signature**: `describeFeaturedResultsSet(request: FeaturedResultsSetApi.DescribeFeaturedResultsSetRequestParams, options?: RequestOptions): ApiPromise<undefined, FeaturedResultsSetApi.DescribeFeaturedResultsSetError>`
- **Wire**: `POST /#DescribeFeaturedResultsSet`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKendraError` with `kind: "api"`, an instance of `FeaturedResultsSetApi.DescribeFeaturedResultsSetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `FeaturedResultsSetApi.DescribeFeaturedResultsSetRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeFeaturedResultsSet` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeFeaturedResultsSet` | `xAmzTargetDescribeFeaturedResultsSetSchema` | `src/models/xamz-target-describe-featured-results-set.ts` |

### listFeaturedResultsSets

- **Signature**: `listFeaturedResultsSets(request: FeaturedResultsSetApi.ListFeaturedResultsSetsRequestParams, options?: RequestOptions): ApiPromise<undefined, FeaturedResultsSetApi.ListFeaturedResultsSetsError>`
- **Wire**: `POST /#ListFeaturedResultsSets`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKendraError` with `kind: "api"`, an instance of `FeaturedResultsSetApi.ListFeaturedResultsSetsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `FeaturedResultsSetApi.ListFeaturedResultsSetsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListFeaturedResultsSets` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListFeaturedResultsSets` | `xAmzTargetListFeaturedResultsSetsSchema` | `src/models/xamz-target-list-featured-results-sets.ts` |

### updateFeaturedResultsSet

- **Signature**: `updateFeaturedResultsSet(request: FeaturedResultsSetApi.UpdateFeaturedResultsSetRequestParams, options?: RequestOptions): ApiPromise<undefined, FeaturedResultsSetApi.UpdateFeaturedResultsSetError>`
- **Wire**: `POST /#UpdateFeaturedResultsSet`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKendraError` with `kind: "api"`, an instance of `FeaturedResultsSetApi.UpdateFeaturedResultsSetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `FeaturedResultsSetApi.UpdateFeaturedResultsSetRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateFeaturedResultsSet` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateFeaturedResultsSet` | `xAmzTargetUpdateFeaturedResultsSetSchema` | `src/models/xamz-target-update-featured-results-set.ts` |

