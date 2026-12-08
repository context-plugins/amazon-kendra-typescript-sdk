<!-- Generated file — do not edit; regenerated with the SDK. -->

# AccessControlConfiguration — operations

Accessor: `client.accessControlConfiguration` · Source: `src/resources/access-control-configuration.ts` · 5 operations · Request and error types: namespace `AccessControlConfiguration`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-kendra`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createAccessControlConfiguration

- **Signature**: `createAccessControlConfiguration(request: AccessControlConfiguration.CreateAccessControlConfigurationRequestParams, options?: RequestOptions): ApiPromise<undefined, AccessControlConfiguration.CreateAccessControlConfigurationError>`
- **Wire**: `POST /#CreateAccessControlConfiguration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKendraError` with `kind: "api"`, an instance of `AccessControlConfiguration.CreateAccessControlConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error402"` [402] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AccessControlConfiguration.CreateAccessControlConfigurationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTarget` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTarget` | `xAmzTargetSchema` | `src/models/xamz-target.ts` |

### deleteAccessControlConfiguration

- **Signature**: `deleteAccessControlConfiguration(request: AccessControlConfiguration.DeleteAccessControlConfigurationRequestParams, options?: RequestOptions): ApiPromise<undefined, AccessControlConfiguration.DeleteAccessControlConfigurationError>`
- **Wire**: `POST /#DeleteAccessControlConfiguration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKendraError` with `kind: "api"`, an instance of `AccessControlConfiguration.DeleteAccessControlConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AccessControlConfiguration.DeleteAccessControlConfigurationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteAccessControlConfiguration` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteAccessControlConfiguration` | `xAmzTargetDeleteAccessControlConfigurationSchema` | `src/models/xamz-target-delete-access-control-configuration.ts` |

### describeAccessControlConfiguration

- **Signature**: `describeAccessControlConfiguration(request: AccessControlConfiguration.DescribeAccessControlConfigurationRequestParams, options?: RequestOptions): ApiPromise<undefined, AccessControlConfiguration.DescribeAccessControlConfigurationError>`
- **Wire**: `POST /#DescribeAccessControlConfiguration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKendraError` with `kind: "api"`, an instance of `AccessControlConfiguration.DescribeAccessControlConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AccessControlConfiguration.DescribeAccessControlConfigurationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeAccessControlConfiguration` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeAccessControlConfiguration` | `xAmzTargetDescribeAccessControlConfigurationSchema` | `src/models/xamz-target-describe-access-control-configuration.ts` |

### listAccessControlConfigurations

- **Signature**: `listAccessControlConfigurations(request: AccessControlConfiguration.ListAccessControlConfigurationsRequestParams, options?: RequestOptions): ApiPromise<undefined, AccessControlConfiguration.ListAccessControlConfigurationsError>`
- **Wire**: `POST /#ListAccessControlConfigurations`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKendraError` with `kind: "api"`, an instance of `AccessControlConfiguration.ListAccessControlConfigurationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AccessControlConfiguration.ListAccessControlConfigurationsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListAccessControlConfigurations` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListAccessControlConfigurations` | `xAmzTargetListAccessControlConfigurationsSchema` | `src/models/xamz-target-list-access-control-configurations.ts` |

### updateAccessControlConfiguration

- **Signature**: `updateAccessControlConfiguration(request: AccessControlConfiguration.UpdateAccessControlConfigurationRequestParams, options?: RequestOptions): ApiPromise<undefined, AccessControlConfiguration.UpdateAccessControlConfigurationError>`
- **Wire**: `POST /#UpdateAccessControlConfiguration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKendraError` with `kind: "api"`, an instance of `AccessControlConfiguration.UpdateAccessControlConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error402"` [402] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AccessControlConfiguration.UpdateAccessControlConfigurationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateAccessControlConfiguration` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateAccessControlConfiguration` | `xAmzTargetUpdateAccessControlConfigurationSchema` | `src/models/xamz-target-update-access-control-configuration.ts` |

