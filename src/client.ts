import { buildAuthSchemes, type AuthSchemes } from "./auth-schemes.js";
import type { ClientOptions } from "./client-options.js";
import { buildCoreClientOptions } from "./core/client-options.js";
import { RawClient } from "./core/raw-client.js";
import * as host from "./core/runtime-environment.js";
import * as s from "./core/validation/index.js";
import { AccessControlConfiguration } from "./resources/access-control-configuration.js";
import { DataSourceSyncJobApi } from "./resources/data-source-sync-job-api.js";
import { DataSources } from "./resources/data-sources.js";
import { Documents } from "./resources/documents.js";
import { Experience } from "./resources/experience.js";
import { Faqs } from "./resources/faqs.js";
import { FeaturedResultsSetApi } from "./resources/featured-results-set-api.js";
import { Indexes } from "./resources/indexes.js";
import { Operations } from "./resources/operations.js";
import { PrincipalMapping } from "./resources/principal-mapping.js";
import { Queries } from "./resources/queries.js";
import { QuerySuggestionsBlockList } from "./resources/query-suggestions-block-list.js";
import { QuerySuggestions } from "./resources/query-suggestions.js";
import { RescoreExecutionPlan } from "./resources/rescore-execution-plan.js";
import { Thesaurus } from "./resources/thesaurus.js";
import { buildServers, type Servers } from "./servers.js";

/**
 * Generated from AWS's published Smithy model for AWSKendraFrontendService. 5 operation(s).
 */
export class AmazonKendraClient {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;
  #accessControlConfiguration?: AccessControlConfiguration;
  #dataSourceSyncJobApi?: DataSourceSyncJobApi;
  #dataSources?: DataSources;
  #documents?: Documents;
  #experience?: Experience;
  #faqs?: Faqs;
  #featuredResultsSetApi?: FeaturedResultsSetApi;
  #indexes?: Indexes;
  #operations?: Operations;
  #principalMapping?: PrincipalMapping;
  #queries?: Queries;
  #querySuggestions?: QuerySuggestions;
  #querySuggestionsBlockList?: QuerySuggestionsBlockList;
  #rescoreExecutionPlan?: RescoreExecutionPlan;
  #thesaurus?: Thesaurus;

  constructor(options: ClientOptions = {}) {
    this.#rawClient = new RawClient({
      ...buildCoreClientOptions(options, "AMAZON_KENDRA_LOG"),
      defaultHeaders: [
        { name: "User-Agent", value: "AmazonKendraClient/0.1.0 TypeScript", schema: s.string() },
        { name: "X-APIMatic-Lang", value: "TypeScript", schema: s.string() },
        { name: "X-APIMatic-Package-Version", value: "0.1.0", schema: s.string() },
        { name: "X-APIMatic-Gen-Version", value: "4.0.0", schema: s.string() },
        { name: "X-APIMatic-OS", value: host.operatingSystem(), schema: s.optional(s.string()) },
        { name: "X-APIMatic-Runtime", value: host.runtimeDescription(), schema: s.optional(s.string()) },
      ],
      defaultQuery: [],
      defaultPathParams: [],
    });

    this.#servers = buildServers(options);

    this.#auth = buildAuthSchemes(options);
  }

  get accessControlConfiguration(): AccessControlConfiguration {
    return (this.#accessControlConfiguration ??= new AccessControlConfiguration(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get dataSourceSyncJobApi(): DataSourceSyncJobApi {
    return (this.#dataSourceSyncJobApi ??= new DataSourceSyncJobApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get dataSources(): DataSources {
    return (this.#dataSources ??= new DataSources(this.#rawClient, this.#servers, this.#auth));
  }

  get documents(): Documents {
    return (this.#documents ??= new Documents(this.#rawClient, this.#servers, this.#auth));
  }

  get experience(): Experience {
    return (this.#experience ??= new Experience(this.#rawClient, this.#servers, this.#auth));
  }

  get faqs(): Faqs {
    return (this.#faqs ??= new Faqs(this.#rawClient, this.#servers, this.#auth));
  }

  get featuredResultsSetApi(): FeaturedResultsSetApi {
    return (this.#featuredResultsSetApi ??= new FeaturedResultsSetApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get indexes(): Indexes {
    return (this.#indexes ??= new Indexes(this.#rawClient, this.#servers, this.#auth));
  }

  get operations(): Operations {
    return (this.#operations ??= new Operations(this.#rawClient, this.#servers, this.#auth));
  }

  get principalMapping(): PrincipalMapping {
    return (this.#principalMapping ??= new PrincipalMapping(this.#rawClient, this.#servers, this.#auth));
  }

  get queries(): Queries {
    return (this.#queries ??= new Queries(this.#rawClient, this.#servers, this.#auth));
  }

  get querySuggestions(): QuerySuggestions {
    return (this.#querySuggestions ??= new QuerySuggestions(this.#rawClient, this.#servers, this.#auth));
  }

  get querySuggestionsBlockList(): QuerySuggestionsBlockList {
    return (this.#querySuggestionsBlockList ??= new QuerySuggestionsBlockList(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get rescoreExecutionPlan(): RescoreExecutionPlan {
    return (this.#rescoreExecutionPlan ??= new RescoreExecutionPlan(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get thesaurus(): Thesaurus {
    return (this.#thesaurus ??= new Thesaurus(this.#rawClient, this.#servers, this.#auth));
  }
}
