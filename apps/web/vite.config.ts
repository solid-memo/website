// SPDX-FileCopyrightText: 2026 Anton Wiklund and Solid Memo contributors
//
// SPDX-License-Identifier: MIT

import { existsSync } from "node:fs";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { defineConfig, type Plugin } from "vite";
import preact from "@preact/preset-vite";
import { docsSitePlugin } from "@solid-memo/build-tools/publishDocs";
import { turtleDirectoryPlugin } from "@solid-memo/build-tools/publishTurtle";
import { DECKS_ROOT, NS_ROOT, REPOSITORY_ROOT, VOCAB_ROOT } from "@solid-memo/vocab/tooling/root";
import { appVersion, commitSha, siteDefines } from "@solid-memo/build-tools/siteBuild";
import { clientIdPlugin } from "@solid-memo/build-tools/clientId";
import { siteMapPlugin, siteOrigin } from "@solid-memo/build-tools/siteMap";
import { siteConfig, siteHtml, withSiteOrigin, type SiteConfig } from "./src/config.ts";
import { solidClientPlugin } from "../../scripts/solidClient.ts";

/** The site's origin, from the domain in CNAME (docs/deployment.md#custom-domain-optional); null without one. */
const origin = siteOrigin(`${REPOSITORY_ROOT}CNAME`);

/** The About page, in the public folder: plain HTML that Vite copies as it is. */
const ABOUT_PAGE = "about/index.html";

/**
 * The settings the page reads (docs/configuration.md), checked as the
 * build starts, so a wrong one fails the build rather than the page;
 * and the site's name, version and address, put in the page's HTML. The
 * About page gets the address too: the build emits it filled in, over
 * the copy Vite makes of the public folder before it writes the bundle.
 * The docs' plugin reads the settings too, through `api`.
 */
function siteSettings(): Plugin<{ settings(): SiteConfig }> {
  let settings: SiteConfig;
  let publicDir: string;
  return {
    name: "solid-memo:site-settings",
    api: { settings: () => settings },
    configResolved(config) {
      settings = siteConfig(config.env);
      publicDir = config.publicDir;
    },
    transformIndexHtml(html) {
      return withSiteOrigin(siteHtml(html, { ...settings, version: appVersion() }), origin);
    },
    async generateBundle() {
      this.emitFile({
        type: "asset",
        fileName: ABOUT_PAGE,
        source: withSiteOrigin(await readFile(join(publicDir, ABOUT_PAGE), "utf8"), origin),
      });
    },
  };
}

const settings = siteSettings();

export default defineConfig({
  define: siteDefines({ origin }),
  base: "./",
  plugins: [
    solidClientPlugin(),
    settings,
    preact(),
    // Published with the site: the vocabulary and the shapes (ns/) and the deck
    // library (decks/), at their IRIs, and the vendored profiles. A checkout
    // without decks/ builds without the library; the deploy checks it is there.
    turtleDirectoryPlugin({ dir: NS_ROOT, publicPath: "ns" }),
    ...(existsSync(DECKS_ROOT)
      ? [turtleDirectoryPlugin({ dir: DECKS_ROOT, publicPath: "decks" })]
      : []),
    turtleDirectoryPlugin({ dir: `${VOCAB_ROOT}vendor`, publicPath: "vendor" }),
    // The docs (docs/), rendered to pages at docs/ with their diagrams drawn
    // in Chromium (docs/markdown.md#the-docs-as-a-site): their links into
    // the repository lead to VITE_REPO_URL at the commit being built.
    docsSitePlugin({
      repoUrl: () => settings.api!.settings().repoUrl,
      ref: commitSha(),
      version: appVersion(),
      origin,
    }),
    // robots.txt, and the sitemap of every page, the docs' included, on the
    // domain in CNAME (docs/deployment.md#custom-domain-optional): none
    // without one.
    siteMapPlugin({ origin }),
    // The Client ID Document the app logs in with on that domain
    // (docs/authentication.md#the-client-id-document), under the site's name.
    clientIdPlugin({ origin, name: () => settings.api!.settings().appName }),
  ],
  resolve: {
    alias: {
      react: "preact/compat",
      "react-dom": "preact/compat",
    },
  },
  // The worker that reads documents the app did not write (docs/validation.md#off-the-page):
  // a module, so the SHACL engine stays a chunk of its own there, with the Solid client the page has.
  worker: {
    format: "es",
    plugins: () => [solidClientPlugin()],
  },
});
