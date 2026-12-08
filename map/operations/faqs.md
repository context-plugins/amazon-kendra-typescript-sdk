<!-- Generated file — do not edit; regenerated with the SDK. -->

# Faqs — operations

Accessor: `client.faqs` · Source: `src/resources/faqs.ts` · 4 operations · Request and error types: namespace `Faqs`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-kendra`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createFaq

- **Signature**: `createFaq(request: Faqs.CreateFaqRequestParams, options?: RequestOptions): ApiPromise<undefined, Faqs.CreateFaqError>`
- **Wire**: `POST /#CreateFaq`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKendraError` with `kind: "api"`, an instance of `Faqs.CreateFaqError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error402"` [402] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Faqs.CreateFaqRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsKendraFrontendServiceFaqsApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsKendraFrontendServiceFaqsApi` | `xAmzTargetAwsKendraFrontendServiceFaqsApiSchema` | `src/models/xamz-target-aws-kendra-frontend-service-faqs-api.ts` |

### deleteFaq

- **Signature**: `deleteFaq(request: Faqs.DeleteFaqRequestParams, options?: RequestOptions): ApiPromise<undefined, Faqs.DeleteFaqError>`
- **Wire**: `POST /#DeleteFaq`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKendraError` with `kind: "api"`, an instance of `Faqs.DeleteFaqError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Faqs.DeleteFaqRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteFaq` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteFaq` | `xAmzTargetDeleteFaqSchema` | `src/models/xamz-target-delete-faq.ts` |

### describeFaq

- **Signature**: `describeFaq(request: Faqs.DescribeFaqRequestParams, options?: RequestOptions): ApiPromise<undefined, Faqs.DescribeFaqError>`
- **Wire**: `POST /#DescribeFaq`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKendraError` with `kind: "api"`, an instance of `Faqs.DescribeFaqError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Faqs.DescribeFaqRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeFaq` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeFaq` | `xAmzTargetDescribeFaqSchema` | `src/models/xamz-target-describe-faq.ts` |

### listFaqs

- **Signature**: `listFaqs(request: Faqs.ListFaqsRequestParams, options?: RequestOptions): ApiPromise<undefined, Faqs.ListFaqsError>`
- **Wire**: `POST /#ListFaqs`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKendraError` with `kind: "api"`, an instance of `Faqs.ListFaqsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Faqs.ListFaqsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListFaqs` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListFaqs` | `xAmzTargetListFaqsSchema` | `src/models/xamz-target-list-faqs.ts` |

