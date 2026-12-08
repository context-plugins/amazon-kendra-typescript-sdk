import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListQuerySuggestionsBlockLists = {
  AwsKendraFrontendServiceListQuerySuggestionsBlockLists:
    "AWSKendraFrontendService.ListQuerySuggestionsBlockLists",
} as const;
export type XAmzTargetListQuerySuggestionsBlockLists =
  | (typeof XAmzTargetListQuerySuggestionsBlockLists)[keyof typeof XAmzTargetListQuerySuggestionsBlockLists]
  | (string & {});

export const xAmzTargetListQuerySuggestionsBlockListsSchema: EnumSchema<XAmzTargetListQuerySuggestionsBlockLists> =
  s.enumOf<XAmzTargetListQuerySuggestionsBlockLists>(XAmzTargetListQuerySuggestionsBlockLists);
