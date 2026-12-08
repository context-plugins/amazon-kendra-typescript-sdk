import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The name of the field in the data source. */
export const DataSourceFieldNameConfluencePageToIndexFieldMapping = {
  Author: "AUTHOR",
  ContentStatus: "CONTENT_STATUS",
  CreatedDate: "CREATED_DATE",
  DisplayUrl: "DISPLAY_URL",
  ItemType: "ITEM_TYPE",
  Labels: "LABELS",
  ModifiedDate: "MODIFIED_DATE",
  ParentId: "PARENT_ID",
  SpaceKey: "SPACE_KEY",
  SpaceName: "SPACE_NAME",
  Url: "URL",
  Version: "VERSION",
} as const;
export type DataSourceFieldNameConfluencePageToIndexFieldMapping =
  | (typeof DataSourceFieldNameConfluencePageToIndexFieldMapping)[keyof typeof DataSourceFieldNameConfluencePageToIndexFieldMapping]
  | (string & {});

export const dataSourceFieldNameConfluencePageToIndexFieldMappingSchema: EnumSchema<DataSourceFieldNameConfluencePageToIndexFieldMapping> =
  s.enumOf<DataSourceFieldNameConfluencePageToIndexFieldMapping>(
    DataSourceFieldNameConfluencePageToIndexFieldMapping,
  );
