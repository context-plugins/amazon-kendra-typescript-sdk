import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The name of the field in the data source. */
export const DataSourceFieldNameConfluenceSpaceToIndexFieldMapping = {
  DisplayUrl: "DISPLAY_URL",
  ItemType: "ITEM_TYPE",
  SpaceKey: "SPACE_KEY",
  Url: "URL",
} as const;
export type DataSourceFieldNameConfluenceSpaceToIndexFieldMapping =
  | (typeof DataSourceFieldNameConfluenceSpaceToIndexFieldMapping)[keyof typeof DataSourceFieldNameConfluenceSpaceToIndexFieldMapping]
  | (string & {});

export const dataSourceFieldNameConfluenceSpaceToIndexFieldMappingSchema: EnumSchema<DataSourceFieldNameConfluenceSpaceToIndexFieldMapping> =
  s.enumOf<DataSourceFieldNameConfluenceSpaceToIndexFieldMapping>(
    DataSourceFieldNameConfluenceSpaceToIndexFieldMapping,
  );
