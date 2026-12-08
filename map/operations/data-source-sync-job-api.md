<!-- Generated file — do not edit; regenerated with the SDK. -->

# DataSourceSyncJobApi — operations

Accessor: `client.dataSourceSyncJobApi` · Source: `src/resources/data-source-sync-job-api.ts` · 3 operations · Request and error types: namespace `DataSourceSyncJobApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-kendra`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### listDataSourceSyncJobs

- **Signature**: `listDataSourceSyncJobs(request: DataSourceSyncJobApi.ListDataSourceSyncJobsRequestParams, options?: RequestOptions): ApiPromise<undefined, DataSourceSyncJobApi.ListDataSourceSyncJobsError>`
- **Wire**: `POST /#ListDataSourceSyncJobs`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKendraError` with `kind: "api"`, an instance of `DataSourceSyncJobApi.ListDataSourceSyncJobsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DataSourceSyncJobApi.ListDataSourceSyncJobsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsKendraFrontendServiceDataSourceSyncJobApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsKendraFrontendServiceDataSourceSyncJobApi` | `xAmzTargetAwsKendraFrontendServiceDataSourceSyncJobApiSchema` | `src/models/xamz-target-aws-kendra-frontend-service-data-source-sync-job-api.ts` |

### startDataSourceSyncJob

- **Signature**: `startDataSourceSyncJob(request: DataSourceSyncJobApi.StartDataSourceSyncJobRequestParams, options?: RequestOptions): ApiPromise<undefined, DataSourceSyncJobApi.StartDataSourceSyncJobError>`
- **Wire**: `POST /#StartDataSourceSyncJob`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKendraError` with `kind: "api"`, an instance of `DataSourceSyncJobApi.StartDataSourceSyncJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DataSourceSyncJobApi.StartDataSourceSyncJobRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStartDataSourceSyncJob` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStartDataSourceSyncJob` | `xAmzTargetStartDataSourceSyncJobSchema` | `src/models/xamz-target-start-data-source-sync-job.ts` |

### stopDataSourceSyncJob

- **Signature**: `stopDataSourceSyncJob(request: DataSourceSyncJobApi.StopDataSourceSyncJobRequestParams, options?: RequestOptions): ApiPromise<undefined, DataSourceSyncJobApi.StopDataSourceSyncJobError>`
- **Wire**: `POST /#StopDataSourceSyncJob`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKendraError` with `kind: "api"`, an instance of `DataSourceSyncJobApi.StopDataSourceSyncJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DataSourceSyncJobApi.StopDataSourceSyncJobRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStopDataSourceSyncJob` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStopDataSourceSyncJob` | `xAmzTargetStopDataSourceSyncJobSchema` | `src/models/xamz-target-stop-data-source-sync-job.ts` |

