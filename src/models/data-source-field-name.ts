import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The name of the field in the data source. You must first create the index field using the
 * UpdateIndex API.
 */
export const DataSourceFieldName = {
  Author: "AUTHOR",
  ContentType: "CONTENT_TYPE",
  CreatedDate: "CREATED_DATE",
  DisplayUrl: "DISPLAY_URL",
  FileSize: "FILE_SIZE",
  ItemType: "ITEM_TYPE",
  ParentId: "PARENT_ID",
  SpaceKey: "SPACE_KEY",
  SpaceName: "SPACE_NAME",
  Url: "URL",
  Version: "VERSION",
} as const;
export type DataSourceFieldName =
  | (typeof DataSourceFieldName)[keyof typeof DataSourceFieldName]
  | (string & {});

export const dataSourceFieldNameSchema: EnumSchema<DataSourceFieldName> =
  s.enumOf<DataSourceFieldName>(DataSourceFieldName);
