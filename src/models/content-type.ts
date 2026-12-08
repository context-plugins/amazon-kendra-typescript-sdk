import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The file type of the document in the Blob field. If you want to index snippets or subsets of HTML
 * documents instead of the entirety of the HTML documents, you must add the HTML start and closing
 * tags (content) around the content.
 */
export const ContentType = {
  Pdf: "PDF",
  Html: "HTML",
  MsWord: "MS_WORD",
  PlainText: "PLAIN_TEXT",
  Ppt: "PPT",
  Rtf: "RTF",
  Xml: "XML",
  Xslt: "XSLT",
  MsExcel: "MS_EXCEL",
  Csv: "CSV",
  Json: "JSON",
  Md: "MD",
} as const;
export type ContentType = (typeof ContentType)[keyof typeof ContentType] | (string & {});

export const contentTypeSchema: EnumSchema<ContentType> = s.enumOf<ContentType>(ContentType);
