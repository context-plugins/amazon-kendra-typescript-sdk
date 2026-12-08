import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DisassociatePersonasFromEntitiesRequest = {
  /** The identifier of your Amazon Kendra experience. */
  id: string;
  /** The identifier of the index for your Amazon Kendra experience. */
  indexId: string;
  /**
   * The identifiers of users or groups in your IAM Identity Center identity source. For example,
   * user IDs could be user emails.
   */
  entityIds: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const disassociatePersonasFromEntitiesRequestSchema: Schema<DisassociatePersonasFromEntitiesRequest> =
  s.object<DisassociatePersonasFromEntitiesRequest>(
    {
      id: s.string(),
      indexId: s.string(),
      entityIds: s.array(s.string()),
      _keysMap: {
        id: "Id",
        indexId: "IndexId",
        entityIds: "EntityIds",
      },
    },
    { additionalProperties: s.json() },
  );
