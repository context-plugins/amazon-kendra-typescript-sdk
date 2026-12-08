# Reference

> Source: [AmazonKendraClient](src/client.ts)

## AccessControlConfiguration

> Source: [AccessControlConfiguration](src/resources/access-control-configuration.ts)

<details>
<summary><code>createAccessControlConfiguration(request: AccessControlConfiguration.CreateAccessControlConfigurationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AccessControlConfiguration.CreateAccessControlConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an access configuration for your documents. This includes user and group access information for your documents. This is useful for user context filtering, where search results are filtered based on the user or their group access to documents. You can use this to re-configure your existing document level access control without indexing all of your documents again. For example, your index contains top-secret company documents that only certain employees or users should access. One of these users leaves the company or switches to a team that should be blocked from accessing top-secret documents. The user still has access to top-secret documents because the user had access when your documents were previously indexed. You can create a specific access control configuration for the user with deny access. You can later update the access control configuration to allow access if the user returns to the company and re-joins the 'top-secret' team. You can re-configure access control for your documents as circumstances change. To apply your access control configuration to certain documents, you call the BatchPutDocument API with the AccessControlConfigurationId included in the Document 

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.accessControlConfiguration.createAccessControlConfiguration({
    xAmzTarget: XAmzTarget.AwsKendraFrontendServiceCreateAccessControlConfiguration,
  });
} catch (err) {
  // TODO: Handle 'err' of type AccessControlConfiguration.CreateAccessControlConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.accessControlConfiguration
  .createAccessControlConfiguration({
    xAmzTarget: XAmzTarget.AwsKendraFrontendServiceCreateAccessControlConfiguration,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTarget](src/models/xamz-target.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.accessControlConfiguration.createAccessControlConfiguration(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AccessControlConfiguration.CreateAccessControlConfigurationError](src/resources/access-control-configuration.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.accessControlConfiguration.createAccessControlConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AccessControlConfiguration.CreateAccessControlConfigurationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKendraError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteAccessControlConfiguration(request: AccessControlConfiguration.DeleteAccessControlConfigurationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AccessControlConfiguration.DeleteAccessControlConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes an access control configuration that you created for your documents in an index. This includes user and group access information for your documents. This is useful for user context filtering, where search results are filtered based on the user or their group access to documents.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.accessControlConfiguration.deleteAccessControlConfiguration({
    xAmzTarget:
      XAmzTargetDeleteAccessControlConfiguration.AwsKendraFrontendServiceDeleteAccessControlConfiguration,
  });
} catch (err) {
  // TODO: Handle 'err' of type AccessControlConfiguration.DeleteAccessControlConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.accessControlConfiguration
  .deleteAccessControlConfiguration({
    xAmzTarget:
      XAmzTargetDeleteAccessControlConfiguration.AwsKendraFrontendServiceDeleteAccessControlConfiguration,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteAccessControlConfiguration](src/models/xamz-target-delete-access-control-configuration.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.accessControlConfiguration.deleteAccessControlConfiguration(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AccessControlConfiguration.DeleteAccessControlConfigurationError](src/resources/access-control-configuration.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.accessControlConfiguration.deleteAccessControlConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AccessControlConfiguration.DeleteAccessControlConfigurationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKendraError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeAccessControlConfiguration(request: AccessControlConfiguration.DescribeAccessControlConfigurationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AccessControlConfiguration.DescribeAccessControlConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about an access control configuration that you created for your documents in an index. This includes user and group access information for your documents. This is useful for user context filtering, where search results are filtered based on the user or their group access to documents.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.accessControlConfiguration.describeAccessControlConfiguration({
    xAmzTarget:
      XAmzTargetDescribeAccessControlConfiguration.AwsKendraFrontendServiceDescribeAccessControlConfiguration,
  });
} catch (err) {
  // TODO: Handle 'err' of type AccessControlConfiguration.DescribeAccessControlConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.accessControlConfiguration
  .describeAccessControlConfiguration({
    xAmzTarget:
      XAmzTargetDescribeAccessControlConfiguration.AwsKendraFrontendServiceDescribeAccessControlConfiguration,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeAccessControlConfiguration](src/models/xamz-target-describe-access-control-configuration.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.accessControlConfiguration.describeAccessControlConfiguration(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AccessControlConfiguration.DescribeAccessControlConfigurationError](src/resources/access-control-configuration.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.accessControlConfiguration.describeAccessControlConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AccessControlConfiguration.DescribeAccessControlConfigurationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKendraError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAccessControlConfigurations(request: AccessControlConfiguration.ListAccessControlConfigurationsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AccessControlConfiguration.ListAccessControlConfigurationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists one or more access control configurations for an index. This includes user and group access information for your documents. This is useful for user context filtering, where search results are filtered based on the user or their group access to documents.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.accessControlConfiguration.listAccessControlConfigurations({
    xAmzTarget:
      XAmzTargetListAccessControlConfigurations.AwsKendraFrontendServiceListAccessControlConfigurations,
  });
} catch (err) {
  // TODO: Handle 'err' of type AccessControlConfiguration.ListAccessControlConfigurationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.accessControlConfiguration
  .listAccessControlConfigurations({
    xAmzTarget:
      XAmzTargetListAccessControlConfigurations.AwsKendraFrontendServiceListAccessControlConfigurations,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListAccessControlConfigurations](src/models/xamz-target-list-access-control-configurations.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.accessControlConfiguration.listAccessControlConfigurations(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AccessControlConfiguration.ListAccessControlConfigurationsError](src/resources/access-control-configuration.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.accessControlConfiguration.listAccessControlConfigurations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AccessControlConfiguration.ListAccessControlConfigurationsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKendraError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateAccessControlConfiguration(request: AccessControlConfiguration.UpdateAccessControlConfigurationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AccessControlConfiguration.UpdateAccessControlConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates an access control configuration for your documents in an index. This includes user and group access information for your documents. This is useful for user context filtering, where search results are filtered based on the user or their group access to documents. You can update an access control configuration you created without indexing all of your documents again. For example, your index contains top-secret company documents that only certain employees or users should access. You created an 'allow' access control configuration for one user who recently joined the 'top-secret' team, switching from a team with 'deny' access to top-secret documents. However, the user suddenly returns to their previous team and should no longer have access to top secret documents. You can update the access control configuration to re-configure access control for your documents as circumstances change. You call the BatchPutDocument API to apply the updated access control configuration, with the AccessControlConfigurationId included in the Document object. If you use an S3 bucket as a data source, you synchronize your data source to apply the AccessControlConfigurationId in the .metadata.json fi

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.accessControlConfiguration.updateAccessControlConfiguration({
    xAmzTarget:
      XAmzTargetUpdateAccessControlConfiguration.AwsKendraFrontendServiceUpdateAccessControlConfiguration,
  });
} catch (err) {
  // TODO: Handle 'err' of type AccessControlConfiguration.UpdateAccessControlConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.accessControlConfiguration
  .updateAccessControlConfiguration({
    xAmzTarget:
      XAmzTargetUpdateAccessControlConfiguration.AwsKendraFrontendServiceUpdateAccessControlConfiguration,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateAccessControlConfiguration](src/models/xamz-target-update-access-control-configuration.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.accessControlConfiguration.updateAccessControlConfiguration(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AccessControlConfiguration.UpdateAccessControlConfigurationError](src/resources/access-control-configuration.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.accessControlConfiguration.updateAccessControlConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AccessControlConfiguration.UpdateAccessControlConfigurationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKendraError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## DataSourceSyncJobApi

> Source: [DataSourceSyncJobApi](src/resources/data-source-sync-job-api.ts)

<details>
<summary><code>listDataSourceSyncJobs(request: DataSourceSyncJobApi.ListDataSourceSyncJobsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, DataSourceSyncJobApi.ListDataSourceSyncJobsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets statistics about synchronizing a data source connector.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.dataSourceSyncJobApi.listDataSourceSyncJobs({
    xAmzTarget:
      XAmzTargetAwsKendraFrontendServiceDataSourceSyncJobApi.AwsKendraFrontendServiceListDataSourceSyncJobs,
  });
} catch (err) {
  // TODO: Handle 'err' of type DataSourceSyncJobApi.ListDataSourceSyncJobsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dataSourceSyncJobApi
  .listDataSourceSyncJobs({
    xAmzTarget:
      XAmzTargetAwsKendraFrontendServiceDataSourceSyncJobApi.AwsKendraFrontendServiceListDataSourceSyncJobs,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsKendraFrontendServiceDataSourceSyncJobApi](src/models/xamz-target-aws-kendra-frontend-service-data-source-sync-job-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dataSourceSyncJobApi.listDataSourceSyncJobs(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[DataSourceSyncJobApi.ListDataSourceSyncJobsError](src/resources/data-source-sync-job-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dataSourceSyncJobApi.listDataSourceSyncJobs(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, DataSourceSyncJobApi.ListDataSourceSyncJobsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKendraError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startDataSourceSyncJob(request: DataSourceSyncJobApi.StartDataSourceSyncJobRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, DataSourceSyncJobApi.StartDataSourceSyncJobError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Starts a synchronization job for a data source connector. If a synchronization job is already in progress, Amazon Kendra returns a ResourceInUseException exception. Re-syncing your data source with your index after modifying, adding, or deleting documents from your data source respository could take up to an hour or more, depending on the number of documents to sync.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.dataSourceSyncJobApi.startDataSourceSyncJob({
    xAmzTarget: XAmzTargetStartDataSourceSyncJob.AwsKendraFrontendServiceStartDataSourceSyncJob,
  });
} catch (err) {
  // TODO: Handle 'err' of type DataSourceSyncJobApi.StartDataSourceSyncJobError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dataSourceSyncJobApi
  .startDataSourceSyncJob({
    xAmzTarget: XAmzTargetStartDataSourceSyncJob.AwsKendraFrontendServiceStartDataSourceSyncJob,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetStartDataSourceSyncJob](src/models/xamz-target-start-data-source-sync-job.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dataSourceSyncJobApi.startDataSourceSyncJob(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[DataSourceSyncJobApi.StartDataSourceSyncJobError](src/resources/data-source-sync-job-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dataSourceSyncJobApi.startDataSourceSyncJob(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, DataSourceSyncJobApi.StartDataSourceSyncJobError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKendraError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>stopDataSourceSyncJob(request: DataSourceSyncJobApi.StopDataSourceSyncJobRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, DataSourceSyncJobApi.StopDataSourceSyncJobError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Stops a synchronization job that is currently running. You can't stop a scheduled synchronization job.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.dataSourceSyncJobApi.stopDataSourceSyncJob({
    xAmzTarget: XAmzTargetStopDataSourceSyncJob.AwsKendraFrontendServiceStopDataSourceSyncJob,
  });
} catch (err) {
  // TODO: Handle 'err' of type DataSourceSyncJobApi.StopDataSourceSyncJobError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dataSourceSyncJobApi
  .stopDataSourceSyncJob({
    xAmzTarget: XAmzTargetStopDataSourceSyncJob.AwsKendraFrontendServiceStopDataSourceSyncJob,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetStopDataSourceSyncJob](src/models/xamz-target-stop-data-source-sync-job.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dataSourceSyncJobApi.stopDataSourceSyncJob(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[DataSourceSyncJobApi.StopDataSourceSyncJobError](src/resources/data-source-sync-job-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dataSourceSyncJobApi.stopDataSourceSyncJob(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, DataSourceSyncJobApi.StopDataSourceSyncJobError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKendraError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## DataSources

> Source: [DataSources](src/resources/data-sources.ts)

<details>
<summary><code>createDataSource(request: DataSources.CreateDataSourceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, DataSources.CreateDataSourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a data source connector that you want to use with an Amazon Kendra index. You specify a name, data source connector type and description for your data source. You also specify configuration information for the data source connector. CreateDataSource is a synchronous operation. The operation returns 200 if the data source was successfully created. Otherwise, an exception is raised. For an example of creating an index and data source using the Python SDK, see Getting started with Python SDK. For an example of creating an index and data source using the Java SDK, see Getting started with Java SDK.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.dataSources.createDataSource({
    xAmzTarget: XAmzTargetAwsKendraFrontendServiceDataSourcesApi.AwsKendraFrontendServiceCreateDataSource,
  });
} catch (err) {
  // TODO: Handle 'err' of type DataSources.CreateDataSourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dataSources
  .createDataSource({
    xAmzTarget: XAmzTargetAwsKendraFrontendServiceDataSourcesApi.AwsKendraFrontendServiceCreateDataSource,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsKendraFrontendServiceDataSourcesApi](src/models/xamz-target-aws-kendra-frontend-service-data-sources-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dataSources.createDataSource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[DataSources.CreateDataSourceError](src/resources/data-sources.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dataSources.createDataSource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, DataSources.CreateDataSourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKendraError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteDataSource(request: DataSources.DeleteDataSourceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, DataSources.DeleteDataSourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes an Amazon Kendra data source connector. An exception is not thrown if the data source is already being deleted. While the data source is being deleted, the Status field returned by a call to the DescribeDataSource API is set to DELETING. For more information, see Deleting Data Sources. Deleting an entire data source or re-syncing your index after deleting specific documents from a data source could take up to an hour or more, depending on the number of documents you want to delete.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.dataSources.deleteDataSource({
    xAmzTarget: XAmzTargetDeleteDataSource.AwsKendraFrontendServiceDeleteDataSource,
  });
} catch (err) {
  // TODO: Handle 'err' of type DataSources.DeleteDataSourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dataSources
  .deleteDataSource({ xAmzTarget: XAmzTargetDeleteDataSource.AwsKendraFrontendServiceDeleteDataSource })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteDataSource](src/models/xamz-target-delete-data-source.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dataSources.deleteDataSource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[DataSources.DeleteDataSourceError](src/resources/data-sources.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dataSources.deleteDataSource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, DataSources.DeleteDataSourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKendraError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeDataSource(request: DataSources.DescribeDataSourceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, DataSources.DescribeDataSourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about an Amazon Kendra data source connector.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.dataSources.describeDataSource({
    xAmzTarget: XAmzTargetDescribeDataSource.AwsKendraFrontendServiceDescribeDataSource,
  });
} catch (err) {
  // TODO: Handle 'err' of type DataSources.DescribeDataSourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dataSources
  .describeDataSource({ xAmzTarget: XAmzTargetDescribeDataSource.AwsKendraFrontendServiceDescribeDataSource })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeDataSource](src/models/xamz-target-describe-data-source.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dataSources.describeDataSource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[DataSources.DescribeDataSourceError](src/resources/data-sources.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dataSources.describeDataSource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, DataSources.DescribeDataSourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKendraError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listDataSourceSyncJobs2(request: DataSources.ListDataSourceSyncJobs2Request, options?: RequestOptions): ApiPromise&lt;undefined, DataSources.ListDataSourceSyncJobs2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets statistics about synchronizing a data source connector.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.dataSources.listDataSourceSyncJobs2({
    xAmzTarget: XAmzTargetListDataSourceSyncJobs.AwsKendraFrontendServiceListDataSourceSyncJobs,
  });
} catch (err) {
  // TODO: Handle 'err' of type DataSources.ListDataSourceSyncJobs2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dataSources
  .listDataSourceSyncJobs2({
    xAmzTarget: XAmzTargetListDataSourceSyncJobs.AwsKendraFrontendServiceListDataSourceSyncJobs,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListDataSourceSyncJobs](src/models/xamz-target-list-data-source-sync-jobs.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dataSources.listDataSourceSyncJobs2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[DataSources.ListDataSourceSyncJobs2Error](src/resources/data-sources.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dataSources.listDataSourceSyncJobs2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, DataSources.ListDataSourceSyncJobs2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKendraError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listDataSources(request: DataSources.ListDataSourcesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, DataSources.ListDataSourcesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the data source connectors that you have created.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.dataSources.listDataSources({
    xAmzTarget: XAmzTargetListDataSources.AwsKendraFrontendServiceListDataSources,
  });
} catch (err) {
  // TODO: Handle 'err' of type DataSources.ListDataSourcesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dataSources
  .listDataSources({ xAmzTarget: XAmzTargetListDataSources.AwsKendraFrontendServiceListDataSources })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListDataSources](src/models/xamz-target-list-data-sources.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dataSources.listDataSources(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[DataSources.ListDataSourcesError](src/resources/data-sources.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dataSources.listDataSources(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, DataSources.ListDataSourcesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKendraError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startDataSourceSyncJob2(request: DataSources.StartDataSourceSyncJob2Request, options?: RequestOptions): ApiPromise&lt;undefined, DataSources.StartDataSourceSyncJob2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Starts a synchronization job for a data source connector. If a synchronization job is already in progress, Amazon Kendra returns a ResourceInUseException exception. Re-syncing your data source with your index after modifying, adding, or deleting documents from your data source respository could take up to an hour or more, depending on the number of documents to sync.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.dataSources.startDataSourceSyncJob2({
    xAmzTarget: XAmzTargetStartDataSourceSyncJob.AwsKendraFrontendServiceStartDataSourceSyncJob,
  });
} catch (err) {
  // TODO: Handle 'err' of type DataSources.StartDataSourceSyncJob2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dataSources
  .startDataSourceSyncJob2({
    xAmzTarget: XAmzTargetStartDataSourceSyncJob.AwsKendraFrontendServiceStartDataSourceSyncJob,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetStartDataSourceSyncJob](src/models/xamz-target-start-data-source-sync-job.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dataSources.startDataSourceSyncJob2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[DataSources.StartDataSourceSyncJob2Error](src/resources/data-sources.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dataSources.startDataSourceSyncJob2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, DataSources.StartDataSourceSyncJob2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKendraError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateDataSource(request: DataSources.UpdateDataSourceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, DataSources.UpdateDataSourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates an Amazon Kendra data source connector.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.dataSources.updateDataSource({
    xAmzTarget: XAmzTargetUpdateDataSource.AwsKendraFrontendServiceUpdateDataSource,
  });
} catch (err) {
  // TODO: Handle 'err' of type DataSources.UpdateDataSourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dataSources
  .updateDataSource({ xAmzTarget: XAmzTargetUpdateDataSource.AwsKendraFrontendServiceUpdateDataSource })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateDataSource](src/models/xamz-target-update-data-source.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dataSources.updateDataSource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[DataSources.UpdateDataSourceError](src/resources/data-sources.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dataSources.updateDataSource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, DataSources.UpdateDataSourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKendraError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Documents

> Source: [Documents](src/resources/documents.ts)

<details>
<summary><code>batchDeleteDocument(request: Documents.BatchDeleteDocumentRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Documents.BatchDeleteDocumentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes one or more documents from an index. The documents must have been added with the BatchPutDocument API. The documents are deleted asynchronously. You can see the progress of the deletion by using Amazon Web Services CloudWatch. Any error messages related to the processing of the batch are sent to your Amazon Web Services CloudWatch log. You can also use the BatchGetDocumentStatus API to monitor the progress of deleting your documents. Deleting documents from an index using BatchDeleteDocument could take up to an hour or more, depending on the number of documents you want to delete.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.documents.batchDeleteDocument({
    xAmzTarget: XAmzTargetAwsKendraFrontendServiceDocumentsApi.AwsKendraFrontendServiceBatchDeleteDocument,
  });
} catch (err) {
  // TODO: Handle 'err' of type Documents.BatchDeleteDocumentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.documents
  .batchDeleteDocument({
    xAmzTarget: XAmzTargetAwsKendraFrontendServiceDocumentsApi.AwsKendraFrontendServiceBatchDeleteDocument,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsKendraFrontendServiceDocumentsApi](src/models/xamz-target-aws-kendra-frontend-service-documents-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.documents.batchDeleteDocument(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Documents.BatchDeleteDocumentError](src/resources/documents.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.documents.batchDeleteDocument(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Documents.BatchDeleteDocumentError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKendraError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>batchGetDocumentStatus(request: Documents.BatchGetDocumentStatusRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Documents.BatchGetDocumentStatusError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the indexing status for one or more documents submitted with the BatchPutDocument API. When you use the BatchPutDocument API, documents are indexed asynchronously. You can use the BatchGetDocumentStatus API to get the current status of a list of documents so that you can determine if they have been successfully indexed. You can also use the BatchGetDocumentStatus API to check the status of the BatchDeleteDocument API. When a document is deleted from the index, Amazon Kendra returns NOT_FOUND as the status.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.documents.batchGetDocumentStatus({
    xAmzTarget: XAmzTargetBatchGetDocumentStatus.AwsKendraFrontendServiceBatchGetDocumentStatus,
  });
} catch (err) {
  // TODO: Handle 'err' of type Documents.BatchGetDocumentStatusError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.documents
  .batchGetDocumentStatus({
    xAmzTarget: XAmzTargetBatchGetDocumentStatus.AwsKendraFrontendServiceBatchGetDocumentStatus,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetBatchGetDocumentStatus](src/models/xamz-target-batch-get-document-status.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.documents.batchGetDocumentStatus(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Documents.BatchGetDocumentStatusError](src/resources/documents.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.documents.batchGetDocumentStatus(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Documents.BatchGetDocumentStatusError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKendraError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>batchPutDocument(request: Documents.BatchPutDocumentRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Documents.BatchPutDocumentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds one or more documents to an index. The BatchPutDocument API enables you to ingest inline documents or a set of documents stored in an Amazon S3 bucket. Use this API to ingest your text and unstructured text into an index, add custom attributes to the documents, and to attach an access control list to the documents added to the index. The documents are indexed asynchronously. You can see the progress of the batch using Amazon Web Services CloudWatch. Any error messages related to processing the batch are sent to your Amazon Web Services CloudWatch log. You can also use the BatchGetDocumentStatus API to monitor the progress of indexing your documents. For an example of ingesting inline documents using Python and Java SDKs, see Adding files directly to an index.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.documents.batchPutDocument({
    xAmzTarget: XAmzTargetBatchPutDocument.AwsKendraFrontendServiceBatchPutDocument,
  });
} catch (err) {
  // TODO: Handle 'err' of type Documents.BatchPutDocumentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.documents
  .batchPutDocument({ xAmzTarget: XAmzTargetBatchPutDocument.AwsKendraFrontendServiceBatchPutDocument })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetBatchPutDocument](src/models/xamz-target-batch-put-document.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.documents.batchPutDocument(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Documents.BatchPutDocumentError](src/resources/documents.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.documents.batchPutDocument(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Documents.BatchPutDocumentError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKendraError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Experience

> Source: [Experience](src/resources/experience.ts)

<details>
<summary><code>createExperience(request: Experience.CreateExperienceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Experience.CreateExperienceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an Amazon Kendra experience such as a search application. For more information on creating a search application experience, including using the Python and Java SDKs, see Building a search experience with no code.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.experience.createExperience({
    xAmzTarget: XAmzTargetAwsKendraFrontendServiceExperienceApi.AwsKendraFrontendServiceCreateExperience,
  });
} catch (err) {
  // TODO: Handle 'err' of type Experience.CreateExperienceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.experience
  .createExperience({
    xAmzTarget: XAmzTargetAwsKendraFrontendServiceExperienceApi.AwsKendraFrontendServiceCreateExperience,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsKendraFrontendServiceExperienceApi](src/models/xamz-target-aws-kendra-frontend-service-experience-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.experience.createExperience(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Experience.CreateExperienceError](src/resources/experience.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.experience.createExperience(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Experience.CreateExperienceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKendraError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteExperience(request: Experience.DeleteExperienceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Experience.DeleteExperienceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes your Amazon Kendra experience such as a search application. For more information on creating a search application experience, see Building a search experience with no code.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.experience.deleteExperience({
    xAmzTarget: XAmzTargetDeleteExperience.AwsKendraFrontendServiceDeleteExperience,
  });
} catch (err) {
  // TODO: Handle 'err' of type Experience.DeleteExperienceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.experience
  .deleteExperience({ xAmzTarget: XAmzTargetDeleteExperience.AwsKendraFrontendServiceDeleteExperience })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteExperience](src/models/xamz-target-delete-experience.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.experience.deleteExperience(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Experience.DeleteExperienceError](src/resources/experience.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.experience.deleteExperience(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Experience.DeleteExperienceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKendraError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeExperience(request: Experience.DescribeExperienceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Experience.DescribeExperienceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about your Amazon Kendra experience such as a search application. For more information on creating a search application experience, see Building a search experience with no code.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.experience.describeExperience({
    xAmzTarget: XAmzTargetDescribeExperience.AwsKendraFrontendServiceDescribeExperience,
  });
} catch (err) {
  // TODO: Handle 'err' of type Experience.DescribeExperienceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.experience
  .describeExperience({ xAmzTarget: XAmzTargetDescribeExperience.AwsKendraFrontendServiceDescribeExperience })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeExperience](src/models/xamz-target-describe-experience.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.experience.describeExperience(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Experience.DescribeExperienceError](src/resources/experience.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.experience.describeExperience(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Experience.DescribeExperienceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKendraError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listExperiences(request: Experience.ListExperiencesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Experience.ListExperiencesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists one or more Amazon Kendra experiences. You can create an Amazon Kendra experience such as a search application. For more information on creating a search application experience, see Building a search experience with no code.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.experience.listExperiences({
    xAmzTarget: XAmzTargetListExperiences.AwsKendraFrontendServiceListExperiences,
  });
} catch (err) {
  // TODO: Handle 'err' of type Experience.ListExperiencesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.experience
  .listExperiences({ xAmzTarget: XAmzTargetListExperiences.AwsKendraFrontendServiceListExperiences })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListExperiences](src/models/xamz-target-list-experiences.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.experience.listExperiences(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Experience.ListExperiencesError](src/resources/experience.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.experience.listExperiences(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Experience.ListExperiencesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKendraError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateExperience(request: Experience.UpdateExperienceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Experience.UpdateExperienceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates your Amazon Kendra experience such as a search application. For more information on creating a search application experience, see Building a search experience with no code.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.experience.updateExperience({
    xAmzTarget: XAmzTargetUpdateExperience.AwsKendraFrontendServiceUpdateExperience,
  });
} catch (err) {
  // TODO: Handle 'err' of type Experience.UpdateExperienceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.experience
  .updateExperience({ xAmzTarget: XAmzTargetUpdateExperience.AwsKendraFrontendServiceUpdateExperience })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateExperience](src/models/xamz-target-update-experience.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.experience.updateExperience(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Experience.UpdateExperienceError](src/resources/experience.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.experience.updateExperience(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Experience.UpdateExperienceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKendraError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Faqs

> Source: [Faqs](src/resources/faqs.ts)

<details>
<summary><code>createFaq(request: Faqs.CreateFaqRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Faqs.CreateFaqError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a set of frequently ask questions (FAQs) using a specified FAQ file stored in an Amazon S3 bucket. Adding FAQs to an index is an asynchronous operation. For an example of adding an FAQ to an index using Python and Java SDKs, see Using your FAQ file.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.faqs.createFaq({
    xAmzTarget: XAmzTargetAwsKendraFrontendServiceFaqsApi.AwsKendraFrontendServiceCreateFaq,
  });
} catch (err) {
  // TODO: Handle 'err' of type Faqs.CreateFaqError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.faqs
  .createFaq({ xAmzTarget: XAmzTargetAwsKendraFrontendServiceFaqsApi.AwsKendraFrontendServiceCreateFaq })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsKendraFrontendServiceFaqsApi](src/models/xamz-target-aws-kendra-frontend-service-faqs-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.faqs.createFaq(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Faqs.CreateFaqError](src/resources/faqs.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.faqs.createFaq(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Faqs.CreateFaqError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKendraError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteFaq(request: Faqs.DeleteFaqRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Faqs.DeleteFaqError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes a FAQ from an index.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.faqs.deleteFaq({ xAmzTarget: XAmzTargetDeleteFaq.AwsKendraFrontendServiceDeleteFaq });
} catch (err) {
  // TODO: Handle 'err' of type Faqs.DeleteFaqError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.faqs
  .deleteFaq({ xAmzTarget: XAmzTargetDeleteFaq.AwsKendraFrontendServiceDeleteFaq })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteFaq](src/models/xamz-target-delete-faq.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.faqs.deleteFaq(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Faqs.DeleteFaqError](src/resources/faqs.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.faqs.deleteFaq(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Faqs.DeleteFaqError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKendraError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeFaq(request: Faqs.DescribeFaqRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Faqs.DescribeFaqError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about a FAQ.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.faqs.describeFaq({ xAmzTarget: XAmzTargetDescribeFaq.AwsKendraFrontendServiceDescribeFaq });
} catch (err) {
  // TODO: Handle 'err' of type Faqs.DescribeFaqError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.faqs
  .describeFaq({ xAmzTarget: XAmzTargetDescribeFaq.AwsKendraFrontendServiceDescribeFaq })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeFaq](src/models/xamz-target-describe-faq.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.faqs.describeFaq(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Faqs.DescribeFaqError](src/resources/faqs.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.faqs.describeFaq(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Faqs.DescribeFaqError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKendraError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listFaqs(request: Faqs.ListFaqsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Faqs.ListFaqsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets a list of FAQs associated with an index.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.faqs.listFaqs({ xAmzTarget: XAmzTargetListFaqs.AwsKendraFrontendServiceListFaqs });
} catch (err) {
  // TODO: Handle 'err' of type Faqs.ListFaqsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.faqs
  .listFaqs({ xAmzTarget: XAmzTargetListFaqs.AwsKendraFrontendServiceListFaqs })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListFaqs](src/models/xamz-target-list-faqs.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.faqs.listFaqs(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Faqs.ListFaqsError](src/resources/faqs.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.faqs.listFaqs(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Faqs.ListFaqsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKendraError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## FeaturedResultsSetApi

> Source: [FeaturedResultsSetApi](src/resources/featured-results-set-api.ts)

<details>
<summary><code>batchDeleteFeaturedResultsSet(request: FeaturedResultsSetApi.BatchDeleteFeaturedResultsSetRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, FeaturedResultsSetApi.BatchDeleteFeaturedResultsSetApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes one or more sets of featured results. Features results are placed above all other results for certain queries. If there's an exact match of a query, then one or more specific documents are featured in the search results.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.featuredResultsSetApi.batchDeleteFeaturedResultsSet({
    xAmzTarget:
      XAmzTargetAwsKendraFrontendServiceFeaturedResultsSetApi.AwsKendraFrontendServiceBatchDeleteFeaturedResultsSet,
  });
} catch (err) {
  // TODO: Handle 'err' of type FeaturedResultsSetApi.BatchDeleteFeaturedResultsSetApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.featuredResultsSetApi
  .batchDeleteFeaturedResultsSet({
    xAmzTarget:
      XAmzTargetAwsKendraFrontendServiceFeaturedResultsSetApi.AwsKendraFrontendServiceBatchDeleteFeaturedResultsSet,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsKendraFrontendServiceFeaturedResultsSetApi](src/models/xamz-target-aws-kendra-frontend-service-featured-results-set-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.featuredResultsSetApi.batchDeleteFeaturedResultsSet(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[FeaturedResultsSetApi.BatchDeleteFeaturedResultsSetApiError](src/resources/featured-results-set-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.featuredResultsSetApi.batchDeleteFeaturedResultsSet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, FeaturedResultsSetApi.BatchDeleteFeaturedResultsSetApiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKendraError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createFeaturedResultsSet(request: FeaturedResultsSetApi.CreateFeaturedResultsSetRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, FeaturedResultsSetApi.CreateFeaturedResultsSetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a set of featured results to display at the top of the search results page. Featured results are placed above all other results for certain queries. You map specific queries to specific documents for featuring in the results. If a query contains an exact match, then one or more specific documents are featured in the search results. You can create up to 50 sets of featured results per index. You can request to increase this limit by contacting Support.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.featuredResultsSetApi.createFeaturedResultsSet({
    xAmzTarget: XAmzTargetCreateFeaturedResultsSet.AwsKendraFrontendServiceCreateFeaturedResultsSet,
  });
} catch (err) {
  // TODO: Handle 'err' of type FeaturedResultsSetApi.CreateFeaturedResultsSetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.featuredResultsSetApi
  .createFeaturedResultsSet({
    xAmzTarget: XAmzTargetCreateFeaturedResultsSet.AwsKendraFrontendServiceCreateFeaturedResultsSet,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCreateFeaturedResultsSet](src/models/xamz-target-create-featured-results-set.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.featuredResultsSetApi.createFeaturedResultsSet(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[FeaturedResultsSetApi.CreateFeaturedResultsSetError](src/resources/featured-results-set-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.featuredResultsSetApi.createFeaturedResultsSet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, FeaturedResultsSetApi.CreateFeaturedResultsSetError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKendraError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeFeaturedResultsSet(request: FeaturedResultsSetApi.DescribeFeaturedResultsSetRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, FeaturedResultsSetApi.DescribeFeaturedResultsSetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about a set of featured results. Features results are placed above all other results for certain queries. If there's an exact match of a query, then one or more specific documents are featured in the search results.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.featuredResultsSetApi.describeFeaturedResultsSet({
    xAmzTarget: XAmzTargetDescribeFeaturedResultsSet.AwsKendraFrontendServiceDescribeFeaturedResultsSet,
  });
} catch (err) {
  // TODO: Handle 'err' of type FeaturedResultsSetApi.DescribeFeaturedResultsSetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.featuredResultsSetApi
  .describeFeaturedResultsSet({
    xAmzTarget: XAmzTargetDescribeFeaturedResultsSet.AwsKendraFrontendServiceDescribeFeaturedResultsSet,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeFeaturedResultsSet](src/models/xamz-target-describe-featured-results-set.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.featuredResultsSetApi.describeFeaturedResultsSet(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[FeaturedResultsSetApi.DescribeFeaturedResultsSetError](src/resources/featured-results-set-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.featuredResultsSetApi.describeFeaturedResultsSet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, FeaturedResultsSetApi.DescribeFeaturedResultsSetError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKendraError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listFeaturedResultsSets(request: FeaturedResultsSetApi.ListFeaturedResultsSetsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, FeaturedResultsSetApi.ListFeaturedResultsSetsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all your sets of featured results for a given index. Features results are placed above all other results for certain queries. If there's an exact match of a query, then one or more specific documents are featured in the search results.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.featuredResultsSetApi.listFeaturedResultsSets({
    xAmzTarget: XAmzTargetListFeaturedResultsSets.AwsKendraFrontendServiceListFeaturedResultsSets,
  });
} catch (err) {
  // TODO: Handle 'err' of type FeaturedResultsSetApi.ListFeaturedResultsSetsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.featuredResultsSetApi
  .listFeaturedResultsSets({
    xAmzTarget: XAmzTargetListFeaturedResultsSets.AwsKendraFrontendServiceListFeaturedResultsSets,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListFeaturedResultsSets](src/models/xamz-target-list-featured-results-sets.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.featuredResultsSetApi.listFeaturedResultsSets(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[FeaturedResultsSetApi.ListFeaturedResultsSetsError](src/resources/featured-results-set-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.featuredResultsSetApi.listFeaturedResultsSets(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, FeaturedResultsSetApi.ListFeaturedResultsSetsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKendraError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateFeaturedResultsSet(request: FeaturedResultsSetApi.UpdateFeaturedResultsSetRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, FeaturedResultsSetApi.UpdateFeaturedResultsSetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a set of featured results. Features results are placed above all other results for certain queries. You map specific queries to specific documents for featuring in the results. If a query contains an exact match of a query, then one or more specific documents are featured in the search results.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.featuredResultsSetApi.updateFeaturedResultsSet({
    xAmzTarget: XAmzTargetUpdateFeaturedResultsSet.AwsKendraFrontendServiceUpdateFeaturedResultsSet,
  });
} catch (err) {
  // TODO: Handle 'err' of type FeaturedResultsSetApi.UpdateFeaturedResultsSetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.featuredResultsSetApi
  .updateFeaturedResultsSet({
    xAmzTarget: XAmzTargetUpdateFeaturedResultsSet.AwsKendraFrontendServiceUpdateFeaturedResultsSet,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateFeaturedResultsSet](src/models/xamz-target-update-featured-results-set.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.featuredResultsSetApi.updateFeaturedResultsSet(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[FeaturedResultsSetApi.UpdateFeaturedResultsSetError](src/resources/featured-results-set-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.featuredResultsSetApi.updateFeaturedResultsSet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, FeaturedResultsSetApi.UpdateFeaturedResultsSetError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKendraError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Indexes

> Source: [Indexes](src/resources/indexes.ts)

<details>
<summary><code>createIndex(request: Indexes.CreateIndexRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Indexes.CreateIndexError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an Amazon Kendra index. Index creation is an asynchronous API. To determine if index creation has completed, check the Status field returned from a call to DescribeIndex. The Status field is set to ACTIVE when the index is ready to use. Once the index is active, you can index your documents using the BatchPutDocument API or using one of the supported data sources. For an example of creating an index and data source using the Python SDK, see Getting started with Python SDK. For an example of creating an index and data source using the Java SDK, see Getting started with Java SDK.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.indexes.createIndex({
    xAmzTarget: XAmzTargetAwsKendraFrontendServiceIndexesApi.AwsKendraFrontendServiceCreateIndex,
  });
} catch (err) {
  // TODO: Handle 'err' of type Indexes.CreateIndexError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.indexes
  .createIndex({
    xAmzTarget: XAmzTargetAwsKendraFrontendServiceIndexesApi.AwsKendraFrontendServiceCreateIndex,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsKendraFrontendServiceIndexesApi](src/models/xamz-target-aws-kendra-frontend-service-indexes-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.indexes.createIndex(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Indexes.CreateIndexError](src/resources/indexes.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.indexes.createIndex(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Indexes.CreateIndexError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKendraError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteIndex(request: Indexes.DeleteIndexRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Indexes.DeleteIndexError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes an Amazon Kendra index. An exception is not thrown if the index is already being deleted. While the index is being deleted, the Status field returned by a call to the DescribeIndex API is set to DELETING.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.indexes.deleteIndex({ xAmzTarget: XAmzTargetDeleteIndex.AwsKendraFrontendServiceDeleteIndex });
} catch (err) {
  // TODO: Handle 'err' of type Indexes.DeleteIndexError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.indexes
  .deleteIndex({ xAmzTarget: XAmzTargetDeleteIndex.AwsKendraFrontendServiceDeleteIndex })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteIndex](src/models/xamz-target-delete-index.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.indexes.deleteIndex(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Indexes.DeleteIndexError](src/resources/indexes.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.indexes.deleteIndex(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Indexes.DeleteIndexError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKendraError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeIndex(request: Indexes.DescribeIndexRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Indexes.DescribeIndexError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about an Amazon Kendra index.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.indexes.describeIndex({
    xAmzTarget: XAmzTargetDescribeIndex.AwsKendraFrontendServiceDescribeIndex,
  });
} catch (err) {
  // TODO: Handle 'err' of type Indexes.DescribeIndexError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.indexes
  .describeIndex({ xAmzTarget: XAmzTargetDescribeIndex.AwsKendraFrontendServiceDescribeIndex })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeIndex](src/models/xamz-target-describe-index.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.indexes.describeIndex(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Indexes.DescribeIndexError](src/resources/indexes.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.indexes.describeIndex(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Indexes.DescribeIndexError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKendraError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateIndex(request: Indexes.UpdateIndexRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Indexes.UpdateIndexError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates an Amazon Kendra index.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.indexes.updateIndex({ xAmzTarget: XAmzTargetUpdateIndex.AwsKendraFrontendServiceUpdateIndex });
} catch (err) {
  // TODO: Handle 'err' of type Indexes.UpdateIndexError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.indexes
  .updateIndex({ xAmzTarget: XAmzTargetUpdateIndex.AwsKendraFrontendServiceUpdateIndex })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateIndex](src/models/xamz-target-update-index.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.indexes.updateIndex(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Indexes.UpdateIndexError](src/resources/indexes.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.indexes.updateIndex(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Indexes.UpdateIndexError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKendraError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Operations

> Source: [Operations](src/resources/operations.ts)

<details>
<summary><code>associateEntitiesToExperience(request: Operations.AssociateEntitiesToExperienceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.AssociateEntitiesToExperienceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Grants users or groups in your IAM Identity Center identity source access to your Amazon Kendra experience. You can create an Amazon Kendra experience such as a search application. For more information on creating a search application experience, see Building a search experience with no code.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.associateEntitiesToExperience({
    xAmzTarget: XAmzTargetAssociateEntitiesToExperience.AwsKendraFrontendServiceAssociateEntitiesToExperience,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.AssociateEntitiesToExperienceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .associateEntitiesToExperience({
    xAmzTarget: XAmzTargetAssociateEntitiesToExperience.AwsKendraFrontendServiceAssociateEntitiesToExperience,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAssociateEntitiesToExperience](src/models/xamz-target-associate-entities-to-experience.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.associateEntitiesToExperience(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.AssociateEntitiesToExperienceError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.associateEntitiesToExperience(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.AssociateEntitiesToExperienceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKendraError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>associatePersonasToEntities(request: Operations.AssociatePersonasToEntitiesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.AssociatePersonasToEntitiesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Defines the specific permissions of users or groups in your IAM Identity Center identity source with access to your Amazon Kendra experience. You can create an Amazon Kendra experience such as a search application. For more information on creating a search application experience, see Building a search experience with no code.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.associatePersonasToEntities({
    xAmzTarget: XAmzTargetAssociatePersonasToEntities.AwsKendraFrontendServiceAssociatePersonasToEntities,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.AssociatePersonasToEntitiesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .associatePersonasToEntities({
    xAmzTarget: XAmzTargetAssociatePersonasToEntities.AwsKendraFrontendServiceAssociatePersonasToEntities,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAssociatePersonasToEntities](src/models/xamz-target-associate-personas-to-entities.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.associatePersonasToEntities(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.AssociatePersonasToEntitiesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.associatePersonasToEntities(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.AssociatePersonasToEntitiesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKendraError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>batchGetDocumentStatus2(request: Operations.BatchGetDocumentStatus2Request, options?: RequestOptions): ApiPromise&lt;undefined, Operations.BatchGetDocumentStatus2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the indexing status for one or more documents submitted with the BatchPutDocument API. When you use the BatchPutDocument API, documents are indexed asynchronously. You can use the BatchGetDocumentStatus API to get the current status of a list of documents so that you can determine if they have been successfully indexed. You can also use the BatchGetDocumentStatus API to check the status of the BatchDeleteDocument API. When a document is deleted from the index, Amazon Kendra returns NOT_FOUND as the status.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.batchGetDocumentStatus2({
    xAmzTarget: XAmzTargetBatchGetDocumentStatus.AwsKendraFrontendServiceBatchGetDocumentStatus,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.BatchGetDocumentStatus2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .batchGetDocumentStatus2({
    xAmzTarget: XAmzTargetBatchGetDocumentStatus.AwsKendraFrontendServiceBatchGetDocumentStatus,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetBatchGetDocumentStatus](src/models/xamz-target-batch-get-document-status.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.batchGetDocumentStatus2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.BatchGetDocumentStatus2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.batchGetDocumentStatus2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.BatchGetDocumentStatus2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKendraError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>clearQuerySuggestions(request: Operations.ClearQuerySuggestionsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ClearQuerySuggestionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Clears existing query suggestions from an index. This deletes existing suggestions only, not the queries in the query log. After you clear suggestions, Amazon Kendra learns new suggestions based on new queries added to the query log from the time you cleared suggestions. If you do not see any new suggestions, then please allow Amazon Kendra to collect enough queries to learn new suggestions. ClearQuerySuggestions is currently not supported in the Amazon Web Services GovCloud (US-West) region.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.clearQuerySuggestions({
    xAmzTarget: XAmzTargetAwsKendraFrontendServiceOperationsApi.AwsKendraFrontendServiceClearQuerySuggestions,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ClearQuerySuggestionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .clearQuerySuggestions({
    xAmzTarget: XAmzTargetAwsKendraFrontendServiceOperationsApi.AwsKendraFrontendServiceClearQuerySuggestions,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsKendraFrontendServiceOperationsApi](src/models/xamz-target-aws-kendra-frontend-service-operations-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.clearQuerySuggestions(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ClearQuerySuggestionsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.clearQuerySuggestions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ClearQuerySuggestionsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKendraError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeQuerySuggestionsConfig(request: Operations.DescribeQuerySuggestionsConfigRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DescribeQuerySuggestionsConfigError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information on the settings of query suggestions for an index. This is used to check the current settings applied to query suggestions. DescribeQuerySuggestionsConfig is currently not supported in the Amazon Web Services GovCloud (US-West) region.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.describeQuerySuggestionsConfig({
    xAmzTarget:
      XAmzTargetDescribeQuerySuggestionsConfig.AwsKendraFrontendServiceDescribeQuerySuggestionsConfig,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DescribeQuerySuggestionsConfigError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .describeQuerySuggestionsConfig({
    xAmzTarget:
      XAmzTargetDescribeQuerySuggestionsConfig.AwsKendraFrontendServiceDescribeQuerySuggestionsConfig,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeQuerySuggestionsConfig](src/models/xamz-target-describe-query-suggestions-config.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeQuerySuggestionsConfig(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DescribeQuerySuggestionsConfigError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.describeQuerySuggestionsConfig(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DescribeQuerySuggestionsConfigError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKendraError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>disassociateEntitiesFromExperience(request: Operations.DisassociateEntitiesFromExperienceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DisassociateEntitiesFromExperienceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Prevents users or groups in your IAM Identity Center identity source from accessing your Amazon Kendra experience. You can create an Amazon Kendra experience such as a search application. For more information on creating a search application experience, see Building a search experience with no code.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.disassociateEntitiesFromExperience({
    xAmzTarget:
      XAmzTargetDisassociateEntitiesFromExperience.AwsKendraFrontendServiceDisassociateEntitiesFromExperience,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DisassociateEntitiesFromExperienceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .disassociateEntitiesFromExperience({
    xAmzTarget:
      XAmzTargetDisassociateEntitiesFromExperience.AwsKendraFrontendServiceDisassociateEntitiesFromExperience,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDisassociateEntitiesFromExperience](src/models/xamz-target-disassociate-entities-from-experience.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.disassociateEntitiesFromExperience(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DisassociateEntitiesFromExperienceError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.disassociateEntitiesFromExperience(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DisassociateEntitiesFromExperienceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKendraError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>disassociatePersonasFromEntities(request: Operations.DisassociatePersonasFromEntitiesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DisassociatePersonasFromEntitiesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes the specific permissions of users or groups in your IAM Identity Center identity source with access to your Amazon Kendra experience. You can create an Amazon Kendra experience such as a search application. For more information on creating a search application experience, see Building a search experience with no code.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.disassociatePersonasFromEntities({
    xAmzTarget:
      XAmzTargetDisassociatePersonasFromEntities.AwsKendraFrontendServiceDisassociatePersonasFromEntities,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DisassociatePersonasFromEntitiesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .disassociatePersonasFromEntities({
    xAmzTarget:
      XAmzTargetDisassociatePersonasFromEntities.AwsKendraFrontendServiceDisassociatePersonasFromEntities,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDisassociatePersonasFromEntities](src/models/xamz-target-disassociate-personas-from-entities.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.disassociatePersonasFromEntities(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DisassociatePersonasFromEntitiesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.disassociatePersonasFromEntities(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DisassociatePersonasFromEntitiesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKendraError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getSnapshots(request: Operations.GetSnapshotsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetSnapshotsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves search metrics data. The data provides a snapshot of how your users interact with your search application and how effective the application is.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getSnapshots({
    xAmzTarget: XAmzTargetGetSnapshots.AwsKendraFrontendServiceGetSnapshots,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetSnapshotsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getSnapshots({ xAmzTarget: XAmzTargetGetSnapshots.AwsKendraFrontendServiceGetSnapshots })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetSnapshots](src/models/xamz-target-get-snapshots.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getSnapshots(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetSnapshotsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getSnapshots(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetSnapshotsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKendraError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listEntityPersonas(request: Operations.ListEntityPersonasRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListEntityPersonasError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists specific permissions of users and groups with access to your Amazon Kendra experience.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listEntityPersonas({
    xAmzTarget: XAmzTargetListEntityPersonas.AwsKendraFrontendServiceListEntityPersonas,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListEntityPersonasError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listEntityPersonas({ xAmzTarget: XAmzTargetListEntityPersonas.AwsKendraFrontendServiceListEntityPersonas })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListEntityPersonas](src/models/xamz-target-list-entity-personas.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listEntityPersonas(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListEntityPersonasError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listEntityPersonas(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListEntityPersonasError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKendraError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listExperienceEntities(request: Operations.ListExperienceEntitiesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListExperienceEntitiesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists users or groups in your IAM Identity Center identity source that are granted access to your Amazon Kendra experience. You can create an Amazon Kendra experience such as a search application. For more information on creating a search application experience, see Building a search experience with no code.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listExperienceEntities({
    xAmzTarget: XAmzTargetListExperienceEntities.AwsKendraFrontendServiceListExperienceEntities,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListExperienceEntitiesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listExperienceEntities({
    xAmzTarget: XAmzTargetListExperienceEntities.AwsKendraFrontendServiceListExperienceEntities,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListExperienceEntities](src/models/xamz-target-list-experience-entities.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listExperienceEntities(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListExperienceEntitiesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listExperienceEntities(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListExperienceEntitiesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKendraError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listGroupsOlderThanOrderingId(request: Operations.ListGroupsOlderThanOrderingIdRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListGroupsOlderThanOrderingIdError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Provides a list of groups that are mapped to users before a given ordering or timestamp identifier. ListGroupsOlderThanOrderingId is currently not supported in the Amazon Web Services GovCloud (US-West) region.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listGroupsOlderThanOrderingId({
    xAmzTarget: XAmzTargetListGroupsOlderThanOrderingId.AwsKendraFrontendServiceListGroupsOlderThanOrderingId,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListGroupsOlderThanOrderingIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listGroupsOlderThanOrderingId({
    xAmzTarget: XAmzTargetListGroupsOlderThanOrderingId.AwsKendraFrontendServiceListGroupsOlderThanOrderingId,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListGroupsOlderThanOrderingId](src/models/xamz-target-list-groups-older-than-ordering-id.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listGroupsOlderThanOrderingId(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListGroupsOlderThanOrderingIdError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listGroupsOlderThanOrderingId(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListGroupsOlderThanOrderingIdError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKendraError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listIndices(request: Operations.ListIndicesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListIndicesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the Amazon Kendra indexes that you created.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listIndices({
    xAmzTarget: XAmzTargetListIndices.AwsKendraFrontendServiceListIndices,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListIndicesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listIndices({ xAmzTarget: XAmzTargetListIndices.AwsKendraFrontendServiceListIndices })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListIndices](src/models/xamz-target-list-indices.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listIndices(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListIndicesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listIndices(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListIndicesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKendraError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listTagsForResource(request: Operations.ListTagsForResourceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListTagsForResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets a list of tags associated with a resource. Indexes, FAQs, data sources, and other resources can have tags associated with them.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listTagsForResource({
    xAmzTarget: XAmzTargetListTagsForResource.AwsKendraFrontendServiceListTagsForResource,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListTagsForResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listTagsForResource({
    xAmzTarget: XAmzTargetListTagsForResource.AwsKendraFrontendServiceListTagsForResource,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListTagsForResource](src/models/xamz-target-list-tags-for-resource.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listTagsForResource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListTagsForResourceError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listTagsForResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListTagsForResourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKendraError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listThesauri(request: Operations.ListThesauriRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListThesauriError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the thesauri for an index.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listThesauri({
    xAmzTarget: XAmzTargetListThesauri.AwsKendraFrontendServiceListThesauri,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListThesauriError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listThesauri({ xAmzTarget: XAmzTargetListThesauri.AwsKendraFrontendServiceListThesauri })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListThesauri](src/models/xamz-target-list-thesauri.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listThesauri(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListThesauriError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listThesauri(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListThesauriError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKendraError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>query(request: Operations.QueryRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.QueryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Searches an index given an input query. If you are working with large language models (LLMs) or implementing retrieval augmented generation (RAG) systems, you can use Amazon Kendra's Retrieve API, which can return longer semantically relevant passages. We recommend using the Retrieve API instead of filing a service limit increase to increase the Query API document excerpt length. You can configure boosting or relevance tuning at the query level to override boosting at the index level, filter based on document fields/attributes and faceted search, and filter based on the user or their group access to documents. You can also include certain fields in the response that might provide useful additional information. A query response contains three types of results. Relevant suggested answers. The answers can be either a text excerpt or table excerpt. The answer can be highlighted in the excerpt. Matching FAQs or questions-answer from your FAQ file. Relevant documents. This result type includes an excerpt of the document with the document title. The searched terms can be highlighted in the excerpt. You can specify that the query return only one type of result using the QueryResultTypeFilt

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.query({ xAmzTarget: XAmzTargetQuery.AwsKendraFrontendServiceQuery });
} catch (err) {
  // TODO: Handle 'err' of type Operations.QueryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .query({ xAmzTarget: XAmzTargetQuery.AwsKendraFrontendServiceQuery })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetQuery](src/models/xamz-target-query.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.query(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.QueryError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.query(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.QueryError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKendraError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>rescore(request: Operations.RescoreRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.RescoreError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Rescores or re-ranks search results from a search service such as OpenSearch (self managed). You use the semantic search capabilities of Amazon Kendra Intelligent Ranking to improve the search service's results.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.rescore({ xAmzTarget: XAmzTargetRescore.AwsKendraRerankingFrontendServiceRescore });
} catch (err) {
  // TODO: Handle 'err' of type Operations.RescoreError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .rescore({ xAmzTarget: XAmzTargetRescore.AwsKendraRerankingFrontendServiceRescore })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetRescore](src/models/xamz-target-rescore.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.rescore(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.RescoreError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.rescore(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.RescoreError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKendraError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>retrieve(request: Operations.RetrieveRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.RetrieveError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves relevant passages or text excerpts given an input query. This API is similar to the Query API. However, by default, the Query API only returns excerpt passages of up to 100 token words. With the Retrieve API, you can retrieve longer passages of up to 200 token words and up to 100 semantically relevant passages. This doesn't include question-answer or FAQ type responses from your index. The passages are text excerpts that can be semantically extracted from multiple documents and multiple parts of the same document. If in extreme cases your documents produce zero passages using the Retrieve API, you can alternatively use the Query API and its types of responses. You can also do the following: Override boosting at the index level Filter based on document fields or attributes Filter based on the user or their group access to documents View the confidence score bucket for a retrieved passage result. The confidence bucket provides a relative ranking that indicates how confident Amazon Kendra is that the response is relevant to the query. Confidence score buckets are currently available only for English. You can also include certain fields in the response that might provide usef

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.retrieve({ xAmzTarget: XAmzTargetRetrieve.AwsKendraFrontendServiceRetrieve });
} catch (err) {
  // TODO: Handle 'err' of type Operations.RetrieveError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .retrieve({ xAmzTarget: XAmzTargetRetrieve.AwsKendraFrontendServiceRetrieve })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetRetrieve](src/models/xamz-target-retrieve.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.retrieve(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.RetrieveError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.retrieve(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.RetrieveError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKendraError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>submitFeedback(request: Operations.SubmitFeedbackRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.SubmitFeedbackError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Enables you to provide feedback to Amazon Kendra to improve the performance of your index. SubmitFeedback is currently not supported in the Amazon Web Services GovCloud (US-West) region.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.submitFeedback({
    xAmzTarget: XAmzTargetSubmitFeedback.AwsKendraFrontendServiceSubmitFeedback,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.SubmitFeedbackError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .submitFeedback({ xAmzTarget: XAmzTargetSubmitFeedback.AwsKendraFrontendServiceSubmitFeedback })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetSubmitFeedback](src/models/xamz-target-submit-feedback.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.submitFeedback(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.SubmitFeedbackError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.submitFeedback(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.SubmitFeedbackError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKendraError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>tagResource(request: Operations.TagResourceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.TagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds the specified tag to the specified index, FAQ, data source, or other resource. If the tag already exists, the existing value is replaced with the new value.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.tagResource({
    xAmzTarget: XAmzTargetTagResource.AwsKendraFrontendServiceTagResource,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.TagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .tagResource({ xAmzTarget: XAmzTargetTagResource.AwsKendraFrontendServiceTagResource })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetTagResource](src/models/xamz-target-tag-resource.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.tagResource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.TagResourceError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.tagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.TagResourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKendraError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>untagResource(request: Operations.UntagResourceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.UntagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes a tag from an index, FAQ, data source, or other resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.untagResource({
    xAmzTarget: XAmzTargetUntagResource.AwsKendraFrontendServiceUntagResource,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.UntagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .untagResource({ xAmzTarget: XAmzTargetUntagResource.AwsKendraFrontendServiceUntagResource })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUntagResource](src/models/xamz-target-untag-resource.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.untagResource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.UntagResourceError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.untagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.UntagResourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKendraError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateQuerySuggestionsConfig(request: Operations.UpdateQuerySuggestionsConfigRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.UpdateQuerySuggestionsConfigError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the settings of query suggestions for an index. Amazon Kendra supports partial updates, so you only need to provide the fields you want to update. If an update is currently processing, you need to wait for the update to finish before making another update. Updates to query suggestions settings might not take effect right away. The time for your updated settings to take effect depends on the updates made and the number of search queries in your index. You can still enable/disable query suggestions at any time. UpdateQuerySuggestionsConfig is currently not supported in the Amazon Web Services GovCloud (US-West) region.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.updateQuerySuggestionsConfig({
    xAmzTarget: XAmzTargetUpdateQuerySuggestionsConfig.AwsKendraFrontendServiceUpdateQuerySuggestionsConfig,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.UpdateQuerySuggestionsConfigError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .updateQuerySuggestionsConfig({
    xAmzTarget: XAmzTargetUpdateQuerySuggestionsConfig.AwsKendraFrontendServiceUpdateQuerySuggestionsConfig,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateQuerySuggestionsConfig](src/models/xamz-target-update-query-suggestions-config.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.updateQuerySuggestionsConfig(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.UpdateQuerySuggestionsConfigError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.updateQuerySuggestionsConfig(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.UpdateQuerySuggestionsConfigError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKendraError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## PrincipalMapping

> Source: [PrincipalMapping](src/resources/principal-mapping.ts)

<details>
<summary><code>deletePrincipalMapping(request: PrincipalMapping.DeletePrincipalMappingRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, PrincipalMapping.DeletePrincipalMappingError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a group so that all users that belong to the group can no longer access documents only available to that group. For example, after deleting the group "Summer Interns", all interns who belonged to that group no longer see intern-only documents in their search results. If you want to delete or replace users or sub groups of a group, you need to use the PutPrincipalMapping operation. For example, if a user in the group "Engineering" leaves the engineering team and another user takes their place, you provide an updated list of users or sub groups that belong to the "Engineering" group when calling PutPrincipalMapping. You can update your internal list of users or sub groups and input this list when calling PutPrincipalMapping. DeletePrincipalMapping is currently not supported in the Amazon Web Services GovCloud (US-West) region.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.principalMapping.deletePrincipalMapping({
    xAmzTarget:
      XAmzTargetAwsKendraFrontendServicePrincipalMappingApi.AwsKendraFrontendServiceDeletePrincipalMapping,
  });
} catch (err) {
  // TODO: Handle 'err' of type PrincipalMapping.DeletePrincipalMappingError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.principalMapping
  .deletePrincipalMapping({
    xAmzTarget:
      XAmzTargetAwsKendraFrontendServicePrincipalMappingApi.AwsKendraFrontendServiceDeletePrincipalMapping,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsKendraFrontendServicePrincipalMappingApi](src/models/xamz-target-aws-kendra-frontend-service-principal-mapping-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.principalMapping.deletePrincipalMapping(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[PrincipalMapping.DeletePrincipalMappingError](src/resources/principal-mapping.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.principalMapping.deletePrincipalMapping(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, PrincipalMapping.DeletePrincipalMappingError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKendraError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describePrincipalMapping(request: PrincipalMapping.DescribePrincipalMappingRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, PrincipalMapping.DescribePrincipalMappingError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes the processing of PUT and DELETE actions for mapping users to their groups. This includes information on the status of actions currently processing or yet to be processed, when actions were last updated, when actions were received by Amazon Kendra, the latest action that should process and apply after other actions, and useful error messages if an action could not be processed. DescribePrincipalMapping is currently not supported in the Amazon Web Services GovCloud (US-West) region.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.principalMapping.describePrincipalMapping({
    xAmzTarget: XAmzTargetDescribePrincipalMapping.AwsKendraFrontendServiceDescribePrincipalMapping,
  });
} catch (err) {
  // TODO: Handle 'err' of type PrincipalMapping.DescribePrincipalMappingError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.principalMapping
  .describePrincipalMapping({
    xAmzTarget: XAmzTargetDescribePrincipalMapping.AwsKendraFrontendServiceDescribePrincipalMapping,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribePrincipalMapping](src/models/xamz-target-describe-principal-mapping.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.principalMapping.describePrincipalMapping(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[PrincipalMapping.DescribePrincipalMappingError](src/resources/principal-mapping.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.principalMapping.describePrincipalMapping(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, PrincipalMapping.DescribePrincipalMappingError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKendraError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putPrincipalMapping(request: PrincipalMapping.PutPrincipalMappingRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, PrincipalMapping.PutPrincipalMappingError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Maps users to their groups so that you only need to provide the user ID when you issue the query. You can also map sub groups to groups. For example, the group "Company Intellectual Property Teams" includes sub groups "Research" and "Engineering". These sub groups include their own list of users or people who work in these teams. Only users who work in research and engineering, and therefore belong in the intellectual property group, can see top-secret company documents in their search results. This is useful for user context filtering, where search results are filtered based on the user or their group access to documents. For more information, see Filtering on user context. If more than five PUT actions for a group are currently processing, a validation exception is thrown.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.principalMapping.putPrincipalMapping({
    xAmzTarget: XAmzTargetPutPrincipalMapping.AwsKendraFrontendServicePutPrincipalMapping,
  });
} catch (err) {
  // TODO: Handle 'err' of type PrincipalMapping.PutPrincipalMappingError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.principalMapping
  .putPrincipalMapping({
    xAmzTarget: XAmzTargetPutPrincipalMapping.AwsKendraFrontendServicePutPrincipalMapping,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutPrincipalMapping](src/models/xamz-target-put-principal-mapping.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.principalMapping.putPrincipalMapping(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[PrincipalMapping.PutPrincipalMappingError](src/resources/principal-mapping.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.principalMapping.putPrincipalMapping(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, PrincipalMapping.PutPrincipalMappingError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKendraError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Queries

> Source: [Queries](src/resources/queries.ts)

<details>
<summary><code>query2(request: Queries.Query2Request, options?: RequestOptions): ApiPromise&lt;undefined, Queries.Query2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Searches an index given an input query. If you are working with large language models (LLMs) or implementing retrieval augmented generation (RAG) systems, you can use Amazon Kendra's Retrieve API, which can return longer semantically relevant passages. We recommend using the Retrieve API instead of filing a service limit increase to increase the Query API document excerpt length. You can configure boosting or relevance tuning at the query level to override boosting at the index level, filter based on document fields/attributes and faceted search, and filter based on the user or their group access to documents. You can also include certain fields in the response that might provide useful additional information. A query response contains three types of results. Relevant suggested answers. The answers can be either a text excerpt or table excerpt. The answer can be highlighted in the excerpt. Matching FAQs or questions-answer from your FAQ file. Relevant documents. This result type includes an excerpt of the document with the document title. The searched terms can be highlighted in the excerpt. You can specify that the query return only one type of result using the QueryResultTypeFilt

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.queries.query2({ xAmzTarget: XAmzTargetQuery.AwsKendraFrontendServiceQuery });
} catch (err) {
  // TODO: Handle 'err' of type Queries.Query2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.queries
  .query2({ xAmzTarget: XAmzTargetQuery.AwsKendraFrontendServiceQuery })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetQuery](src/models/xamz-target-query.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.queries.query2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Queries.Query2Error](src/resources/queries.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.queries.query2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Queries.Query2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKendraError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>retrieve2(request: Queries.Retrieve2Request, options?: RequestOptions): ApiPromise&lt;undefined, Queries.Retrieve2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves relevant passages or text excerpts given an input query. This API is similar to the Query API. However, by default, the Query API only returns excerpt passages of up to 100 token words. With the Retrieve API, you can retrieve longer passages of up to 200 token words and up to 100 semantically relevant passages. This doesn't include question-answer or FAQ type responses from your index. The passages are text excerpts that can be semantically extracted from multiple documents and multiple parts of the same document. If in extreme cases your documents produce zero passages using the Retrieve API, you can alternatively use the Query API and its types of responses. You can also do the following: Override boosting at the index level Filter based on document fields or attributes Filter based on the user or their group access to documents View the confidence score bucket for a retrieved passage result. The confidence bucket provides a relative ranking that indicates how confident Amazon Kendra is that the response is relevant to the query. Confidence score buckets are currently available only for English. You can also include certain fields in the response that might provide usef

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.queries.retrieve2({ xAmzTarget: XAmzTargetRetrieve.AwsKendraFrontendServiceRetrieve });
} catch (err) {
  // TODO: Handle 'err' of type Queries.Retrieve2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.queries
  .retrieve2({ xAmzTarget: XAmzTargetRetrieve.AwsKendraFrontendServiceRetrieve })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetRetrieve](src/models/xamz-target-retrieve.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.queries.retrieve2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Queries.Retrieve2Error](src/resources/queries.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.queries.retrieve2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Queries.Retrieve2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKendraError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## QuerySuggestions

> Source: [QuerySuggestions](src/resources/query-suggestions.ts)

<details>
<summary><code>getQuerySuggestions(request: QuerySuggestions.GetQuerySuggestionsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, QuerySuggestions.GetQuerySuggestionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Fetches the queries that are suggested to your users. GetQuerySuggestions is currently not supported in the Amazon Web Services GovCloud (US-West) region.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.querySuggestions.getQuerySuggestions({
    xAmzTarget:
      XAmzTargetAwsKendraFrontendServiceQuerySuggestionsApi.AwsKendraFrontendServiceGetQuerySuggestions,
  });
} catch (err) {
  // TODO: Handle 'err' of type QuerySuggestions.GetQuerySuggestionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.querySuggestions
  .getQuerySuggestions({
    xAmzTarget:
      XAmzTargetAwsKendraFrontendServiceQuerySuggestionsApi.AwsKendraFrontendServiceGetQuerySuggestions,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsKendraFrontendServiceQuerySuggestionsApi](src/models/xamz-target-aws-kendra-frontend-service-query-suggestions-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.querySuggestions.getQuerySuggestions(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[QuerySuggestions.GetQuerySuggestionsError](src/resources/query-suggestions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.querySuggestions.getQuerySuggestions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, QuerySuggestions.GetQuerySuggestionsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKendraError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## QuerySuggestionsBlockList

> Source: [QuerySuggestionsBlockList](src/resources/query-suggestions-block-list.ts)

<details>
<summary><code>createQuerySuggestionsBlockList(request: QuerySuggestionsBlockList.CreateQuerySuggestionsBlockListRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, QuerySuggestionsBlockList.CreateQuerySuggestionsBlockListError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a block list to exlcude certain queries from suggestions. Any query that contains words or phrases specified in the block list is blocked or filtered out from being shown as a suggestion. You need to provide the file location of your block list text file in your S3 bucket. In your text file, enter each block word or phrase on a separate line. For information on the current quota limits for block lists, see Quotas for Amazon Kendra. CreateQuerySuggestionsBlockList is currently not supported in the Amazon Web Services GovCloud (US-West) region. For an example of creating a block list for query suggestions using the Python SDK, see Query suggestions block list.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.querySuggestionsBlockList.createQuerySuggestionsBlockList({
    xAmzTarget:
      XAmzTargetAwsKendraFrontendServiceQuerySuggestionsBlockListApi.AwsKendraFrontendServiceCreateQuerySuggestionsBlockList,
  });
} catch (err) {
  // TODO: Handle 'err' of type QuerySuggestionsBlockList.CreateQuerySuggestionsBlockListError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.querySuggestionsBlockList
  .createQuerySuggestionsBlockList({
    xAmzTarget:
      XAmzTargetAwsKendraFrontendServiceQuerySuggestionsBlockListApi.AwsKendraFrontendServiceCreateQuerySuggestionsBlockList,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsKendraFrontendServiceQuerySuggestionsBlockListApi](src/models/xamz-target-aws-kendra-frontend-service-query-suggestions-block-list-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.querySuggestionsBlockList.createQuerySuggestionsBlockList(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[QuerySuggestionsBlockList.CreateQuerySuggestionsBlockListError](src/resources/query-suggestions-block-list.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.querySuggestionsBlockList.createQuerySuggestionsBlockList(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, QuerySuggestionsBlockList.CreateQuerySuggestionsBlockListError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKendraError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteQuerySuggestionsBlockList(request: QuerySuggestionsBlockList.DeleteQuerySuggestionsBlockListRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, QuerySuggestionsBlockList.DeleteQuerySuggestionsBlockListError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a block list used for query suggestions for an index. A deleted block list might not take effect right away. Amazon Kendra needs to refresh the entire suggestions list to add back the queries that were previously blocked. DeleteQuerySuggestionsBlockList is currently not supported in the Amazon Web Services GovCloud (US-West) region.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.querySuggestionsBlockList.deleteQuerySuggestionsBlockList({
    xAmzTarget:
      XAmzTargetDeleteQuerySuggestionsBlockList.AwsKendraFrontendServiceDeleteQuerySuggestionsBlockList,
  });
} catch (err) {
  // TODO: Handle 'err' of type QuerySuggestionsBlockList.DeleteQuerySuggestionsBlockListError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.querySuggestionsBlockList
  .deleteQuerySuggestionsBlockList({
    xAmzTarget:
      XAmzTargetDeleteQuerySuggestionsBlockList.AwsKendraFrontendServiceDeleteQuerySuggestionsBlockList,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteQuerySuggestionsBlockList](src/models/xamz-target-delete-query-suggestions-block-list.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.querySuggestionsBlockList.deleteQuerySuggestionsBlockList(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[QuerySuggestionsBlockList.DeleteQuerySuggestionsBlockListError](src/resources/query-suggestions-block-list.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.querySuggestionsBlockList.deleteQuerySuggestionsBlockList(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, QuerySuggestionsBlockList.DeleteQuerySuggestionsBlockListError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKendraError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeQuerySuggestionsBlockList(request: QuerySuggestionsBlockList.DescribeQuerySuggestionsBlockListRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, QuerySuggestionsBlockList.DescribeQuerySuggestionsBlockListError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about a block list used for query suggestions for an index. This is used to check the current settings that are applied to a block list. DescribeQuerySuggestionsBlockList is currently not supported in the Amazon Web Services GovCloud (US-West) region.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.querySuggestionsBlockList.describeQuerySuggestionsBlockList({
    xAmzTarget:
      XAmzTargetDescribeQuerySuggestionsBlockList.AwsKendraFrontendServiceDescribeQuerySuggestionsBlockList,
  });
} catch (err) {
  // TODO: Handle 'err' of type QuerySuggestionsBlockList.DescribeQuerySuggestionsBlockListError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.querySuggestionsBlockList
  .describeQuerySuggestionsBlockList({
    xAmzTarget:
      XAmzTargetDescribeQuerySuggestionsBlockList.AwsKendraFrontendServiceDescribeQuerySuggestionsBlockList,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeQuerySuggestionsBlockList](src/models/xamz-target-describe-query-suggestions-block-list.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.querySuggestionsBlockList.describeQuerySuggestionsBlockList(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[QuerySuggestionsBlockList.DescribeQuerySuggestionsBlockListError](src/resources/query-suggestions-block-list.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.querySuggestionsBlockList.describeQuerySuggestionsBlockList(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, QuerySuggestionsBlockList.DescribeQuerySuggestionsBlockListError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKendraError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listQuerySuggestionsBlockLists(request: QuerySuggestionsBlockList.ListQuerySuggestionsBlockListsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, QuerySuggestionsBlockList.ListQuerySuggestionsBlockListsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the block lists used for query suggestions for an index. For information on the current quota limits for block lists, see Quotas for Amazon Kendra. ListQuerySuggestionsBlockLists is currently not supported in the Amazon Web Services GovCloud (US-West) region.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.querySuggestionsBlockList.listQuerySuggestionsBlockLists({
    xAmzTarget:
      XAmzTargetListQuerySuggestionsBlockLists.AwsKendraFrontendServiceListQuerySuggestionsBlockLists,
  });
} catch (err) {
  // TODO: Handle 'err' of type QuerySuggestionsBlockList.ListQuerySuggestionsBlockListsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.querySuggestionsBlockList
  .listQuerySuggestionsBlockLists({
    xAmzTarget:
      XAmzTargetListQuerySuggestionsBlockLists.AwsKendraFrontendServiceListQuerySuggestionsBlockLists,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListQuerySuggestionsBlockLists](src/models/xamz-target-list-query-suggestions-block-lists.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.querySuggestionsBlockList.listQuerySuggestionsBlockLists(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[QuerySuggestionsBlockList.ListQuerySuggestionsBlockListsError](src/resources/query-suggestions-block-list.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.querySuggestionsBlockList.listQuerySuggestionsBlockLists(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, QuerySuggestionsBlockList.ListQuerySuggestionsBlockListsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKendraError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateQuerySuggestionsBlockList(request: QuerySuggestionsBlockList.UpdateQuerySuggestionsBlockListRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, QuerySuggestionsBlockList.UpdateQuerySuggestionsBlockListError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a block list used for query suggestions for an index. Updates to a block list might not take effect right away. Amazon Kendra needs to refresh the entire suggestions list to apply any updates to the block list. Other changes not related to the block list apply immediately. If a block list is updating, then you need to wait for the first update to finish before submitting another update. Amazon Kendra supports partial updates, so you only need to provide the fields you want to update. UpdateQuerySuggestionsBlockList is currently not supported in the Amazon Web Services GovCloud (US-West) region.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.querySuggestionsBlockList.updateQuerySuggestionsBlockList({
    xAmzTarget:
      XAmzTargetUpdateQuerySuggestionsBlockList.AwsKendraFrontendServiceUpdateQuerySuggestionsBlockList,
  });
} catch (err) {
  // TODO: Handle 'err' of type QuerySuggestionsBlockList.UpdateQuerySuggestionsBlockListError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.querySuggestionsBlockList
  .updateQuerySuggestionsBlockList({
    xAmzTarget:
      XAmzTargetUpdateQuerySuggestionsBlockList.AwsKendraFrontendServiceUpdateQuerySuggestionsBlockList,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateQuerySuggestionsBlockList](src/models/xamz-target-update-query-suggestions-block-list.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.querySuggestionsBlockList.updateQuerySuggestionsBlockList(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[QuerySuggestionsBlockList.UpdateQuerySuggestionsBlockListError](src/resources/query-suggestions-block-list.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.querySuggestionsBlockList.updateQuerySuggestionsBlockList(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, QuerySuggestionsBlockList.UpdateQuerySuggestionsBlockListError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKendraError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## RescoreExecutionPlan

> Source: [RescoreExecutionPlan](src/resources/rescore-execution-plan.ts)

<details>
<summary><code>createRescoreExecutionPlan(request: RescoreExecutionPlan.CreateRescoreExecutionPlanRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, RescoreExecutionPlan.CreateRescoreExecutionPlanError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a rescore execution plan. A rescore execution plan is an Amazon Kendra Intelligent Ranking resource used for provisioning the Rescore API. You set the number of capacity units that you require for Amazon Kendra Intelligent Ranking to rescore or re-rank a search service's results. For an example of using the CreateRescoreExecutionPlan API, including using the Python and Java SDKs, see Semantically ranking a search service's results.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.rescoreExecutionPlan.createRescoreExecutionPlan({
    xAmzTarget:
      XAmzTargetAwsKendraFrontendServiceRescoreExecutionPlanApi.AwsKendraRerankingFrontendServiceCreateRescoreExecutionPlan,
  });
} catch (err) {
  // TODO: Handle 'err' of type RescoreExecutionPlan.CreateRescoreExecutionPlanError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.rescoreExecutionPlan
  .createRescoreExecutionPlan({
    xAmzTarget:
      XAmzTargetAwsKendraFrontendServiceRescoreExecutionPlanApi.AwsKendraRerankingFrontendServiceCreateRescoreExecutionPlan,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsKendraFrontendServiceRescoreExecutionPlanApi](src/models/xamz-target-aws-kendra-frontend-service-rescore-execution-plan-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.rescoreExecutionPlan.createRescoreExecutionPlan(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[RescoreExecutionPlan.CreateRescoreExecutionPlanError](src/resources/rescore-execution-plan.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.rescoreExecutionPlan.createRescoreExecutionPlan(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, RescoreExecutionPlan.CreateRescoreExecutionPlanError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKendraError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteRescoreExecutionPlan(request: RescoreExecutionPlan.DeleteRescoreExecutionPlanRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, RescoreExecutionPlan.DeleteRescoreExecutionPlanError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a rescore execution plan. A rescore execution plan is an Amazon Kendra Intelligent Ranking resource used for provisioning the Rescore API.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.rescoreExecutionPlan.deleteRescoreExecutionPlan({
    xAmzTarget:
      XAmzTargetDeleteRescoreExecutionPlan.AwsKendraRerankingFrontendServiceDeleteRescoreExecutionPlan,
  });
} catch (err) {
  // TODO: Handle 'err' of type RescoreExecutionPlan.DeleteRescoreExecutionPlanError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.rescoreExecutionPlan
  .deleteRescoreExecutionPlan({
    xAmzTarget:
      XAmzTargetDeleteRescoreExecutionPlan.AwsKendraRerankingFrontendServiceDeleteRescoreExecutionPlan,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteRescoreExecutionPlan](src/models/xamz-target-delete-rescore-execution-plan.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.rescoreExecutionPlan.deleteRescoreExecutionPlan(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[RescoreExecutionPlan.DeleteRescoreExecutionPlanError](src/resources/rescore-execution-plan.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.rescoreExecutionPlan.deleteRescoreExecutionPlan(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, RescoreExecutionPlan.DeleteRescoreExecutionPlanError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKendraError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeRescoreExecutionPlan(request: RescoreExecutionPlan.DescribeRescoreExecutionPlanRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, RescoreExecutionPlan.DescribeRescoreExecutionPlanError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about a rescore execution plan. A rescore execution plan is an Amazon Kendra Intelligent Ranking resource used for provisioning the Rescore API.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.rescoreExecutionPlan.describeRescoreExecutionPlan({
    xAmzTarget:
      XAmzTargetDescribeRescoreExecutionPlan.AwsKendraRerankingFrontendServiceDescribeRescoreExecutionPlan,
  });
} catch (err) {
  // TODO: Handle 'err' of type RescoreExecutionPlan.DescribeRescoreExecutionPlanError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.rescoreExecutionPlan
  .describeRescoreExecutionPlan({
    xAmzTarget:
      XAmzTargetDescribeRescoreExecutionPlan.AwsKendraRerankingFrontendServiceDescribeRescoreExecutionPlan,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeRescoreExecutionPlan](src/models/xamz-target-describe-rescore-execution-plan.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.rescoreExecutionPlan.describeRescoreExecutionPlan(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[RescoreExecutionPlan.DescribeRescoreExecutionPlanError](src/resources/rescore-execution-plan.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.rescoreExecutionPlan.describeRescoreExecutionPlan(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, RescoreExecutionPlan.DescribeRescoreExecutionPlanError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKendraError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listRescoreExecutionPlans(request: RescoreExecutionPlan.ListRescoreExecutionPlansRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, RescoreExecutionPlan.ListRescoreExecutionPlansError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists your rescore execution plans. A rescore execution plan is an Amazon Kendra Intelligent Ranking resource used for provisioning the Rescore API.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.rescoreExecutionPlan.listRescoreExecutionPlans({
    xAmzTarget:
      XAmzTargetListRescoreExecutionPlans.AwsKendraRerankingFrontendServiceListRescoreExecutionPlans,
  });
} catch (err) {
  // TODO: Handle 'err' of type RescoreExecutionPlan.ListRescoreExecutionPlansError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.rescoreExecutionPlan
  .listRescoreExecutionPlans({
    xAmzTarget:
      XAmzTargetListRescoreExecutionPlans.AwsKendraRerankingFrontendServiceListRescoreExecutionPlans,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListRescoreExecutionPlans](src/models/xamz-target-list-rescore-execution-plans.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.rescoreExecutionPlan.listRescoreExecutionPlans(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[RescoreExecutionPlan.ListRescoreExecutionPlansError](src/resources/rescore-execution-plan.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.rescoreExecutionPlan.listRescoreExecutionPlans(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, RescoreExecutionPlan.ListRescoreExecutionPlansError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKendraError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateRescoreExecutionPlan(request: RescoreExecutionPlan.UpdateRescoreExecutionPlanRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, RescoreExecutionPlan.UpdateRescoreExecutionPlanError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a rescore execution plan. A rescore execution plan is an Amazon Kendra Intelligent Ranking resource used for provisioning the Rescore API. You can update the number of capacity units you require for Amazon Kendra Intelligent Ranking to rescore or re-rank a search service's results.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.rescoreExecutionPlan.updateRescoreExecutionPlan({
    xAmzTarget:
      XAmzTargetUpdateRescoreExecutionPlan.AwsKendraRerankingFrontendServiceUpdateRescoreExecutionPlan,
  });
} catch (err) {
  // TODO: Handle 'err' of type RescoreExecutionPlan.UpdateRescoreExecutionPlanError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.rescoreExecutionPlan
  .updateRescoreExecutionPlan({
    xAmzTarget:
      XAmzTargetUpdateRescoreExecutionPlan.AwsKendraRerankingFrontendServiceUpdateRescoreExecutionPlan,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateRescoreExecutionPlan](src/models/xamz-target-update-rescore-execution-plan.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.rescoreExecutionPlan.updateRescoreExecutionPlan(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[RescoreExecutionPlan.UpdateRescoreExecutionPlanError](src/resources/rescore-execution-plan.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.rescoreExecutionPlan.updateRescoreExecutionPlan(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, RescoreExecutionPlan.UpdateRescoreExecutionPlanError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKendraError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Thesaurus

> Source: [Thesaurus](src/resources/thesaurus.ts)

<details>
<summary><code>createThesaurus(request: Thesaurus.CreateThesaurusRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Thesaurus.CreateThesaurusError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a thesaurus for an index. The thesaurus contains a list of synonyms in Solr format. For an example of adding a thesaurus file to an index, see Adding custom synonyms to an index.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.thesaurus.createThesaurus({
    xAmzTarget: XAmzTargetAwsKendraFrontendServiceThesaurusApi.AwsKendraFrontendServiceCreateThesaurus,
  });
} catch (err) {
  // TODO: Handle 'err' of type Thesaurus.CreateThesaurusError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.thesaurus
  .createThesaurus({
    xAmzTarget: XAmzTargetAwsKendraFrontendServiceThesaurusApi.AwsKendraFrontendServiceCreateThesaurus,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsKendraFrontendServiceThesaurusApi](src/models/xamz-target-aws-kendra-frontend-service-thesaurus-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.thesaurus.createThesaurus(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Thesaurus.CreateThesaurusError](src/resources/thesaurus.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.thesaurus.createThesaurus(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Thesaurus.CreateThesaurusError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKendraError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteThesaurus(request: Thesaurus.DeleteThesaurusRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Thesaurus.DeleteThesaurusError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes an Amazon Kendra thesaurus.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.thesaurus.deleteThesaurus({
    xAmzTarget: XAmzTargetDeleteThesaurus.AwsKendraFrontendServiceDeleteThesaurus,
  });
} catch (err) {
  // TODO: Handle 'err' of type Thesaurus.DeleteThesaurusError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.thesaurus
  .deleteThesaurus({ xAmzTarget: XAmzTargetDeleteThesaurus.AwsKendraFrontendServiceDeleteThesaurus })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteThesaurus](src/models/xamz-target-delete-thesaurus.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.thesaurus.deleteThesaurus(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Thesaurus.DeleteThesaurusError](src/resources/thesaurus.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.thesaurus.deleteThesaurus(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Thesaurus.DeleteThesaurusError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKendraError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeThesaurus(request: Thesaurus.DescribeThesaurusRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Thesaurus.DescribeThesaurusError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about an Amazon Kendra thesaurus.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.thesaurus.describeThesaurus({
    xAmzTarget: XAmzTargetDescribeThesaurus.AwsKendraFrontendServiceDescribeThesaurus,
  });
} catch (err) {
  // TODO: Handle 'err' of type Thesaurus.DescribeThesaurusError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.thesaurus
  .describeThesaurus({ xAmzTarget: XAmzTargetDescribeThesaurus.AwsKendraFrontendServiceDescribeThesaurus })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeThesaurus](src/models/xamz-target-describe-thesaurus.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.thesaurus.describeThesaurus(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Thesaurus.DescribeThesaurusError](src/resources/thesaurus.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.thesaurus.describeThesaurus(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Thesaurus.DescribeThesaurusError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKendraError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listThesauri2(request: Thesaurus.ListThesauri2Request, options?: RequestOptions): ApiPromise&lt;undefined, Thesaurus.ListThesauri2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the thesauri for an index.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.thesaurus.listThesauri2({
    xAmzTarget: XAmzTargetListThesauri.AwsKendraFrontendServiceListThesauri,
  });
} catch (err) {
  // TODO: Handle 'err' of type Thesaurus.ListThesauri2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.thesaurus
  .listThesauri2({ xAmzTarget: XAmzTargetListThesauri.AwsKendraFrontendServiceListThesauri })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListThesauri](src/models/xamz-target-list-thesauri.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.thesaurus.listThesauri2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Thesaurus.ListThesauri2Error](src/resources/thesaurus.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.thesaurus.listThesauri2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Thesaurus.ListThesauri2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKendraError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateThesaurus(request: Thesaurus.UpdateThesaurusRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Thesaurus.UpdateThesaurusError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a thesaurus for an index.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.thesaurus.updateThesaurus({
    xAmzTarget: XAmzTargetUpdateThesaurus.AwsKendraFrontendServiceUpdateThesaurus,
  });
} catch (err) {
  // TODO: Handle 'err' of type Thesaurus.UpdateThesaurusError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.thesaurus
  .updateThesaurus({ xAmzTarget: XAmzTargetUpdateThesaurus.AwsKendraFrontendServiceUpdateThesaurus })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateThesaurus](src/models/xamz-target-update-thesaurus.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.thesaurus.updateThesaurus(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Thesaurus.UpdateThesaurusError](src/resources/thesaurus.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.thesaurus.updateThesaurus(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Thesaurus.UpdateThesaurusError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKendraError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

