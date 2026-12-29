// SPDX-FileCopyrightText: 2026 Anton Wiklund and Solid Memo contributors
//
// SPDX-License-Identifier: MIT

import type { ReadLimits } from "@solid-memo/solid-client/interface";
import { linkTargets } from "@solid-memo/solid-client/linkHeader";
import { ACCESS_CONTROL_LIMITS, limitedFetch } from "@solid-memo/solid-client/readLimits";
import { parseDeckFile } from "./solidDeckArchive";

/** The statuses that say there is no access control at an address yet. */
const NOT_WRITTEN = new Set([404, 410]);

/**
 * The fetch that makes the document at `target` public (a release, or a
 * public type index the app made; docs/boundaries.md "Access control"),
 * kept to what that may touch, whatever the servers' answers name
 * (`rel="acl"`, a redirect): a request to another origin than the
 * document's is refused, and so is any but a read (GET, HEAD) of another
 * resource than the document's own access control, beside it
 * (`<document>.acl`, its ACL; or `<document>.acr`, its ACR), which every
 * Solid server tested names. A write is not followed to another address
 * (`redirect: "error"`, as the user's fetch already asks of every
 * request, authFetch.ts), and a read answered from another origin is
 * refused. Each check is of the request itself, so an answer that names
 * one access control first and another after leads to no other write.
 * A release's server may be anyone's, and the grant's library parses
 * what it reads with no limits, so every answer is read under limits:
 * its body on its bytes, and the body of a read that succeeds is parsed
 * first under them, on its triples, their characters, its base and
 * prefix declarations and how deep it nests, then handed on as it was. A
 * read of the document itself, or of a folder above it, which a grant
 * may make when its server answers no HEAD, is held to `documentLimits`
 * (RELEASE_LIMITS for a release, as any release is); every other read,
 * of an access control, to ACCESS_CONTROL_LIMITS, far smaller, and to
 * MAX_ACCESS_CONTROL_SUBJECTS subjects, as the library's work on it
 * grows with the square of their number.
 *
 * The library takes any access control it cannot read, the document's or
 * a folder's above it, for one not written yet, and copies the rules of
 * a folder farther up into the document's own. So only a 404 or a 410
 * says one is not written: a GET of an access control answered with any
 * other status that is not ok, or with what is not Turtle, throws. One
 * that succeeds is handed on with the only two headers the library reads
 * of it, written as it can read them (accessControlHeaders). Once a
 * request throws (refused here, past a limit, unreadable or not
 * answered), every one after is refused, nothing more is written, and
 * the grant fails. A HEAD of an access control only says which kind it
 * is, and a GET of it comes before any write, so its answer is handed on
 * as it is. So is a failed read of the document or of a folder above it,
 * which ends the grant: the library goes on to no folder farther up.
 */
export function accessControlFetch(
  fetch: typeof globalThis.fetch,
  target: string,
  documentLimits: ReadLimits,
): typeof globalThis.fetch {
  const { origin } = new URL(target);
  const own = new Set([`${target}.acl`, `${target}.acr`]);
  const accessControl = limitedFetch(fetch, ACCESS_CONTROL_LIMITS);
  const documentRead = limitedFetch(fetch, documentLimits);
  /** Whether `href` is the document or a folder above it, not an access control. */
  const isDocument = (href: string) =>
    href === target || (href.endsWith("/") && target.startsWith(href));
  let failed = false;
  return async (input, init) => {
    // The grant asks by URL (client/access.ts): a Request, whose text is no URL, is refused.
    const url = new URL(String(input));
    const method = (init?.method ?? "GET").toUpperCase();
    const read = method === "GET" || method === "HEAD";
    if (failed || url.origin !== origin || (!read && !own.has(url.href)))
      throw new TypeError(`Not the document's to change: ${method} ${url.href}`);
    try {
      const ofDocument = read && isDocument(url.href);
      const [limited, limits] = ofDocument
        ? [documentRead, documentLimits]
        : [accessControl, ACCESS_CONTROL_LIMITS];
      const response = await limited(input, read ? init : { ...init, redirect: "error" });
      if (response.url !== "" && new URL(response.url).origin !== origin)
        throw new TypeError(`Answered from another origin: ${response.url}`);
      if (method !== "GET") return response;
      if (!response.ok) {
        if (ofDocument || NOT_WRITTEN.has(response.status)) return response;
        throw new TypeError(`Access control not read: ${response.status} ${url.href}`);
      }
      const headers = ofDocument ? response.headers : accessControlHeaders(response, url.href);
      const text = await response.text();
      await parseDeckFile(text, "turtle", response.url || url.href, limits);
      const checked = new Response(text, {
        status: response.status,
        statusText: response.statusText,
        headers,
      });
      Object.defineProperty(checked, "url", { value: response.url });
      return checked;
    } catch (error) {
      failed = true;
      throw error;
    }
  };
}

/**
 * The headers of an access control read from `url` that the grant's
 * library reads: its media type, which it knows only as `text/turtle`,
 * in lower case with nothing before a ";", and what kind it is
 * (`rel="type"`). Any other header is left out, as is any other link: a
 * `Link` header it cannot parse would have it take the access control
 * for one not written. Throws when the answer is not Turtle.
 */
function accessControlHeaders(response: Response, url: string): Headers {
  const type = response.headers.get("Content-Type") ?? "";
  if (type.split(";")[0]!.trim().toLowerCase() !== "text/turtle")
    throw new TypeError(`Access control not in Turtle: "${type}" ${url}`);
  const headers = new Headers({ "Content-Type": "text/turtle" });
  for (const target of linkTargets(response, "type", url))
    headers.append("Link", `<${target}>; rel="type"`);
  return headers;
}
