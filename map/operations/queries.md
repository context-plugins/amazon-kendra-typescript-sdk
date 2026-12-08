<!-- Generated file — do not edit; regenerated with the SDK. -->

# Queries — operations

Accessor: `client.queries` · Source: `src/resources/queries.ts` · 2 operations · Request and error types: namespace `Queries`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-kendra`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### query2

- **Signature**: `query2(request: Queries.Query2Request, options?: RequestOptions): ApiPromise<undefined, Queries.Query2Error>`
- **Wire**: `POST /#Query`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKendraError` with `kind: "api"`, an instance of `Queries.Query2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error402"` [402] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Queries.Query2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetQuery` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetQuery` | `xAmzTargetQuerySchema` | `src/models/xamz-target-query.ts` |

### retrieve2

- **Signature**: `retrieve2(request: Queries.Retrieve2Request, options?: RequestOptions): ApiPromise<undefined, Queries.Retrieve2Error>`
- **Wire**: `POST /#Retrieve`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKendraError` with `kind: "api"`, an instance of `Queries.Retrieve2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error402"` [402] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Queries.Retrieve2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetRetrieve` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetRetrieve` | `xAmzTargetRetrieveSchema` | `src/models/xamz-target-retrieve.ts` |

