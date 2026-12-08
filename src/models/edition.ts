import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The Amazon Kendra edition to use for the index. Choose DEVELOPER_EDITION for indexes intended for
 * development, testing, or proof of concept. Use ENTERPRISE_EDITION for production. Use
 * GEN_AI_ENTERPRISE_EDITION for creating generative AI applications. Once you set the edition for
 * an index, it can't be changed. The Edition parameter is optional. If you don't supply a value,
 * the default is ENTERPRISE_EDITION. For more information on quota limits for Gen AI Enterprise
 * Edition, Enterprise Edition, and Developer Edition indices, see Quotas.
 */
export const Edition = {
  DeveloperEdition: "DEVELOPER_EDITION",
  EnterpriseEdition: "ENTERPRISE_EDITION",
  GenAiEnterpriseEdition: "GEN_AI_ENTERPRISE_EDITION",
} as const;
export type Edition = (typeof Edition)[keyof typeof Edition] | (string & {});

export const editionSchema: EnumSchema<Edition> = s.enumOf<Edition>(Edition);
