import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The time interval or time window to get search metrics data. The time interval uses the time zone
 * of your index. You can view data in the following time windows: THIS_WEEK: The current week,
 * starting on the Sunday and ending on the day before the current date. ONE_WEEK_AGO: The previous
 * week, starting on the Sunday and ending on the following Saturday. TWO_WEEKS_AGO: The week before
 * the previous week, starting on the Sunday and ending on the following Saturday. THIS_MONTH: The
 * current month, starting on the first day of the month and ending on the day before the current
 * date. ONE_MONTH_AGO: Th
 */
export const Interval = {
  ThisMonth: "THIS_MONTH",
  ThisWeek: "THIS_WEEK",
  OneWeekAgo: "ONE_WEEK_AGO",
  TwoWeeksAgo: "TWO_WEEKS_AGO",
  OneMonthAgo: "ONE_MONTH_AGO",
  TwoMonthsAgo: "TWO_MONTHS_AGO",
} as const;
export type Interval = (typeof Interval)[keyof typeof Interval] | (string & {});

export const intervalSchema: EnumSchema<Interval> = s.enumOf<Interval>(Interval);
