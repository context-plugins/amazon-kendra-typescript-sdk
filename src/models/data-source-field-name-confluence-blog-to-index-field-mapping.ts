import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The name of the field in the data source. */
export const DataSourceFieldNameConfluenceBlogToIndexFieldMapping = {
  Author: "AUTHOR",
  DisplayUrl: "DISPLAY_URL",
  ItemType: "ITEM_TYPE",
  Labels: "LABELS",
  PublishDate: "PUBLISH_DATE",
  SpaceKey: "SPACE_KEY",
  SpaceName: "SPACE_NAME",
  Url: "URL",
  Version: "VERSION",
} as const;
export type DataSourceFieldNameConfluenceBlogToIndexFieldMapping =
  | (typeof DataSourceFieldNameConfluenceBlogToIndexFieldMapping)[keyof typeof DataSourceFieldNameConfluenceBlogToIndexFieldMapping]
  | (string & {});

export const dataSourceFieldNameConfluenceBlogToIndexFieldMappingSchema: EnumSchema<DataSourceFieldNameConfluenceBlogToIndexFieldMapping> =
  s.enumOf<DataSourceFieldNameConfluenceBlogToIndexFieldMapping>(
    DataSourceFieldNameConfluenceBlogToIndexFieldMapping,
  );
