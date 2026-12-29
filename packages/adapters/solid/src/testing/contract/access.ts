// SPDX-FileCopyrightText: 2026 Anton Wiklund and Solid Memo contributors
//
// SPDX-License-Identifier: MIT

import { describe, expect, it } from "vitest";
import type { GrantPublicRead } from "@solid-memo/solid-client/interface";
import { RELEASE_LIMITS } from "@solid-memo/solid-client/readLimits";
import { accessControlFetch } from "../../accessControlFetch";
import { createLocalPod } from "../../localPod";
import { createMemoryResourceStore } from "../../memoryResourceStore";

const POD = "https://alice.example/";
const RELEASE = `${POD}solid-memo/main/releases/solid/v1.ttl`;
const ACL = "http://www.w3.org/ns/auth/acl#";
const ACP = "http://www.w3.org/ns/solid/acp#";
const FOLDER = new URL(".", RELEASE).href;
const PARENT = new URL("..", RELEASE).href;
const OWNER = `${POD}profile/card#me`;
const TEAM = "https://team.example/#it";
/** An ACL's rule that lets `agent` do everything `of` says it is of. */
const everything = (agent: string, ...of: string[]) =>
  `<#all> a <${ACL}Authorization>; <${ACL}agent> <${agent}>; ${of.join("; ")}; <${ACL}mode> <${ACL}Read>, <${ACL}Write>, <${ACL}Control> .`;
/**
 * The ACLs of a pod where a nearer one keeps a team out that the rules
 * of a folder farther up let in: the ACL whose read fails, and every ACL.
 */
const NEARER = [
  [
    "the document's own ACL",
    `${RELEASE}.acl`,
    {
      [`${RELEASE}.acl`]: everything(OWNER, `<${ACL}accessTo> <${RELEASE}>`),
      [`${FOLDER}.acl`]: everything(TEAM, `<${ACL}default> <${FOLDER}>`),
    },
  ],
  [
    "its folder's ACL",
    `${FOLDER}.acl`,
    {
      [`${FOLDER}.acl`]: everything(OWNER, `<${ACL}default> <${FOLDER}>`),
      [`${PARENT}.acl`]: everything(TEAM, `<${ACL}default> <${PARENT}>`),
    },
  ],
] as const;

/**
 * A pod with Web Access Control (`wac`): each resource's ACL is its URL
 * and `.acl` (rel="acl"), and the root's lets everyone do everything.
 * Without it, the pod has no access control. With `acp`, its access is
 * controlled by Access Control Policies instead: each resource's access
 * control is its URL and `.acr`, each answer for which has a Link saying
 * what it is, a 404 too while it is not written yet, as the Community
 * Solid Server does. `sent` is every request made, as method, URL and
 * body.
 */
async function pod({ wac = true, acp = false }: { wac?: boolean; acp?: boolean } = {}) {
  const store = createMemoryResourceStore();
  let etags = 0;
  const local = createLocalPod({ root: POD, store, newEtag: () => `"e${++etags}"` });
  const put = (url: string, body: string) =>
    local(url, { method: "PUT", headers: { "Content-Type": "text/turtle" }, body });
  await put(RELEASE, "<> a <https://solid-memo.com/ns/vocab/v1.ttl#Deck> .");
  await put(
    `${POD}.acl`,
    `<#all> a <${ACL}Authorization>; <${ACL}agentClass> <http://xmlns.com/foaf/0.1/Agent>; <${ACL}accessTo> <${POD}>; <${ACL}default> <${POD}>; <${ACL}mode> <${ACL}Read>, <${ACL}Write>, <${ACL}Control> .`,
  );
  const sent: string[] = [];
  const fetch: typeof globalThis.fetch = async (input, init) => {
    const url = String(input);
    const method = (init?.method ?? "GET").toUpperCase();
    sent.push(`${method} ${url}${typeof init?.body === "string" ? ` ${init.body}` : ""}`);
    const response = await local(input, init);
    if (acp && url.endsWith(".acr")) {
      const headers = new Headers(response.headers);
      headers.append("Link", `<${ACP}AccessControlResource>; rel="type"`);
      const answer = new Response(response.body, { status: response.status, headers });
      Object.defineProperty(answer, "url", { value: url });
      return answer;
    }
    if (!wac || /\.ac[lr]$/.test(url) || (method !== "GET" && method !== "HEAD")) return response;
    const headers = new Headers(response.headers);
    headers.append("Link", `<${url}.${acp ? "acr" : "acl"}>; rel="acl"`);
    const answer = new Response(response.body, { status: response.status, headers });
    Object.defineProperty(answer, "url", { value: url });
    return answer;
  };
  return { fetch, sent, put, text: async (url: string) => (await local(url)).text() };
}

/** An answer that failed with `status`. */
const failing = (status: number) => () => new Response("", { status });

/** An answer of the same body with `headers` alone. */
const withHeaders = (headers: Record<string, string>) => (response: Response) => {
  const answer = new Response(response.body);
  answer.headers.delete("Content-Type");
  for (const [name, value] of Object.entries(headers)) answer.headers.set(name, value);
  return answer;
};

/**
 * What the app relies on of the public-read grant (client/access.ts),
 * on a pod with Web Access Control held in memory: an implementation
 * passes these, or publishing a release breaks. The release publisher's
 * tests run the grant on an ACP pod too (solidReleasePublisher.test.ts),
 * and the end-to-end tests on real servers (e2e/pod).
 */
export function accessContract(grantPublicRead: GrantPublicRead): void {
  describe("grantPublicRead", () => {
    it("writes the document's own ACL, read for everyone of it alone, and says it is public", async () => {
      const { fetch, sent, text } = await pod();
      await expect(grantPublicRead(RELEASE, { fetch })).resolves.toBe(true);
      const acl = await text(`${RELEASE}.acl`);
      expect(acl).toContain(`<${ACL}accessTo> <${RELEASE}>`);
      const named = [
        ...acl.matchAll(/<http:\/\/www\.w3\.org\/ns\/auth\/acl#(?:accessTo|default)> <([^>]+)>/g),
      ].map((match) => match[1]);
      expect(new Set(named)).toEqual(new Set([RELEASE]));
      // Every write is of that ACL, its statements ended as node-solid-server takes them.
      const writes = sent.filter((one) => !one.startsWith("GET ") && !one.startsWith("HEAD "));
      expect(writes.map((one) => one.split(" ").slice(0, 2).join(" "))).toEqual([
        `PATCH ${RELEASE}.acl`,
      ]);
      expect(writes[0]).not.toMatch(/>\.(\s|\})/);
    });

    it("writes the document's own ACR on a pod with Access Control Policies, one not written yet read as an empty one, and says it governs the document", async () => {
      const { fetch, sent, text } = await pod({ acp: true });
      await expect(grantPublicRead(RELEASE, { fetch })).resolves.toBe(true);
      // Each address once: a client may write the ACR in one PATCH or in two.
      const writes = sent.filter((one) => !one.startsWith("GET ") && !one.startsWith("HEAD "));
      expect([...new Set(writes.map((one) => one.split(" ").slice(0, 2).join(" ")))]).toEqual([
        `PATCH ${RELEASE}.acr`,
      ]);
      const acr = await text(`${RELEASE}.acr`);
      expect(acr).toContain(`<${ACP}PublicAgent>`);
      expect(acr).toContain(`<${ACL}Read>`);
      // The Community Solid Server applies no ACR that doesn't say what it governs.
      expect(acr).toContain(`<${ACP}resource> <${RELEASE}>`);
    });

    it("says a pod without access control did not make the document public", async () => {
      const { fetch, sent } = await pod({ wac: false });
      await expect(grantPublicRead(RELEASE, { fetch })).resolves.toBe(false);
      expect(sent.filter((one) => !one.startsWith("GET ") && !one.startsWith("HEAD "))).toEqual([]);
    });
  });

  describe("grantPublicRead, through the fetch the app gives it (accessControlFetch)", () => {
    /**
     * The grant on a pod with `acls` or with `acp`, whose reads of `url`
     * by `methods` are answered with `answer` of what the pod has, until
     * the grant writes: whether the document is public, as its callers
     * take it (a grant that fails is a no: solidReleasePublisher.ts), what
     * was written, and the document's own ACL or ACR after.
     */
    async function grantOn({
      acls = {},
      acp = false,
      url,
      methods = ["GET"],
      answer,
    }: {
      acls?: Readonly<Record<string, string>>;
      acp?: boolean;
      url: string;
      methods?: string[];
      answer: (response: Response) => Response;
    }) {
      const { fetch, put, sent, text } = await pod({ acp });
      for (const [acl, body] of Object.entries(acls)) await put(acl, body);
      const writes = () => sent.filter((one) => !/^(GET|HEAD) /.test(one));
      const answering: typeof globalThis.fetch = async (input, init) => {
        const response = await fetch(input, init);
        if (
          writes().length > 0 ||
          String(input) !== url ||
          !methods.includes(init?.method ?? "GET")
        )
          return response;
        const given = answer(response);
        Object.defineProperty(given, "url", { value: url });
        return given;
      };
      const isPublic = await grantPublicRead(RELEASE, {
        fetch: accessControlFetch(answering, RELEASE, RELEASE_LIMITS),
      }).catch(() => false);
      return {
        isPublic,
        writes: writes(),
        control: await text(`${RELEASE}.${acp ? "acr" : "acl"}`),
      };
    }

    describe.each(NEARER)("%s", (_, url, acls) => {
      it.each([401, 403, 429, 500, 502, 503])(
        "writes nothing when its read fails with %i, rather than take it for one not written",
        async (status) => {
          await expect(grantOn({ acls, url, answer: failing(status) })).resolves.toMatchObject({
            isPublic: false,
            writes: [],
          });
        },
      );

      it.each([
        ["Text/Turtle", {}],
        ["text/turtle;charset=utf-8", {}],
        ["text/turtle ; charset=UTF-8", {}],
        ["text/turtle", { Link: "no link a parser reads" }],
      ])(
        "is read as %s with the headers %o, and keeps a folder farther up's rules out",
        async (type, more) => {
          const { isPublic, control } = await grantOn({
            acls,
            url,
            answer: withHeaders({ "Content-Type": type, ...more }),
          });
          expect(isPublic).toBe(true);
          expect(control).toContain(OWNER);
          expect(control).not.toContain(TEAM);
        },
      );

      it.each([
        ["text/html", { "Content-Type": "text/html" }],
        ["application/ld+json", { "Content-Type": "application/ld+json" }],
        ["no media type", {}],
      ])("writes nothing when it is answered as %s", async (__, headers) => {
        await expect(grantOn({ acls, url, answer: withHeaders(headers) })).resolves.toMatchObject({
          isPublic: false,
          writes: [],
        });
      });
    });

    const [, , acls] = NEARER[1];

    it.each([404, 410])(
      "takes a %i for an ACL not written yet, and copies the nearest folder's rules",
      async (status) => {
        const { isPublic, control } = await grantOn({
          acls,
          url: `${RELEASE}.acl`,
          answer: failing(status),
        });
        expect(isPublic).toBe(true);
        expect(control).toContain(OWNER);
        expect(control).not.toContain(TEAM);
      },
    );

    it.each([404, 410])("goes on past a folder whose ACL is answered %i", async (status) => {
      const { isPublic, control } = await grantOn({
        acls,
        url: `${FOLDER}.acl`,
        answer: failing(status),
      });
      expect(isPublic).toBe(true);
      expect(control).toContain(TEAM);
    });

    it.each([
      ["fails", failing(503)],
      ["names no ACL", withHeaders({ "Content-Type": "text/turtle" })],
    ])("goes on to no folder farther up when every read of the folder %s", async (_, answer) => {
      await expect(
        grantOn({ acls, url: FOLDER, methods: ["GET", "HEAD"], answer }),
      ).resolves.toMatchObject({ isPublic: false, writes: [] });
    });

    it("writes nothing when the read of the document's ACR fails", async () => {
      await expect(
        grantOn({ acp: true, url: `${RELEASE}.acr`, answer: failing(503) }),
      ).resolves.toMatchObject({ isPublic: false, writes: [] });
    });

    it("writes the document's own ACR, one not written yet as one there", async () => {
      const { isPublic, control } = await grantOn({
        acp: true,
        url: RELEASE,
        answer: (response) => response,
      });
      expect(isPublic).toBe(true);
      expect(control).toContain(`<${ACP}PublicAgent>`);
      const again = await grantOn({
        acls: { [`${RELEASE}.acr`]: control },
        acp: true,
        url: RELEASE,
        answer: (response) => response,
      });
      expect(again.isPublic).toBe(true);
    });
  });
}
