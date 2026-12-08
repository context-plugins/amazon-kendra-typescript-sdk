import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * You can choose one of the following modes: HOST_ONLY—crawl only the website host names. For
 * example, if the seed URL is "abc.example.com", then only URLs with host name "abc.example.com"
 * are crawled. SUBDOMAINS—crawl the website host names with subdomains. For example, if the seed
 * URL is "abc.example.com", then "a.abc.example.com" and "b.abc.example.com" are also crawled.
 * EVERYTHING—crawl the website host names with subdomains and other domains that the web pages link
 * to. The default mode is set to HOST_ONLY.
 */
export const WebCrawlerMode = {
  HostOnly: "HOST_ONLY",
  Subdomains: "SUBDOMAINS",
  Everything: "EVERYTHING",
} as const;
export type WebCrawlerMode = (typeof WebCrawlerMode)[keyof typeof WebCrawlerMode] | (string & {});

export const webCrawlerModeSchema: EnumSchema<WebCrawlerMode> = s.enumOf<WebCrawlerMode>(WebCrawlerMode);
