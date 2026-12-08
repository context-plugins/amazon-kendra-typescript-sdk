import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { principalSchema, type Principal } from "./principal.js";

export type HierarchicalPrincipal = {
  /**
   * A list of principal lists that define the hierarchy for which documents users should have
   * access to. Each hierarchical list specifies which user or group has allow or deny access for
   * each document.
   */
  principalList: Principal[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const hierarchicalPrincipalSchema: Schema<HierarchicalPrincipal> = s.object<HierarchicalPrincipal>(
  {
    principalList: s.array(s.lazy(() => principalSchema)),
    _keysMap: {
      principalList: "PrincipalList",
    },
  },
  { additionalProperties: s.json() },
);
