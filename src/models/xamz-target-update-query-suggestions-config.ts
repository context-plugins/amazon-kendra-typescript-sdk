import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateQuerySuggestionsConfig = {
  AwsKendraFrontendServiceUpdateQuerySuggestionsConfig:
    "AWSKendraFrontendService.UpdateQuerySuggestionsConfig",
} as const;
export type XAmzTargetUpdateQuerySuggestionsConfig =
  | (typeof XAmzTargetUpdateQuerySuggestionsConfig)[keyof typeof XAmzTargetUpdateQuerySuggestionsConfig]
  | (string & {});

export const xAmzTargetUpdateQuerySuggestionsConfigSchema: EnumSchema<XAmzTargetUpdateQuerySuggestionsConfig> =
  s.enumOf<XAmzTargetUpdateQuerySuggestionsConfig>(XAmzTargetUpdateQuerySuggestionsConfig);
