<!-- Generated file — do not edit; regenerated with the SDK. -->

# PrincipalMapping — operations

Accessor: `client.principalMapping` · Source: `src/resources/principal-mapping.ts` · 3 operations · Request and error types: namespace `PrincipalMapping`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-kendra`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deletePrincipalMapping

- **Signature**: `deletePrincipalMapping(request: PrincipalMapping.DeletePrincipalMappingRequestParams, options?: RequestOptions): ApiPromise<undefined, PrincipalMapping.DeletePrincipalMappingError>`
- **Wire**: `POST /#DeletePrincipalMapping`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKendraError` with `kind: "api"`, an instance of `PrincipalMapping.DeletePrincipalMappingError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `PrincipalMapping.DeletePrincipalMappingRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsKendraFrontendServicePrincipalMappingApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsKendraFrontendServicePrincipalMappingApi` | `xAmzTargetAwsKendraFrontendServicePrincipalMappingApiSchema` | `src/models/xamz-target-aws-kendra-frontend-service-principal-mapping-api.ts` |

### describePrincipalMapping

- **Signature**: `describePrincipalMapping(request: PrincipalMapping.DescribePrincipalMappingRequestParams, options?: RequestOptions): ApiPromise<undefined, PrincipalMapping.DescribePrincipalMappingError>`
- **Wire**: `POST /#DescribePrincipalMapping`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKendraError` with `kind: "api"`, an instance of `PrincipalMapping.DescribePrincipalMappingError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `PrincipalMapping.DescribePrincipalMappingRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribePrincipalMapping` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribePrincipalMapping` | `xAmzTargetDescribePrincipalMappingSchema` | `src/models/xamz-target-describe-principal-mapping.ts` |

### putPrincipalMapping

- **Signature**: `putPrincipalMapping(request: PrincipalMapping.PutPrincipalMappingRequestParams, options?: RequestOptions): ApiPromise<undefined, PrincipalMapping.PutPrincipalMappingError>`
- **Wire**: `POST /#PutPrincipalMapping`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKendraError` with `kind: "api"`, an instance of `PrincipalMapping.PutPrincipalMappingError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error402"` [402] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `PrincipalMapping.PutPrincipalMappingRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutPrincipalMapping` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutPrincipalMapping` | `xAmzTargetPutPrincipalMappingSchema` | `src/models/xamz-target-put-principal-mapping.ts` |

