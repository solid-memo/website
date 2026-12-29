// SPDX-FileCopyrightText: 2026 Anton Wiklund and Solid Memo contributors
//
// SPDX-License-Identifier: MIT

/**
 * A fetch that sends no request to `origins`, addresses the app made up
 * for documents this browser alone holds (docs/boundaries.md#addresses-the-app-made-up):
 * no server has them, however the address spells its host. Such a request
 * is answered 403 at once, as a server answers one it refuses: what is
 * there is not for whoever asks over the network, so a check of who can
 * read it finds no one, and nothing tries again, as after a failed
 * request. Where the documents are served in this browser, routedFetch
 * sends the request there first; one that comes this far slipped past it.
 */
export function withoutLocalOrigins(
  fetch: typeof globalThis.fetch,
  origins: readonly string[],
): typeof globalThis.fetch {
  const local = new Set(origins.map((origin) => new URL(origin).origin));
  return async (input, init) => {
    const url = input instanceof Request ? input.url : String(input);
    const origin = URL.parse(url)?.origin;
    if (origin === undefined || !local.has(origin)) return fetch(input, init);
    const refused = new Response(null, { status: 403 });
    // As a response from the network has it: the address asked for.
    Object.defineProperty(refused, "url", { value: url });
    return refused;
  };
}
