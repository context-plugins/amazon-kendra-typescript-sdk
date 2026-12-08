<!-- Generated file — do not edit; regenerated with the SDK. -->

# Thesaurus — operations

Accessor: `client.thesaurus` · Source: `src/resources/thesaurus.ts` · 5 operations · Request and error types: namespace `Thesaurus`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-kendra`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createThesaurus

- **Signature**: `createThesaurus(request: Thesaurus.CreateThesaurusRequestParams, options?: RequestOptions): ApiPromise<undefined, Thesaurus.CreateThesaurusError>`
- **Wire**: `POST /#CreateThesaurus`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKendraError` with `kind: "api"`, an instance of `Thesaurus.CreateThesaurusError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error402"` [402] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Thesaurus.CreateThesaurusRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsKendraFrontendServiceThesaurusApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsKendraFrontendServiceThesaurusApi` | `xAmzTargetAwsKendraFrontendServiceThesaurusApiSchema` | `src/models/xamz-target-aws-kendra-frontend-service-thesaurus-api.ts` |

### deleteThesaurus

- **Signature**: `deleteThesaurus(request: Thesaurus.DeleteThesaurusRequestParams, options?: RequestOptions): ApiPromise<undefined, Thesaurus.DeleteThesaurusError>`
- **Wire**: `POST /#DeleteThesaurus`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKendraError` with `kind: "api"`, an instance of `Thesaurus.DeleteThesaurusError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Thesaurus.DeleteThesaurusRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteThesaurus` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteThesaurus` | `xAmzTargetDeleteThesaurusSchema` | `src/models/xamz-target-delete-thesaurus.ts` |

### describeThesaurus

- **Signature**: `describeThesaurus(request: Thesaurus.DescribeThesaurusRequestParams, options?: RequestOptions): ApiPromise<undefined, Thesaurus.DescribeThesaurusError>`
- **Wire**: `POST /#DescribeThesaurus`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKendraError` with `kind: "api"`, an instance of `Thesaurus.DescribeThesaurusError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Thesaurus.DescribeThesaurusRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeThesaurus` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeThesaurus` | `xAmzTargetDescribeThesaurusSchema` | `src/models/xamz-target-describe-thesaurus.ts` |

### listThesauri2

- **Signature**: `listThesauri2(request: Thesaurus.ListThesauri2Request, options?: RequestOptions): ApiPromise<undefined, Thesaurus.ListThesauri2Error>`
- **Wire**: `POST /#ListThesauri`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKendraError` with `kind: "api"`, an instance of `Thesaurus.ListThesauri2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Thesaurus.ListThesauri2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListThesauri` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListThesauri` | `xAmzTargetListThesauriSchema` | `src/models/xamz-target-list-thesauri.ts` |

### updateThesaurus

- **Signature**: `updateThesaurus(request: Thesaurus.UpdateThesaurusRequestParams, options?: RequestOptions): ApiPromise<undefined, Thesaurus.UpdateThesaurusError>`
- **Wire**: `POST /#UpdateThesaurus`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKendraError` with `kind: "api"`, an instance of `Thesaurus.UpdateThesaurusError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Thesaurus.UpdateThesaurusRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateThesaurus` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateThesaurus` | `xAmzTargetUpdateThesaurusSchema` | `src/models/xamz-target-update-thesaurus.ts` |

