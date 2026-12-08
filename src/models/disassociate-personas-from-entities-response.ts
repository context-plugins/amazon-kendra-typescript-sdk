import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { failedEntitySchema, type FailedEntity } from "./failed-entity.js";

export type DisassociatePersonasFromEntitiesResponse = {
  /**
   * Lists the users or groups in your IAM Identity Center identity source that failed to properly
   * remove access to your Amazon Kendra experience.
   */
  failedEntityList?: FailedEntity[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const disassociatePersonasFromEntitiesResponseSchema: Schema<DisassociatePersonasFromEntitiesResponse> =
  s.object<DisassociatePersonasFromEntitiesResponse>(
    {
      failedEntityList: s.optional(s.array(s.lazy(() => failedEntitySchema))),
      _keysMap: {
        failedEntityList: "FailedEntityList",
      },
    },
    { additionalProperties: s.json() },
  );
