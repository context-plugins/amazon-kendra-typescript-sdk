import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of GitHub service you want to connect to—GitHub Enterprise Cloud (SaaS) or GitHub
 * Enterprise Server (on premises).
 */
export const TypeGitHubConfiguration = {
  Saas: "SAAS",
  OnPremise: "ON_PREMISE",
} as const;
export type TypeGitHubConfiguration =
  | (typeof TypeGitHubConfiguration)[keyof typeof TypeGitHubConfiguration]
  | (string & {});

export const typeGitHubConfigurationSchema: EnumSchema<TypeGitHubConfiguration> =
  s.enumOf<TypeGitHubConfiguration>(TypeGitHubConfiguration);
