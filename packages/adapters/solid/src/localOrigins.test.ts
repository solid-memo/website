// SPDX-FileCopyrightText: 2026 Anton Wiklund and Solid Memo contributors
//
// SPDX-License-Identifier: MIT

import { describe, expect, it, vi } from "vitest";
import { withoutLocalOrigins } from "./localOrigins";

describe("withoutLocalOrigins", () => {
  const network = () => vi.fn<typeof globalThis.fetch>(async () => new Response("sent"));
  const LOCAL = ["https://guest.example/", "https://trial.example/pod/"];

  it.each([
    "https://guest.example/a.ttl",
    "https://trial.example/",
    "HTTPS://GUEST.EXAMPLE:443/a.ttl",
    new URL("https://guest.example/a.ttl"),
    new Request("https://guest.example/a.ttl", { method: "PUT", body: "" }),
  ])("answers a request to %s as refused, and sends none", async (input) => {
    const fetch = network();
    const response = await withoutLocalOrigins(fetch, LOCAL)(input);
    expect(response.status).toBe(403);
    expect(response.url).toBe(input instanceof Request ? input.url : String(input));
    expect(fetch).not.toHaveBeenCalled();
  });

  it.each([
    "https://pod.example/a.ttl",
    "https://guest.example.org/a.ttl",
    "https://pod.example/?at=https://guest.example/",
    "/relative",
  ])("sends a request to %s as it is", async (input) => {
    const fetch = network();
    const init = { method: "HEAD" };
    expect(await (await withoutLocalOrigins(fetch, LOCAL)(input, init)).text()).toBe("sent");
    expect(fetch).toHaveBeenCalledWith(input, init);
  });
});
