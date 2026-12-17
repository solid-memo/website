// SPDX-FileCopyrightText: 2026 Anton Wiklund and Solid Memo contributors
//
// SPDX-License-Identifier: MIT

import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/preact";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import type { DeviceValueUseCases } from "@solid-memo/application/deviceValues";
import type { CardProgressReport } from "@solid-memo/application/statistics";
import { LEECH_LAPSES } from "@solid-memo/domain/cardHistory";
import type { Card, Deck } from "@solid-memo/domain/deck";
import type { Instance } from "@solid-memo/domain/instance";
import { makeDeviceValuesFake } from "../test/fakes/deviceValues";
import { deckProgressOf } from "../test/fakes/statistics";
import { makeUseCasesFake } from "../test/useCasesFake";
import {
  CRAM_SUGGESTION_DISMISSED_KEY,
  CramSuggestionContainer,
  DAYS_PER_CRAM_SUGGESTION,
} from "./CramSuggestion";
import { isPickedDay } from "./dailyMessages";
import { DeviceValues } from "./deviceValues";

const instance: Instance = { url: "https://pod.example/solid-memo/a/", name: "A" };
const deck: Deck = {
  id: "deck-1",
  url: `${instance.url}catalog.ttl#deck-1`,
  title: { en: "Capitals" },
  cardsDocumentUrl: `${instance.url}decks/deck-1.ttl`,
  reviewsDocumentUrl: `${instance.url}reviews/deck-1.ttl`,
  createdAt: "",
  formatVersion: 4,
  direction: "front-to-back",
  authors: [],
};
const cardOf = (id: string): Card => ({
  id,
  url: `${deck.cardsDocumentUrl}#${id}`,
  front: { en: id },
  back: { en: id },
  createdAt: "",
  formatVersion: 5,
});
/** The deck's progress, with a card forgotten each of `lapses` times: a leech from LEECH_LAPSES. */
const reportOf = (...lapses: number[]): CardProgressReport => ({
  today: "2026-12-17",
  decks: [
    deckProgressOf(deck, {
      hardest: {
        reviews: 20,
        cards: lapses.map((times, index) => ({
          card: cardOf(`c-${index}`),
          lapses: times,
          reviews: 8,
          leech: times >= LEECH_LAPSES,
        })),
      },
    }),
  ],
});

/** The first day from 2026-11-01 on that suggests a cram, or the first that doesn't. */
function dayWith(suggested = true): string {
  for (let day = Date.parse("2026-11-01"); ; day += 86_400_000) {
    const text = new Date(day).toISOString().slice(0, 10);
    if (isPickedDay(text, DAYS_PER_CRAM_SUGGESTION) === suggested) return text;
  }
}

/** Under today's strip, as DeckListContainer places it, at noon of `day`. */
function renderOn(
  day: string,
  report: CardProgressReport,
  device: DeviceValueUseCases = makeDeviceValuesFake(),
) {
  const getCardProgress = vi.fn(async () => report);
  const useCases = makeUseCasesFake({ getCardProgress });
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  render(
    <QueryClientProvider client={queryClient}>
      <DeviceValues.Provider value={device}>
        <main>
          <div class="screen">
            <h2>Decks</h2>
            <CramSuggestionContainer
              useCases={useCases}
              instance={instance}
              now={() => new Date(`${day}T12:00:00`)}
            />
          </div>
        </main>
      </DeviceValues.Provider>
    </QueryClientProvider>,
  );
  return { getCardProgress };
}

const card = () => screen.queryByRole("complementary", { name: "Leeches to cram" });

describe("CramSuggestionContainer", () => {
  it("suggests cramming every deck's leeches, saying cramming changes no due date", async () => {
    renderOn(dayWith(), reportOf(5, 4, 2));
    expect(await screen.findByRole("complementary", { name: "Leeches to cram" })).toHaveTextContent(
      "You have 2 leeches: cards you keep forgetting.",
    );
    const link = screen.getByRole("link", { name: "Cram the leeches" });
    expect(link).toHaveAttribute("href", `#/cram?instance=${encodeURIComponent(instance.url)}`);
    expect(link).toHaveAccessibleDescription(
      "Practice now, as often as you like. Cramming doesn't affect when your cards are next due.",
    );
    expect(document.activeElement).toBe(document.body);
  });

  it("says one leech in the singular", async () => {
    renderOn(dayWith(), reportOf(4));
    expect(await screen.findByText("You have 1 leech: a card you keep forgetting.")).toBeVisible();
  });

  it("suggests nothing without a leech", async () => {
    const { getCardProgress } = renderOn(dayWith(), reportOf(3, 2));
    await vi.waitFor(() => expect(getCardProgress).toHaveBeenCalled());
    await Promise.resolve();
    expect(card()).toBeNull();
  });

  it("reads nothing and suggests nothing on a day without a suggestion", async () => {
    const { getCardProgress } = renderOn(dayWith(false), reportOf(5));
    await Promise.resolve();
    expect(card()).toBeNull();
    expect(getCardProgress).not.toHaveBeenCalled();
  });

  it("hides the suggestion for the rest of the day, kept on the device, focus going to the heading", async () => {
    const device = makeDeviceValuesFake();
    const day = dayWith();
    renderOn(day, reportOf(5), device);
    const hide = await screen.findByRole("button", { name: "Hide for today" });
    hide.focus();
    fireEvent.click(hide);
    expect(card()).toBeNull();
    expect(document.activeElement).toBe(screen.getByRole("heading", { name: "Decks" }));
    expect(device.stored.get(CRAM_SUGGESTION_DISMISSED_KEY)).toBe(day);
  });

  it("stays hidden the day it was hidden on, without reading", async () => {
    const device = makeDeviceValuesFake();
    const day = dayWith();
    device.stored.set(CRAM_SUGGESTION_DISMISSED_KEY, day);
    const { getCardProgress } = renderOn(day, reportOf(5), device);
    await Promise.resolve();
    expect(card()).toBeNull();
    expect(getCardProgress).not.toHaveBeenCalled();
  });

  it("comes back on a later day than the one it was hidden on", async () => {
    const device = makeDeviceValuesFake();
    device.stored.set(CRAM_SUGGESTION_DISMISSED_KEY, "2026-10-31");
    renderOn(dayWith(), reportOf(5), device);
    expect(await screen.findByRole("complementary", { name: "Leeches to cram" })).toBeVisible();
  });
});
