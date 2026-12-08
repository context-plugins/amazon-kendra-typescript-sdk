import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SaaSConfiguration = {
  /**
   * The name of the organization of the GitHub Enterprise Cloud (SaaS) account you want to connect
   * to. You can find your organization name by logging into GitHub desktop and selecting Your
   * organizations under your profile picture dropdown.
   */
  organizationName: string;
  /** The GitHub host URL or API endpoint URL. For example, https://api.github.com. */
  hostUrl: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const saaSConfigurationSchema: Schema<SaaSConfiguration> = s.object<SaaSConfiguration>(
  {
    organizationName: s.string(),
    hostUrl: s.string(),
    _keysMap: {
      organizationName: "OrganizationName",
      hostUrl: "HostUrl",
    },
  },
  { additionalProperties: s.json() },
);
