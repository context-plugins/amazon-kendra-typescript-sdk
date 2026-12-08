import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { s3PathSchema, type S3Path } from "./s3-path.js";

export type OnPremiseConfiguration = {
  /** The GitHub host URL or API endpoint URL. For example, https://on-prem-host-url/api/v3/ */
  hostUrl: string;
  /**
   * The name of the organization of the GitHub Enterprise Server (on-premises) account you want to
   * connect to. You can find your organization name by logging into GitHub desktop and selecting
   * Your organizations under your profile picture dropdown.
   */
  organizationName: string;
  sslCertificateS3Path: S3Path;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const onPremiseConfigurationSchema: Schema<OnPremiseConfiguration> = s.object<OnPremiseConfiguration>(
  {
    hostUrl: s.string(),
    organizationName: s.string(),
    sslCertificateS3Path: s3PathSchema,
    _keysMap: {
      hostUrl: "HostUrl",
      organizationName: "OrganizationName",
      sslCertificateS3Path: "SslCertificateS3Path",
    },
  },
  { additionalProperties: s.json() },
);
