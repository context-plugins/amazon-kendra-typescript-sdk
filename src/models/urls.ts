import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { seedUrlConfigurationSchema, type SeedUrlConfiguration } from "./seed-url-configuration.js";
import { siteMapsConfigurationSchema, type SiteMapsConfiguration } from "./site-maps-configuration.js";

export type Urls = {
  seedUrlConfiguration?: SeedUrlConfiguration;
  siteMapsConfiguration?: SiteMapsConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const urlsSchema: Schema<Urls> = s.object<Urls>(
  {
    seedUrlConfiguration: s.optional(s.lazy(() => seedUrlConfigurationSchema)),
    siteMapsConfiguration: s.optional(s.lazy(() => siteMapsConfigurationSchema)),
    _keysMap: {
      seedUrlConfiguration: "SeedUrlConfiguration",
      siteMapsConfiguration: "SiteMapsConfiguration",
    },
  },
  { additionalProperties: s.json() },
);
