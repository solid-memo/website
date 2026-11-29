// SPDX-FileCopyrightText: 2026 Anton Wiklund and Solid Memo contributors
//
// SPDX-License-Identifier: MIT

import { useEffect, useRef, useState } from "preact/hooks";

/** What a deck-list row has completed: every card of its deck learned, or the whole of its course. */
export type Completion = "deck" | "course";

/**
 * The large star, near the row's end and cut off by its edge: how wide
 * (`size`, in rem), how far from the row's end (`end`, in rem), its
 * tilt (`tilt`, in degrees) and how far below the row's middle (`down`,
 * in rem).
 */
interface BigStar {
  size: number;
  end: number;
  tilt: number;
  down: number;
}

/**
 * A small star: where it sits along the room the large star leaves
 * (`x`, a share of it), how far down the row (`y`, a share of its
 * height), how wide at most (`size`, in rem) and its tilt (`tilt`, in
 * degrees).
 */
interface SmallStar {
  x: number;
  y: number;
  size: number;
  tilt: number;
}

interface Layout {
  big: BigStar;
  small: readonly SmallStar[];
  /**
   * How wide a small star may be, as a share of the room the large star
   * leaves: no wider than the gap from one star to the next along it, so
   * no two stars overlap at any row width.
   */
  fit: number;
}

const big = (size: number, end: number, tilt: number, down: number): BigStar => ({
  size,
  end,
  tilt,
  down,
});
const small = (x: number, y: number, size: number, tilt: number): SmallStar => ({
  x,
  y,
  size,
  tilt,
});

/**
 * A deck whose every card is learned: one large star and seven small
 * ones scattered over the row's height in a few sizes, laid out a little
 * differently from one row to the next, so a list of learned decks is
 * not one pattern over and over.
 */
const DECK_LAYOUTS: readonly Layout[] = [
  {
    big: big(5.5, 4.2, -14, 0.6),
    small: [
      small(0.04, 0.3, 1.1, -12),
      small(0.18, 0.74, 1.6, 20),
      small(0.31, 0.22, 0.9, 8),
      small(0.45, 0.58, 1.3, -18),
      small(0.58, 0.18, 1.5, 14),
      small(0.72, 0.8, 1, -6),
      small(0.86, 0.42, 1.25, 22),
    ],
    fit: 0.12,
  },
  {
    big: big(6, 5.4, 10, -0.8),
    small: [
      small(0.06, 0.66, 1.4, 10),
      small(0.2, 0.24, 1, -20),
      small(0.33, 0.82, 1.15, 16),
      small(0.47, 0.36, 1.6, -6),
      small(0.61, 0.76, 0.95, 22),
      small(0.75, 0.2, 1.3, -14),
      small(0.9, 0.6, 1.05, 4),
    ],
    fit: 0.12,
  },
  {
    big: big(5.2, 3.8, -6, 1),
    small: [
      small(0.05, 0.2, 1.3, 18),
      small(0.19, 0.62, 1, -8),
      small(0.32, 0.28, 1.5, 12),
      small(0.46, 0.8, 1.2, -22),
      small(0.6, 0.4, 0.95, 6),
      small(0.73, 0.72, 1.6, -14),
      small(0.87, 0.24, 1.1, 10),
    ],
    fit: 0.12,
  },
  {
    big: big(6.2, 6.2, 18, 0),
    small: [
      small(0.07, 0.78, 1.2, -16),
      small(0.21, 0.32, 1.55, 12),
      small(0.35, 0.7, 0.9, -4),
      small(0.48, 0.18, 1.25, 20),
      small(0.62, 0.56, 1.45, -10),
      small(0.76, 0.26, 1, 14),
      small(0.9, 0.74, 1.3, -20),
    ],
    fit: 0.12,
  },
];

/** A finished course: a larger star, beside the row's Study button, and eight small ones. */
const COURSE_LAYOUTS: readonly Layout[] = [
  {
    big: big(7, 7.6, -14, 0.6),
    small: [
      small(0.04, 0.26, 1.3, 10),
      small(0.16, 0.72, 1.6, -16),
      small(0.28, 0.3, 1, 20),
      small(0.4, 0.78, 1.4, -8),
      small(0.52, 0.2, 1.6, 14),
      small(0.64, 0.62, 1.1, -20),
      small(0.76, 0.3, 1.4, 6),
      small(0.88, 0.76, 1, -12),
    ],
    fit: 0.11,
  },
  {
    big: big(7.6, 9, 10, -0.8),
    small: [
      small(0.05, 0.7, 1.5, -10),
      small(0.17, 0.22, 1.1, 18),
      small(0.29, 0.6, 1.6, -6),
      small(0.41, 0.28, 1.2, 22),
      small(0.53, 0.8, 1, -14),
      small(0.65, 0.36, 1.6, 8),
      small(0.77, 0.7, 1.2, -18),
      small(0.89, 0.24, 1.3, 12),
    ],
    fit: 0.11,
  },
  {
    big: big(6.8, 8.2, -6, 1),
    small: [
      small(0.03, 0.4, 1.6, -20),
      small(0.15, 0.8, 1.1, 12),
      small(0.27, 0.24, 1.4, -4),
      small(0.39, 0.66, 1.3, 16),
      small(0.51, 0.22, 1, -12),
      small(0.63, 0.74, 1.6, 20),
      small(0.75, 0.34, 1.2, -8),
      small(0.87, 0.7, 1.1, 14),
    ],
    fit: 0.11,
  },
];

/** How long after the row comes into view the first small star lands, and the time between one and the next, in seconds. */
const FIRST_DELAY = 0.15;
const STEP = 0.08;

/**
 * Whether the element has come into view, which it then stays: at once
 * where the browser cannot tell (no IntersectionObserver).
 */
function useSeen(ref: { current: Element | null }): boolean {
  const [seen, setSeen] = useState(() => typeof IntersectionObserver === "undefined");
  useEffect(() => {
    if (seen) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setSeen(true);
          observer.disconnect();
        }
      },
      { threshold: 0.5 },
    );
    observer.observe(ref.current!);
    return () => observer.disconnect();
  }, [seen]);
  return seen;
}

/**
 * The decoration of a completed deck-list row, a watermark of stars
 * behind its text and out of the pointer's way: one large star near the
 * row's end, cut off by its edge, and small stars scattered over the
 * rest of the row at their own heights, none overlapping another. The `variant` picks one of a few
 * layouts, so neighboring rows differ. Hidden until the row comes into
 * view, when the row's gold washes in, the large star lands with a
 * bounce, the small ones bounce in after it from left to right, and a
 * glimmer sweeps across the row (style.css, .row-flair); it then rests,
 * the stars in place. Decoration only: the row says what it completed in
 * words.
 */
export function RowFlair({ completion, variant }: { completion: Completion; variant: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useSeen(ref);
  const layouts = completion === "course" ? COURSE_LAYOUTS : DECK_LAYOUTS;
  const { big: star, small: stars, fit } = layouts[variant % layouts.length]!;
  // The room the large star takes from the row's end, a tilted star's corners included.
  const reserve = star.end + star.size * 1.1;
  return (
    <span
      ref={ref}
      class={seen ? "row-flair seen" : "row-flair"}
      style={`--reserve: ${reserve.toFixed(2)}rem; --fit: ${fit}`}
      aria-hidden="true"
    >
      <span
        class="row-star big"
        style={`--size: ${star.size}rem; --end: ${star.end}rem; --tilt: ${star.tilt}deg; --down: ${star.down}rem; --delay: 0s`}
      />
      {stars.map(({ x, y, size, tilt }, at) => (
        <span
          key={at}
          class="row-star small"
          style={`--x: ${x}; --y: ${Math.round(y * 100)}%; --size: ${size}rem; --tilt: ${tilt}deg; --delay: ${(FIRST_DELAY + at * STEP).toFixed(2)}s`}
        />
      ))}
    </span>
  );
}
