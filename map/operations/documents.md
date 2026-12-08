<!-- Generated file — do not edit; regenerated with the SDK. -->

# Documents — operations

Accessor: `client.documents` · Source: `src/resources/documents.ts` · 3 operations · Request and error types: namespace `Documents`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-kendra`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### batchDeleteDocument

- **Signature**: `batchDeleteDocument(request: Documents.BatchDeleteDocumentRequestParams, options?: RequestOptions): ApiPromise<undefined, Documents.BatchDeleteDocumentError>`
- **Wire**: `POST /#BatchDeleteDocument`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKendraError` with `kind: "api"`, an instance of `Documents.BatchDeleteDocumentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Documents.BatchDeleteDocumentRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsKendraFrontendServiceDocumentsApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsKendraFrontendServiceDocumentsApi` | `xAmzTargetAwsKendraFrontendServiceDocumentsApiSchema` | `src/models/xamz-target-aws-kendra-frontend-service-documents-api.ts` |

### batchGetDocumentStatus

- **Signature**: `batchGetDocumentStatus(request: Documents.BatchGetDocumentStatusRequestParams, options?: RequestOptions): ApiPromise<undefined, Documents.BatchGetDocumentStatusError>`
- **Wire**: `POST /#BatchGetDocumentStatus`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKendraError` with `kind: "api"`, an instance of `Documents.BatchGetDocumentStatusError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Documents.BatchGetDocumentStatusRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetBatchGetDocumentStatus` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetBatchGetDocumentStatus` | `xAmzTargetBatchGetDocumentStatusSchema` | `src/models/xamz-target-batch-get-document-status.ts` |

### batchPutDocument

- **Signature**: `batchPutDocument(request: Documents.BatchPutDocumentRequestParams, options?: RequestOptions): ApiPromise<undefined, Documents.BatchPutDocumentError>`
- **Wire**: `POST /#BatchPutDocument`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKendraError` with `kind: "api"`, an instance of `Documents.BatchPutDocumentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error402"` [402] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Documents.BatchPutDocumentRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetBatchPutDocument` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetBatchPutDocument` | `xAmzTargetBatchPutDocumentSchema` | `src/models/xamz-target-batch-put-document.ts` |

