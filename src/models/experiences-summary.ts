import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { experienceEndpointSchema, type ExperienceEndpoint } from "./experience-endpoint.js";
import {
  statusExperiencesSummarySchema,
  type StatusExperiencesSummary,
} from "./status-experiences-summary.js";

export type ExperiencesSummary = {
  /** The name of your Amazon Kendra experience. */
  name?: string;
  /** The identifier of your Amazon Kendra experience. */
  id?: string;
  /** The Unix timestamp when your Amazon Kendra experience was created. */
  createdAt?: Date;
  /** The processing status of your Amazon Kendra experience. */
  status?: StatusExperiencesSummary;
  /**
   * The endpoint URLs for your Amazon Kendra experiences. The URLs are unique and fully hosted by
   * Amazon Web Services.
   */
  endpoints?: ExperienceEndpoint[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const experiencesSummarySchema: Schema<ExperiencesSummary> = s.object<ExperiencesSummary>(
  {
    name: s.optional(s.string()),
    id: s.optional(s.string()),
    createdAt: s.optional(s.dateTime()),
    status: s.optional(s.lazy(() => statusExperiencesSummarySchema)),
    endpoints: s.optional(s.array(s.lazy(() => experienceEndpointSchema))),
    _keysMap: {
      name: "Name",
      id: "Id",
      createdAt: "CreatedAt",
      status: "Status",
      endpoints: "Endpoints",
    },
  },
  { additionalProperties: s.json() },
);
