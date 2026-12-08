import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { webCrawlerModeSchema, type WebCrawlerMode } from "./web-crawler-mode.js";

export type SeedUrlConfiguration = {
  /**
   * The list of seed or starting point URLs of the websites you want to crawl. The list can include
   * a maximum of 100 seed URLs.
   */
  seedUrls: string[];
  /**
   * You can choose one of the following modes: HOST_ONLY—crawl only the website host names. For
   * example, if the seed URL is "abc.example.com", then only URLs with host name "abc.example.com"
   * are crawled. SUBDOMAINS—crawl the website host names with subdomains. For example, if the seed
   * URL is "abc.example.com", then "a.abc.example.com" and "b.abc.example.com" are also crawled.
   * EVERYTHING—crawl the website host names with subdomains and other domains that the web pages
   * link to. The default mode is set to HOST_ONLY.
   */
  webCrawlerMode?: WebCrawlerMode;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const seedUrlConfigurationSchema: Schema<SeedUrlConfiguration> = s.object<SeedUrlConfiguration>(
  {
    seedUrls: s.array(s.string()),
    webCrawlerMode: s.optional(s.lazy(() => webCrawlerModeSchema)),
    _keysMap: {
      seedUrls: "SeedUrls",
      webCrawlerMode: "WebCrawlerMode",
    },
  },
  { additionalProperties: s.json() },
);
