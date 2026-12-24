// SPDX-FileCopyrightText: 2026 Anton Wiklund and Solid Memo contributors
//
// SPDX-License-Identifier: MIT

import { describe, expect, it } from "vitest";
import { holidayOf } from "./holiday";

describe("holidayOf", () => {
  it.each([
    ["the last moment of December 23", new Date(2026, 11, 23, 23, 59, 59, 999), undefined],
    ["the start of December 24", new Date(2026, 11, 24), "christmas"],
    ["the last moment of December 25", new Date(2026, 11, 25, 23, 59, 59, 999), "christmas"],
    ["the start of December 26", new Date(2026, 11, 26), undefined],
    ["the last moment of December 30", new Date(2026, 11, 30, 23, 59, 59, 999), undefined],
    ["the start of December 31", new Date(2026, 11, 31), "new-year"],
    ["the last moment of January 1", new Date(2027, 0, 1, 23, 59, 59, 999), "new-year"],
    ["the start of January 2", new Date(2027, 0, 2), undefined],
    ["the 24th of another month", new Date(2026, 10, 24), undefined],
    ["November 1, not January's 11th", new Date(2026, 10, 1), undefined],
    ["Christmas Eve of another year", new Date(2031, 11, 24, 12), "christmas"],
  ])("at %s, in the reader's time zone", (_, now, expected) => {
    expect(holidayOf(now)).toBe(expected);
  });
});
