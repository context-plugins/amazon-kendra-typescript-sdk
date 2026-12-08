import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of endpoint for your Amazon Kendra experience. The type currently available is HOME,
 * which is a unique and fully hosted URL to the home page of your Amazon Kendra experience.
 */
export const EndpointType = {
  Home: "HOME",
} as const;
export type EndpointType = (typeof EndpointType)[keyof typeof EndpointType] | (string & {});

export const endpointTypeSchema: EnumSchema<EndpointType> = s.enumOf<EndpointType>(EndpointType);
