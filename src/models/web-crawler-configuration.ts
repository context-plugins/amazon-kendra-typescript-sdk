import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  authenticationConfigurationSchema,
  type AuthenticationConfiguration,
} from "./authentication-configuration.js";
import { proxyConfigurationSchema, type ProxyConfiguration } from "./proxy-configuration.js";
import { urlsSchema, type Urls } from "./urls.js";

export type WebCrawlerConfiguration = {
  urls: Urls;
  /**
   * The 'depth' or number of levels from the seed level to crawl. For example, the seed URL page is
   * depth 1 and any hyperlinks on this page that are also crawled are depth 2.
   */
  crawlDepth?: number;
  /**
   * The maximum number of URLs on a web page to include when crawling a website. This number is per
   * web page. As a website’s web pages are crawled, any URLs the web pages link to are also
   * crawled. URLs on a web page are crawled in order of appearance. The default maximum links per
   * page is 100.
   */
  maxLinksPerPage?: number;
  /**
   * The maximum size (in MB) of a web page or attachment to crawl. Files larger than this size (in
   * MB) are skipped/not crawled. The default maximum size of a web page or attachment is set to 50
   * MB.
   */
  maxContentSizePerPageInMegaBytes?: number;
  /**
   * The maximum number of URLs crawled per website host per minute. A minimum of one URL is
   * required. The default maximum number of URLs crawled per website host per minute is 300.
   */
  maxUrlsPerMinuteCrawlRate?: number;
  /**
   * A list of regular expression patterns to include certain URLs to crawl. URLs that match the
   * patterns are included in the index. URLs that don't match the patterns are excluded from the
   * index. If a URL matches both an inclusion and exclusion pattern, the exclusion pattern takes
   * precedence and the URL file isn't included in the index.
   */
  urlInclusionPatterns?: string[];
  /**
   * A list of regular expression patterns to exclude certain URLs to crawl. URLs that match the
   * patterns are excluded from the index. URLs that don't match the patterns are included in the
   * index. If a URL matches both an inclusion and exclusion pattern, the exclusion pattern takes
   * precedence and the URL file isn't included in the index.
   */
  urlExclusionPatterns?: string[];
  proxyConfiguration?: ProxyConfiguration;
  authenticationConfiguration?: AuthenticationConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const webCrawlerConfigurationSchema: Schema<WebCrawlerConfiguration> =
  s.object<WebCrawlerConfiguration>(
    {
      urls: urlsSchema,
      crawlDepth: s.optional(s.int()),
      maxLinksPerPage: s.optional(s.int()),
      maxContentSizePerPageInMegaBytes: s.optional(s.float64()),
      maxUrlsPerMinuteCrawlRate: s.optional(s.int()),
      urlInclusionPatterns: s.optional(s.array(s.string())),
      urlExclusionPatterns: s.optional(s.array(s.string())),
      proxyConfiguration: s.optional(s.lazy(() => proxyConfigurationSchema)),
      authenticationConfiguration: s.optional(s.lazy(() => authenticationConfigurationSchema)),
      _keysMap: {
        urls: "Urls",
        crawlDepth: "CrawlDepth",
        maxLinksPerPage: "MaxLinksPerPage",
        maxContentSizePerPageInMegaBytes: "MaxContentSizePerPageInMegaBytes",
        maxUrlsPerMinuteCrawlRate: "MaxUrlsPerMinuteCrawlRate",
        urlInclusionPatterns: "UrlInclusionPatterns",
        urlExclusionPatterns: "UrlExclusionPatterns",
        proxyConfiguration: "ProxyConfiguration",
        authenticationConfiguration: "AuthenticationConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
