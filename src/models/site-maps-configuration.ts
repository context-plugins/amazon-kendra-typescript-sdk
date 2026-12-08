import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SiteMapsConfiguration = {
  /**
   * The list of sitemap URLs of the websites you want to crawl. The list can include a maximum of
   * three sitemap URLs.
   */
  siteMaps: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const siteMapsConfigurationSchema: Schema<SiteMapsConfiguration> = s.object<SiteMapsConfiguration>(
  {
    siteMaps: s.array(s.string()),
    _keysMap: {
      siteMaps: "SiteMaps",
    },
  },
  { additionalProperties: s.json() },
);
