import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  authenticationTypeServiceNowConfigurationSchema,
  type AuthenticationTypeServiceNowConfiguration,
} from "./authentication-type-service-now-configuration.js";
import { serviceNowBuildVersionSchema, type ServiceNowBuildVersion } from "./service-now-build-version.js";
import {
  serviceNowKnowledgeArticleConfigurationSchema,
  type ServiceNowKnowledgeArticleConfiguration,
} from "./service-now-knowledge-article-configuration.js";
import {
  serviceNowServiceCatalogConfigurationSchema,
  type ServiceNowServiceCatalogConfiguration,
} from "./service-now-service-catalog-configuration.js";

export type ServiceNowConfiguration = {
  /**
   * The ServiceNow instance that the data source connects to. The host endpoint should look like
   * the following: {instance}.service-now.com.
   */
  hostUrl: string;
  /**
   * The Amazon Resource Name (ARN) of the Secrets Manager secret that contains the user name and
   * password required to connect to the ServiceNow instance. You can also provide OAuth
   * authentication credentials of user name, password, client ID, and client secret. For more
   * information, see Using a ServiceNow data source.
   */
  secretArn: string;
  /**
   * The identifier of the release that the ServiceNow host is running. If the host is not running
   * the LONDON release, use OTHERS.
   */
  serviceNowBuildVersion: ServiceNowBuildVersion;
  knowledgeArticleConfiguration?: ServiceNowKnowledgeArticleConfiguration;
  serviceCatalogConfiguration?: ServiceNowServiceCatalogConfiguration;
  /**
   * The type of authentication used to connect to the ServiceNow instance. If you choose
   * HTTP_BASIC, Amazon Kendra is authenticated using the user name and password provided in the
   * Secrets Manager secret in the SecretArn field. If you choose OAUTH2, Amazon Kendra is
   * authenticated using the credentials of client ID, client secret, user name and password. When
   * you use OAUTH2 authentication, you must generate a token and a client secret using the
   * ServiceNow console. For more information, see Using a ServiceNow data source.
   */
  authenticationType?: AuthenticationTypeServiceNowConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serviceNowConfigurationSchema: Schema<ServiceNowConfiguration> =
  s.object<ServiceNowConfiguration>(
    {
      hostUrl: s.string(),
      secretArn: s.string(),
      serviceNowBuildVersion: serviceNowBuildVersionSchema,
      knowledgeArticleConfiguration: s.optional(s.lazy(() => serviceNowKnowledgeArticleConfigurationSchema)),
      serviceCatalogConfiguration: s.optional(s.lazy(() => serviceNowServiceCatalogConfigurationSchema)),
      authenticationType: s.optional(s.lazy(() => authenticationTypeServiceNowConfigurationSchema)),
      _keysMap: {
        hostUrl: "HostUrl",
        secretArn: "SecretArn",
        serviceNowBuildVersion: "ServiceNowBuildVersion",
        knowledgeArticleConfiguration: "KnowledgeArticleConfiguration",
        serviceCatalogConfiguration: "ServiceCatalogConfiguration",
        authenticationType: "AuthenticationType",
      },
    },
    { additionalProperties: s.json() },
  );
