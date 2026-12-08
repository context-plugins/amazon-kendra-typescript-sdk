import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TemplateConfiguration = {
  /**
   * The template schema used for the data source, where templates schemas are supported. See Data
   * source template schemas.
   */
  template?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const templateConfigurationSchema: Schema<TemplateConfiguration> = s.object<TemplateConfiguration>(
  {
    template: s.optional(s.record(s.string(), s.unknown())),
    _keysMap: {
      template: "Template",
    },
  },
  { additionalProperties: s.json() },
);
