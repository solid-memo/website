// SPDX-FileCopyrightText: 2026 Anton Wiklund and Solid Memo contributors
//
// SPDX-License-Identifier: MIT

import { describe, expect, it } from "vitest";
import { isChristmas } from "./christmas";

describe("isChristmas", () => {
  it.each([
    ["the last moment of December 23", new Date(2026, 11, 23, 23, 59, 59, 999), false],
    ["the start of December 24", new Date(2026, 11, 24), true],
    ["the last moment of December 25", new Date(2026, 11, 25, 23, 59, 59, 999), true],
    ["the start of December 26", new Date(2026, 11, 26), false],
    ["the 24th of another month", new Date(2026, 10, 24), false],
    ["Christmas Eve of another year", new Date(2031, 11, 24, 12), true],
  ])("at %s, in the reader's time zone", (_, now, expected) => {
    expect(isChristmas(now)).toBe(expected);
  });
});
