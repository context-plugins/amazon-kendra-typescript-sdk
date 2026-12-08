import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListEntityPersonas = {
  AwsKendraFrontendServiceListEntityPersonas: "AWSKendraFrontendService.ListEntityPersonas",
} as const;
export type XAmzTargetListEntityPersonas =
  | (typeof XAmzTargetListEntityPersonas)[keyof typeof XAmzTargetListEntityPersonas]
  | (string & {});

export const xAmzTargetListEntityPersonasSchema: EnumSchema<XAmzTargetListEntityPersonas> =
  s.enumOf<XAmzTargetListEntityPersonas>(XAmzTargetListEntityPersonas);
