<!-- Generated file — do not edit; regenerated with the SDK. -->

# DataSources — operations

Accessor: `client.dataSources` · Source: `src/resources/data-sources.ts` · 7 operations · Request and error types: namespace `DataSources`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-kendra`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createDataSource

- **Signature**: `createDataSource(request: DataSources.CreateDataSourceRequestParams, options?: RequestOptions): ApiPromise<undefined, DataSources.CreateDataSourceError>`
- **Wire**: `POST /#CreateDataSource`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKendraError` with `kind: "api"`, an instance of `DataSources.CreateDataSourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error402"` [402] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DataSources.CreateDataSourceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsKendraFrontendServiceDataSourcesApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsKendraFrontendServiceDataSourcesApi` | `xAmzTargetAwsKendraFrontendServiceDataSourcesApiSchema` | `src/models/xamz-target-aws-kendra-frontend-service-data-sources-api.ts` |

### deleteDataSource

- **Signature**: `deleteDataSource(request: DataSources.DeleteDataSourceRequestParams, options?: RequestOptions): ApiPromise<undefined, DataSources.DeleteDataSourceError>`
- **Wire**: `POST /#DeleteDataSource`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKendraError` with `kind: "api"`, an instance of `DataSources.DeleteDataSourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DataSources.DeleteDataSourceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteDataSource` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteDataSource` | `xAmzTargetDeleteDataSourceSchema` | `src/models/xamz-target-delete-data-source.ts` |

### describeDataSource

- **Signature**: `describeDataSource(request: DataSources.DescribeDataSourceRequestParams, options?: RequestOptions): ApiPromise<undefined, DataSources.DescribeDataSourceError>`
- **Wire**: `POST /#DescribeDataSource`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKendraError` with `kind: "api"`, an instance of `DataSources.DescribeDataSourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DataSources.DescribeDataSourceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeDataSource` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeDataSource` | `xAmzTargetDescribeDataSourceSchema` | `src/models/xamz-target-describe-data-source.ts` |

### listDataSourceSyncJobs2

- **Signature**: `listDataSourceSyncJobs2(request: DataSources.ListDataSourceSyncJobs2Request, options?: RequestOptions): ApiPromise<undefined, DataSources.ListDataSourceSyncJobs2Error>`
- **Wire**: `POST /#ListDataSourceSyncJobs`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKendraError` with `kind: "api"`, an instance of `DataSources.ListDataSourceSyncJobs2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DataSources.ListDataSourceSyncJobs2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListDataSourceSyncJobs` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListDataSourceSyncJobs` | `xAmzTargetListDataSourceSyncJobsSchema` | `src/models/xamz-target-list-data-source-sync-jobs.ts` |

### listDataSources

- **Signature**: `listDataSources(request: DataSources.ListDataSourcesRequestParams, options?: RequestOptions): ApiPromise<undefined, DataSources.ListDataSourcesError>`
- **Wire**: `POST /#ListDataSources`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKendraError` with `kind: "api"`, an instance of `DataSources.ListDataSourcesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DataSources.ListDataSourcesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListDataSources` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListDataSources` | `xAmzTargetListDataSourcesSchema` | `src/models/xamz-target-list-data-sources.ts` |

### startDataSourceSyncJob2

- **Signature**: `startDataSourceSyncJob2(request: DataSources.StartDataSourceSyncJob2Request, options?: RequestOptions): ApiPromise<undefined, DataSources.StartDataSourceSyncJob2Error>`
- **Wire**: `POST /#StartDataSourceSyncJob`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKendraError` with `kind: "api"`, an instance of `DataSources.StartDataSourceSyncJob2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DataSources.StartDataSourceSyncJob2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStartDataSourceSyncJob` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStartDataSourceSyncJob` | `xAmzTargetStartDataSourceSyncJobSchema` | `src/models/xamz-target-start-data-source-sync-job.ts` |

### updateDataSource

- **Signature**: `updateDataSource(request: DataSources.UpdateDataSourceRequestParams, options?: RequestOptions): ApiPromise<undefined, DataSources.UpdateDataSourceError>`
- **Wire**: `POST /#UpdateDataSource`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKendraError` with `kind: "api"`, an instance of `DataSources.UpdateDataSourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DataSources.UpdateDataSourceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateDataSource` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateDataSource` | `xAmzTargetUpdateDataSourceSchema` | `src/models/xamz-target-update-data-source.ts` |

