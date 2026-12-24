// SPDX-FileCopyrightText: 2026 Anton Wiklund and Solid Memo contributors
//
// SPDX-License-Identifier: MIT

/**
 * Whether it is Christmas Eve or Christmas Day where the reader is, by
 * the browser's own time zone: the two days the logo is dressed up.
 */
export function isChristmas(now: Date): boolean {
  return now.getMonth() === 11 && (now.getDate() === 24 || now.getDate() === 25);
}
