// SPDX-FileCopyrightText: 2026 Anton Wiklund and Solid Memo contributors
//
// SPDX-License-Identifier: MIT

/**
 * Two devices that edit one card, each from the card as its screen read
 * it. The later save reads the cards document afresh and is `If-Match`
 * on that read, which holds the other device's edit already, so the pod
 * would take it: the save is refused before it is sent, for the card is
 * no longer as the editor read it. The pod is a local one, which
 * enforces `If-Match`.
 */
import { describe, expect, it } from "vitest";
import type { LibraryDeckContent } from "@solid-memo/domain/library";
import { createLocalPod } from "./localPod";
import { createMemoryResourceStore } from "./memoryResourceStore";
import { createSolidDeckRepository } from "./solidDeckRepository";

const RELEASE: LibraryDeckContent = {
  url: "https://library.example/releases/x/v1.ttl",
  title: { en: "Capitals" },
  formatVersion: 6,
  authors: [],
  direction: "front-to-back",
  version: "1",
  seriesUrl: "https://library.example/releases/x/v1.ttl#series",
  themes: [],
  keywords: {},
  cards: [
    { id: "france", front: { en: "France" }, back: { en: "Paris" }, formatVersion: 7 },
    { id: "spain", front: { en: "Spain" }, back: { en: "Madrid" }, formatVersion: 7 },
  ],
};

/** One pod with a deck, and two devices that have each read its cards. */
async function twoDevices() {
  let n = 0;
  const pod = createLocalPod({
    root: "https://pod.example/",
    store: createMemoryResourceStore(),
    newEtag: () => `"e${n++}"`,
  });
  /** A device, with the methods of the writes it sent. */
  const device = () => {
    const writes: string[] = [];
    const repository = createSolidDeckRepository({
      fetch: async (input, init) => {
        const method = init?.method ?? "GET";
        if (!["GET", "HEAD"].includes(method)) writes.push(method);
        return pod(input, init);
      },
      now: () => new Date("2026-12-29T00:00:00Z"),
      randomId: () => `r${n++}`,
    });
    return { repository, writes };
  };
  const [a, b] = [device(), device()];
  const deck = await a.repository.importDeck("https://pod.example/memo/", RELEASE);
  a.writes.length = 0;
  const cardOf = async ({ repository }: typeof a, id: string) =>
    (await repository.listCards(deck)).find((card) => card.id === id)!;
  return {
    a,
    b,
    deck,
    /** The card as each device's screen holds it, read before either edits. */
    opened: { a: await cardOf(a, "france"), b: await cardOf(b, "france") },
    spain: await cardOf(b, "spain"),
    /** The card in the pod now, as a third device reads it. */
    stored: (id: string) => cardOf(device(), id),
  };
}

const CAPITAL = { front: { en: "France" }, back: { en: "Paris (the capital)" } };
const ON_THE_SEINE = { front: { en: "France" }, back: { en: "Paris, on the Seine" } };
const LYON = [{ id: "lyon", text: { en: "Lyon" } }];
const REFUSED = { code: "cardChangedElsewhere" };

describe("two devices editing one card", () => {
  it("refuses the later save, with nothing sent, though the pod would take it", async () => {
    const { a, b, deck, opened, stored } = await twoDevices();
    await b.repository.updateCard(deck, opened.b, CAPITAL);

    await expect(a.repository.updateCard(deck, opened.a, ON_THE_SEINE)).rejects.toMatchObject(
      REFUSED,
    );

    expect(a.writes).toEqual([]);
    expect((await stored("france")).back).toEqual(CAPITAL.back);
  });

  it("refuses a save that would put back a side it left as it was", async () => {
    const { a, b, deck, opened, stored } = await twoDevices();
    await b.repository.updateCard(deck, opened.b, CAPITAL);

    await expect(
      a.repository.updateCard(deck, opened.a, {
        front: { en: "Capital of France?" },
        back: opened.a.back,
      }),
    ).rejects.toMatchObject(REFUSED);

    expect(await stored("france")).toMatchObject(CAPITAL);
  });

  it("refuses wrong options saved with the card's text as it was, as the Studio's card inspector saves them", async () => {
    const { a, b, deck, opened, stored } = await twoDevices();
    await b.repository.updateCard(deck, opened.b, CAPITAL);

    await expect(
      a.repository.updateCard(deck, opened.a, { ...opened.a, distractors: LYON }),
    ).rejects.toMatchObject(REFUSED);

    const card = await stored("france");
    expect(card.back).toEqual(CAPITAL.back);
    expect(card.distractors).toBeUndefined();
  });

  it("refuses wrong options over those another device gave the card, and keeps them when the save states none", async () => {
    const { a, b, deck, opened, stored } = await twoDevices();
    await b.repository.updateCard(deck, opened.b, { ...opened.b, distractors: LYON });

    await expect(
      a.repository.updateCard(deck, opened.a, {
        ...opened.a,
        distractors: [{ id: "nice", text: { en: "Nice" } }],
      }),
    ).rejects.toMatchObject(REFUSED);
    await a.repository.updateCard(deck, opened.a, ON_THE_SEINE);

    expect(await stored("france")).toMatchObject({ ...ON_THE_SEINE, distractors: LYON });
  });

  it("saves over the other device's edit once made from the card as that left it", async () => {
    const { a, b, deck, opened, stored } = await twoDevices();
    await b.repository.updateCard(deck, opened.b, CAPITAL);

    await a.repository.updateCard(deck, await stored("france"), ON_THE_SEINE);

    expect((await stored("france")).back).toEqual(ON_THE_SEINE.back);
  });

  it("takes the same edit made on both", async () => {
    const { a, b, deck, opened, stored } = await twoDevices();
    await b.repository.updateCard(deck, opened.b, CAPITAL);

    await a.repository.updateCard(deck, opened.a, CAPITAL);

    expect((await stored("france")).back).toEqual(CAPITAL.back);
  });

  it("keeps an edit of another card, as the save is made of the document as it is now", async () => {
    const { a, b, deck, opened, spain, stored } = await twoDevices();
    await b.repository.updateCard(deck, spain, {
      front: { en: "Spain" },
      back: { en: "Madrid (the capital)" },
    });

    await a.repository.updateCard(deck, opened.a, ON_THE_SEINE);

    expect((await stored("spain")).back).toEqual({ en: "Madrid (the capital)" });
    expect((await stored("france")).back).toEqual(ON_THE_SEINE.back);
  });

  it("takes a second save made from the card the first gave back, whatever it states", async () => {
    const { a, deck, opened, stored } = await twoDevices();
    const first = await a.repository.updateCard(deck, opened.a, {
      front: { en: "France", "pt-br": "França", "zh-hant": "法國" },
      back: { en: "*Paris*" },
      frontImageUrl: "https://img.example/a%20b.png?x=1",
      frontImageDescription: { en: "A map" },
      frontLabel: { en: "Country" },
      backNote: { en: "Since 987" },
      distractors: LYON,
      textFormat: "https://solid-memo.com/ns/vocab/v1.ttl#markdown",
    });

    await a.repository.updateCard(deck, first, ON_THE_SEINE);

    expect((await stored("france")).back).toEqual(ON_THE_SEINE.back);
  });
});
