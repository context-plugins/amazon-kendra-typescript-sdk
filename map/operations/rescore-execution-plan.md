<!-- Generated file — do not edit; regenerated with the SDK. -->

# RescoreExecutionPlan — operations

Accessor: `client.rescoreExecutionPlan` · Source: `src/resources/rescore-execution-plan.ts` · 5 operations · Request and error types: namespace `RescoreExecutionPlan`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-kendra`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createRescoreExecutionPlan

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createRescoreExecutionPlan(request: RescoreExecutionPlan.CreateRescoreExecutionPlanRequestParams, options?: RequestOptions): ApiPromise<undefined, RescoreExecutionPlan.CreateRescoreExecutionPlanError>`
- **Wire**: `POST /#CreateRescoreExecutionPlan`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKendraError` with `kind: "api"`, an instance of `RescoreExecutionPlan.CreateRescoreExecutionPlanError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error402"` [402] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RescoreExecutionPlan.CreateRescoreExecutionPlanRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsKendraFrontendServiceRescoreExecutionPlanApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsKendraFrontendServiceRescoreExecutionPlanApi` | `xAmzTargetAwsKendraFrontendServiceRescoreExecutionPlanApiSchema` | `src/models/xamz-target-aws-kendra-frontend-service-rescore-execution-plan-api.ts` |

### deleteRescoreExecutionPlan

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteRescoreExecutionPlan(request: RescoreExecutionPlan.DeleteRescoreExecutionPlanRequestParams, options?: RequestOptions): ApiPromise<undefined, RescoreExecutionPlan.DeleteRescoreExecutionPlanError>`
- **Wire**: `POST /#DeleteRescoreExecutionPlan`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKendraError` with `kind: "api"`, an instance of `RescoreExecutionPlan.DeleteRescoreExecutionPlanError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RescoreExecutionPlan.DeleteRescoreExecutionPlanRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteRescoreExecutionPlan` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteRescoreExecutionPlan` | `xAmzTargetDeleteRescoreExecutionPlanSchema` | `src/models/xamz-target-delete-rescore-execution-plan.ts` |

### describeRescoreExecutionPlan

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeRescoreExecutionPlan(request: RescoreExecutionPlan.DescribeRescoreExecutionPlanRequestParams, options?: RequestOptions): ApiPromise<undefined, RescoreExecutionPlan.DescribeRescoreExecutionPlanError>`
- **Wire**: `POST /#DescribeRescoreExecutionPlan`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKendraError` with `kind: "api"`, an instance of `RescoreExecutionPlan.DescribeRescoreExecutionPlanError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RescoreExecutionPlan.DescribeRescoreExecutionPlanRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeRescoreExecutionPlan` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeRescoreExecutionPlan` | `xAmzTargetDescribeRescoreExecutionPlanSchema` | `src/models/xamz-target-describe-rescore-execution-plan.ts` |

### listRescoreExecutionPlans

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listRescoreExecutionPlans(request: RescoreExecutionPlan.ListRescoreExecutionPlansRequestParams, options?: RequestOptions): ApiPromise<undefined, RescoreExecutionPlan.ListRescoreExecutionPlansError>`
- **Wire**: `POST /#ListRescoreExecutionPlans`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKendraError` with `kind: "api"`, an instance of `RescoreExecutionPlan.ListRescoreExecutionPlansError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RescoreExecutionPlan.ListRescoreExecutionPlansRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListRescoreExecutionPlans` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListRescoreExecutionPlans` | `xAmzTargetListRescoreExecutionPlansSchema` | `src/models/xamz-target-list-rescore-execution-plans.ts` |

### updateRescoreExecutionPlan

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateRescoreExecutionPlan(request: RescoreExecutionPlan.UpdateRescoreExecutionPlanRequestParams, options?: RequestOptions): ApiPromise<undefined, RescoreExecutionPlan.UpdateRescoreExecutionPlanError>`
- **Wire**: `POST /#UpdateRescoreExecutionPlan`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKendraError` with `kind: "api"`, an instance of `RescoreExecutionPlan.UpdateRescoreExecutionPlanError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error402"` [402] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RescoreExecutionPlan.UpdateRescoreExecutionPlanRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateRescoreExecutionPlan` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateRescoreExecutionPlan` | `xAmzTargetUpdateRescoreExecutionPlanSchema` | `src/models/xamz-target-update-rescore-execution-plan.ts` |

