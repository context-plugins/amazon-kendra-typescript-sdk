import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { endpointTypeSchema, type EndpointType } from "./endpoint-type.js";

export type ExperienceEndpoint = {
  /**
   * The type of endpoint for your Amazon Kendra experience. The type currently available is HOME,
   * which is a unique and fully hosted URL to the home page of your Amazon Kendra experience.
   */
  endpointType?: EndpointType;
  /** The endpoint of your Amazon Kendra experience. */
  endpoint?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const experienceEndpointSchema: Schema<ExperienceEndpoint> = s.object<ExperienceEndpoint>(
  {
    endpointType: s.optional(s.lazy(() => endpointTypeSchema)),
    endpoint: s.optional(s.string()),
    _keysMap: {
      endpointType: "EndpointType",
      endpoint: "Endpoint",
    },
  },
  { additionalProperties: s.json() },
);
