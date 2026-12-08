import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { entityConfigurationSchema, type EntityConfiguration } from "./entity-configuration.js";

export type DisassociateEntitiesFromExperienceRequest = {
  /** The identifier of your Amazon Kendra experience. */
  id: string;
  /** The identifier of the index for your Amazon Kendra experience. */
  indexId: string;
  /** Lists users or groups in your IAM Identity Center identity source. */
  entityList: EntityConfiguration[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const disassociateEntitiesFromExperienceRequestSchema: Schema<DisassociateEntitiesFromExperienceRequest> =
  s.object<DisassociateEntitiesFromExperienceRequest>(
    {
      id: s.string(),
      indexId: s.string(),
      entityList: s.array(s.lazy(() => entityConfigurationSchema)),
      _keysMap: {
        id: "Id",
        indexId: "IndexId",
        entityList: "EntityList",
      },
    },
    { additionalProperties: s.json() },
  );
