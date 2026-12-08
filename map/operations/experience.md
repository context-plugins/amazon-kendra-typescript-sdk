<!-- Generated file — do not edit; regenerated with the SDK. -->

# Experience — operations

Accessor: `client.experience` · Source: `src/resources/experience.ts` · 5 operations · Request and error types: namespace `Experience`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-kendra`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createExperience

- **Signature**: `createExperience(request: Experience.CreateExperienceRequestParams, options?: RequestOptions): ApiPromise<undefined, Experience.CreateExperienceError>`
- **Wire**: `POST /#CreateExperience`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKendraError` with `kind: "api"`, an instance of `Experience.CreateExperienceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error402"` [402] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Experience.CreateExperienceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsKendraFrontendServiceExperienceApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsKendraFrontendServiceExperienceApi` | `xAmzTargetAwsKendraFrontendServiceExperienceApiSchema` | `src/models/xamz-target-aws-kendra-frontend-service-experience-api.ts` |

### deleteExperience

- **Signature**: `deleteExperience(request: Experience.DeleteExperienceRequestParams, options?: RequestOptions): ApiPromise<undefined, Experience.DeleteExperienceError>`
- **Wire**: `POST /#DeleteExperience`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKendraError` with `kind: "api"`, an instance of `Experience.DeleteExperienceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Experience.DeleteExperienceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteExperience` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteExperience` | `xAmzTargetDeleteExperienceSchema` | `src/models/xamz-target-delete-experience.ts` |

### describeExperience

- **Signature**: `describeExperience(request: Experience.DescribeExperienceRequestParams, options?: RequestOptions): ApiPromise<undefined, Experience.DescribeExperienceError>`
- **Wire**: `POST /#DescribeExperience`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKendraError` with `kind: "api"`, an instance of `Experience.DescribeExperienceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Experience.DescribeExperienceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeExperience` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeExperience` | `xAmzTargetDescribeExperienceSchema` | `src/models/xamz-target-describe-experience.ts` |

### listExperiences

- **Signature**: `listExperiences(request: Experience.ListExperiencesRequestParams, options?: RequestOptions): ApiPromise<undefined, Experience.ListExperiencesError>`
- **Wire**: `POST /#ListExperiences`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKendraError` with `kind: "api"`, an instance of `Experience.ListExperiencesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Experience.ListExperiencesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListExperiences` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListExperiences` | `xAmzTargetListExperiencesSchema` | `src/models/xamz-target-list-experiences.ts` |

### updateExperience

- **Signature**: `updateExperience(request: Experience.UpdateExperienceRequestParams, options?: RequestOptions): ApiPromise<undefined, Experience.UpdateExperienceError>`
- **Wire**: `POST /#UpdateExperience`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKendraError` with `kind: "api"`, an instance of `Experience.UpdateExperienceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Experience.UpdateExperienceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateExperience` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateExperience` | `xAmzTargetUpdateExperienceSchema` | `src/models/xamz-target-update-experience.ts` |

