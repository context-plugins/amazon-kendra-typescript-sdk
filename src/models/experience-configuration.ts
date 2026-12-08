import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  contentSourceConfigurationSchema,
  type ContentSourceConfiguration,
} from "./content-source-configuration.js";
import {
  userIdentityConfigurationSchema,
  type UserIdentityConfiguration,
} from "./user-identity-configuration.js";

export type ExperienceConfiguration = {
  contentSourceConfiguration?: ContentSourceConfiguration;
  userIdentityConfiguration?: UserIdentityConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const experienceConfigurationSchema: Schema<ExperienceConfiguration> =
  s.object<ExperienceConfiguration>(
    {
      contentSourceConfiguration: s.optional(s.lazy(() => contentSourceConfigurationSchema)),
      userIdentityConfiguration: s.optional(s.lazy(() => userIdentityConfigurationSchema)),
      _keysMap: {
        contentSourceConfiguration: "ContentSourceConfiguration",
        userIdentityConfiguration: "UserIdentityConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
