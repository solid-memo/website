// SPDX-FileCopyrightText: 2026 Anton Wiklund and Solid Memo contributors
//
// SPDX-License-Identifier: MIT

/** A holiday the logo is dressed up for. */
export type Holiday = "christmas" | "new-year";

/** Each holiday's days, as month and day (`12-24`). */
const HOLIDAYS: Readonly<Record<string, Holiday>> = {
  "12-24": "christmas",
  "12-25": "christmas",
  "12-31": "new-year",
  "1-1": "new-year",
};

/**
 * The holiday it is where the reader is, by the browser's own time zone,
 * if any. Each lasts a day or two, so the usual logo stays the one people
 * know.
 */
export function holidayOf(now: Date): Holiday | undefined {
  return HOLIDAYS[`${now.getMonth() + 1}-${now.getDate()}`];
}
