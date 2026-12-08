<!-- Generated file — do not edit; regenerated with the SDK. -->

# Operations — operations

Accessor: `client.operations` · Source: `src/resources/operations.ts` · 21 operations · Request and error types: namespace `Operations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-kendra`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### associateEntitiesToExperience

- **Signature**: `associateEntitiesToExperience(request: Operations.AssociateEntitiesToExperienceRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.AssociateEntitiesToExperienceError>`
- **Wire**: `POST /#AssociateEntitiesToExperience`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKendraError` with `kind: "api"`, an instance of `Operations.AssociateEntitiesToExperienceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.AssociateEntitiesToExperienceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAssociateEntitiesToExperience` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAssociateEntitiesToExperience` | `xAmzTargetAssociateEntitiesToExperienceSchema` | `src/models/xamz-target-associate-entities-to-experience.ts` |

### associatePersonasToEntities

- **Signature**: `associatePersonasToEntities(request: Operations.AssociatePersonasToEntitiesRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.AssociatePersonasToEntitiesError>`
- **Wire**: `POST /#AssociatePersonasToEntities`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKendraError` with `kind: "api"`, an instance of `Operations.AssociatePersonasToEntitiesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.AssociatePersonasToEntitiesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAssociatePersonasToEntities` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAssociatePersonasToEntities` | `xAmzTargetAssociatePersonasToEntitiesSchema` | `src/models/xamz-target-associate-personas-to-entities.ts` |

### batchGetDocumentStatus2

- **Signature**: `batchGetDocumentStatus2(request: Operations.BatchGetDocumentStatus2Request, options?: RequestOptions): ApiPromise<undefined, Operations.BatchGetDocumentStatus2Error>`
- **Wire**: `POST /#BatchGetDocumentStatus`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKendraError` with `kind: "api"`, an instance of `Operations.BatchGetDocumentStatus2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.BatchGetDocumentStatus2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetBatchGetDocumentStatus` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetBatchGetDocumentStatus` | `xAmzTargetBatchGetDocumentStatusSchema` | `src/models/xamz-target-batch-get-document-status.ts` |

### clearQuerySuggestions

- **Signature**: `clearQuerySuggestions(request: Operations.ClearQuerySuggestionsRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ClearQuerySuggestionsError>`
- **Wire**: `POST /#ClearQuerySuggestions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKendraError` with `kind: "api"`, an instance of `Operations.ClearQuerySuggestionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ClearQuerySuggestionsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsKendraFrontendServiceOperationsApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsKendraFrontendServiceOperationsApi` | `xAmzTargetAwsKendraFrontendServiceOperationsApiSchema` | `src/models/xamz-target-aws-kendra-frontend-service-operations-api.ts` |

### describeQuerySuggestionsConfig

- **Signature**: `describeQuerySuggestionsConfig(request: Operations.DescribeQuerySuggestionsConfigRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.DescribeQuerySuggestionsConfigError>`
- **Wire**: `POST /#DescribeQuerySuggestionsConfig`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKendraError` with `kind: "api"`, an instance of `Operations.DescribeQuerySuggestionsConfigError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DescribeQuerySuggestionsConfigRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeQuerySuggestionsConfig` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeQuerySuggestionsConfig` | `xAmzTargetDescribeQuerySuggestionsConfigSchema` | `src/models/xamz-target-describe-query-suggestions-config.ts` |

### disassociateEntitiesFromExperience

- **Signature**: `disassociateEntitiesFromExperience(request: Operations.DisassociateEntitiesFromExperienceRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.DisassociateEntitiesFromExperienceError>`
- **Wire**: `POST /#DisassociateEntitiesFromExperience`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKendraError` with `kind: "api"`, an instance of `Operations.DisassociateEntitiesFromExperienceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DisassociateEntitiesFromExperienceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDisassociateEntitiesFromExperience` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDisassociateEntitiesFromExperience` | `xAmzTargetDisassociateEntitiesFromExperienceSchema` | `src/models/xamz-target-disassociate-entities-from-experience.ts` |

### disassociatePersonasFromEntities

- **Signature**: `disassociatePersonasFromEntities(request: Operations.DisassociatePersonasFromEntitiesRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.DisassociatePersonasFromEntitiesError>`
- **Wire**: `POST /#DisassociatePersonasFromEntities`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKendraError` with `kind: "api"`, an instance of `Operations.DisassociatePersonasFromEntitiesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DisassociatePersonasFromEntitiesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDisassociatePersonasFromEntities` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDisassociatePersonasFromEntities` | `xAmzTargetDisassociatePersonasFromEntitiesSchema` | `src/models/xamz-target-disassociate-personas-from-entities.ts` |

### getSnapshots

- **Signature**: `getSnapshots(request: Operations.GetSnapshotsRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.GetSnapshotsError>`
- **Wire**: `POST /#GetSnapshots`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKendraError` with `kind: "api"`, an instance of `Operations.GetSnapshotsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetSnapshotsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetSnapshots` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetSnapshots` | `xAmzTargetGetSnapshotsSchema` | `src/models/xamz-target-get-snapshots.ts` |

### listEntityPersonas

- **Signature**: `listEntityPersonas(request: Operations.ListEntityPersonasRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListEntityPersonasError>`
- **Wire**: `POST /#ListEntityPersonas`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKendraError` with `kind: "api"`, an instance of `Operations.ListEntityPersonasError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListEntityPersonasRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListEntityPersonas` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListEntityPersonas` | `xAmzTargetListEntityPersonasSchema` | `src/models/xamz-target-list-entity-personas.ts` |

### listExperienceEntities

- **Signature**: `listExperienceEntities(request: Operations.ListExperienceEntitiesRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListExperienceEntitiesError>`
- **Wire**: `POST /#ListExperienceEntities`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKendraError` with `kind: "api"`, an instance of `Operations.ListExperienceEntitiesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListExperienceEntitiesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListExperienceEntities` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListExperienceEntities` | `xAmzTargetListExperienceEntitiesSchema` | `src/models/xamz-target-list-experience-entities.ts` |

### listGroupsOlderThanOrderingId

- **Signature**: `listGroupsOlderThanOrderingId(request: Operations.ListGroupsOlderThanOrderingIdRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListGroupsOlderThanOrderingIdError>`
- **Wire**: `POST /#ListGroupsOlderThanOrderingId`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKendraError` with `kind: "api"`, an instance of `Operations.ListGroupsOlderThanOrderingIdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListGroupsOlderThanOrderingIdRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListGroupsOlderThanOrderingId` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListGroupsOlderThanOrderingId` | `xAmzTargetListGroupsOlderThanOrderingIdSchema` | `src/models/xamz-target-list-groups-older-than-ordering-id.ts` |

### listIndices

- **Signature**: `listIndices(request: Operations.ListIndicesRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListIndicesError>`
- **Wire**: `POST /#ListIndices`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKendraError` with `kind: "api"`, an instance of `Operations.ListIndicesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListIndicesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListIndices` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListIndices` | `xAmzTargetListIndicesSchema` | `src/models/xamz-target-list-indices.ts` |

### listTagsForResource

- **Signature**: `listTagsForResource(request: Operations.ListTagsForResourceRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListTagsForResourceError>`
- **Wire**: `POST /#ListTagsForResource`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKendraError` with `kind: "api"`, an instance of `Operations.ListTagsForResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListTagsForResourceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListTagsForResource` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListTagsForResource` | `xAmzTargetListTagsForResourceSchema` | `src/models/xamz-target-list-tags-for-resource.ts` |

### listThesauri

- **Signature**: `listThesauri(request: Operations.ListThesauriRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListThesauriError>`
- **Wire**: `POST /#ListThesauri`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKendraError` with `kind: "api"`, an instance of `Operations.ListThesauriError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListThesauriRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListThesauri` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListThesauri` | `xAmzTargetListThesauriSchema` | `src/models/xamz-target-list-thesauri.ts` |

### query

- **Signature**: `query(request: Operations.QueryRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.QueryError>`
- **Wire**: `POST /#Query`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKendraError` with `kind: "api"`, an instance of `Operations.QueryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error402"` [402] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.QueryRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetQuery` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetQuery` | `xAmzTargetQuerySchema` | `src/models/xamz-target-query.ts` |

### rescore

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `rescore(request: Operations.RescoreRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.RescoreError>`
- **Wire**: `POST /#Rescore`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKendraError` with `kind: "api"`, an instance of `Operations.RescoreError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.RescoreRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetRescore` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetRescore` | `xAmzTargetRescoreSchema` | `src/models/xamz-target-rescore.ts` |

### retrieve

- **Signature**: `retrieve(request: Operations.RetrieveRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.RetrieveError>`
- **Wire**: `POST /#Retrieve`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKendraError` with `kind: "api"`, an instance of `Operations.RetrieveError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error402"` [402] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.RetrieveRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetRetrieve` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetRetrieve` | `xAmzTargetRetrieveSchema` | `src/models/xamz-target-retrieve.ts` |

### submitFeedback

- **Signature**: `submitFeedback(request: Operations.SubmitFeedbackRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.SubmitFeedbackError>`
- **Wire**: `POST /#SubmitFeedback`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKendraError` with `kind: "api"`, an instance of `Operations.SubmitFeedbackError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.SubmitFeedbackRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetSubmitFeedback` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetSubmitFeedback` | `xAmzTargetSubmitFeedbackSchema` | `src/models/xamz-target-submit-feedback.ts` |

### tagResource

- **Signature**: `tagResource(request: Operations.TagResourceRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.TagResourceError>`
- **Wire**: `POST /#TagResource`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKendraError` with `kind: "api"`, an instance of `Operations.TagResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.TagResourceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetTagResource` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetTagResource` | `xAmzTargetTagResourceSchema` | `src/models/xamz-target-tag-resource.ts` |

### untagResource

- **Signature**: `untagResource(request: Operations.UntagResourceRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.UntagResourceError>`
- **Wire**: `POST /#UntagResource`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKendraError` with `kind: "api"`, an instance of `Operations.UntagResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UntagResourceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUntagResource` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUntagResource` | `xAmzTargetUntagResourceSchema` | `src/models/xamz-target-untag-resource.ts` |

### updateQuerySuggestionsConfig

- **Signature**: `updateQuerySuggestionsConfig(request: Operations.UpdateQuerySuggestionsConfigRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.UpdateQuerySuggestionsConfigError>`
- **Wire**: `POST /#UpdateQuerySuggestionsConfig`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKendraError` with `kind: "api"`, an instance of `Operations.UpdateQuerySuggestionsConfigError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdateQuerySuggestionsConfigRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateQuerySuggestionsConfig` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateQuerySuggestionsConfig` | `xAmzTargetUpdateQuerySuggestionsConfigSchema` | `src/models/xamz-target-update-query-suggestions-config.ts` |

