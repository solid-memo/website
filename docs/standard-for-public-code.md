# The Standard for Public Code

How well Solid Memo meets the [Standard for Public Code](https://www.standardforpubliccode.org/)
(version 0.8.1), what the maintainer decided, and what's left. Each
criterion is a list of requirements, and each requirement is a MUST, a
SHOULD or OPTIONAL. The project is committed to meeting the Standard,
as the commitment badge in its
[README](../README.md#the-standard-for-public-code) says.

This is an assessment of `main` at `97b7f196`, made on 2026-12-30.
`97b7f196` is 8.21.1 with two later changes to this page. Every
requirement of the 16 criteria, MUST, SHOULD and OPTIONAL, was checked
again against the Standard's own list, the tree, its history and the
settings GitHub's public API shows. 442 commits have landed since the
last assessment.

It replaces the assessments of 2026-11-26 (`main` at `feb78041`, 8.5.7),
2026-10-18 (`main` at `befdae42`, 3.11.0, #167), 2026-10-16 (`main` at
`2b780237`, 2.1.1, #78) and 2026-10-11 (the branch
`standard-for-public-code`, on `main` at `cae0a9f`). It replaces the
re-review of 2026-10-13 (`main` at `90652c08` with the branch
`public-code-followup`) and the first one, of `main` at `18eace6` on
2026-10-10. A pass at 5.3.1 on 2026-10-22 was never merged; its small
fixes landed in #232 and #287. This page isn't a promise: items are
checked off and re-assessed as they land.

## Summary

The first assessment found strong engineering and weak process. The
branch `standard-for-public-code` closed most process gaps with files
and checks ([the plan](#the-plan-as-it-landed)): contribution
guidelines, governance, a security policy, CI with one required
`ci-ok` check, a changelog, `publiccode.yml` and `CITATION.cff`. The
maintainer has since changed every setting it asked for
([GitHub settings](#github-settings)).

Since the assessment at 8.5.7, `main` has released 58 versions, up to
8.21.1, with no major version among them. The eleven small fixes that
assessment found are made. The project has published 397 security
advisories, each fixed in a pull request but the first. Outside parties
take part:

- Ponder Source runs its own deployment of the app from its fork;
- issues from people outside the project led to merged work, such as
  Linked Web Storage sign-in and the order of new decks;
- one of them opened the first discussion (#1248);
- solidproject.org lists the app among its apps.

One SHOULD went from partial to met: publishing code not in use
(criterion 1). The MUSTs stay at 40/46. Criterion 11 stays partial:
[standards.md](standards.md) has every specification the last assessment
missed, but this one found four more it lacks.

What's left ([What remains](#what-remains)): actions for the
maintainer (search engines, a second reviewer), nine small fixes, and
gaps in criteria 3, 6, 7, 9, 11, 12, 14 and 16, those in 6, 7 and 16
decided.

## Scorecard

The counts are requirements met out of those in the criterion. Partial
and unknown count as not met; a requirement with nothing to apply to
counts as met, and the text says so.

| # | Criterion | MUST | SHOULD | Verdict |
|---|---|---|---|---|
| 1 | [Code in the open](https://www.standardforpubliccode.org/criteria/code-in-the-open.html) | 3/3 | 1/1 | Compliant |
| 2 | [Bundle policy and source code](https://www.standardforpubliccode.org/criteria/bundle-policy-and-source-code.html) | 2/2 | 2/2 | Compliant |
| 3 | [Make the codebase reusable and portable](https://www.standardforpubliccode.org/criteria/make-the-codebase-reusable-and-portable.html) | 2/2 | 6/8 | Compliant |
| 4 | [Welcome contributors](https://www.standardforpubliccode.org/criteria/welcome-contributors.html) | 3/3 | 4/4 | Compliant |
| 5 | [Make contributing easy](https://www.standardforpubliccode.org/criteria/make-contributing-easy.html) | 5/5 | – | Compliant |
| 6 | [Maintain version control](https://www.standardforpubliccode.org/criteria/maintain-version-control.html) | 1/3 | 4/4 | Non-compliant |
| 7 | [Require review of contributions](https://www.standardforpubliccode.org/criteria/require-review-of-contributions.html) | 1/3 | 1/5 | Non-compliant |
| 8 | [Document codebase objectives](https://www.standardforpubliccode.org/criteria/document-codebase-objectives.html) | 1/1 | 1/1 | Compliant |
| 9 | [Document the code](https://www.standardforpubliccode.org/criteria/document-the-code.html) | 3/3 | 4/5 | Compliant |
| 10 | [Use plain English](https://www.standardforpubliccode.org/criteria/use-plain-english.html) | 5/5 | 2/2 | Compliant |
| 11 | [Use open standards](https://www.standardforpubliccode.org/criteria/use-open-standards.html) | 3/4 | 3/3 | Partial |
| 12 | [Use continuous integration](https://www.standardforpubliccode.org/criteria/use-continuous-integration.html) | 4/4 | 2/3 | Compliant |
| 13 | [Publish with an open license](https://www.standardforpubliccode.org/criteria/publish-with-an-open-license.html) | 4/4 | 1/1 | Compliant |
| 14 | [Make the codebase findable](https://www.standardforpubliccode.org/criteria/make-the-codebase-findable.html) | – | 5/8 | No MUSTs |
| 15 | [Use a coherent style](https://www.standardforpubliccode.org/criteria/use-a-coherent-style.html) | 1/1 | 2/2 | Compliant |
| 16 | [Document codebase maturity](https://www.standardforpubliccode.org/criteria/document-codebase-maturity.html) | 2/3 | 2/2 | Partial |
| | **Total** | **40/46** | **40/51** | |

A criterion is compliant when all its MUSTs are met. It's non-compliant
when more than half of them aren't met, and partial otherwise.

### What changed since 2026-11-26

The assessment of 2026-11-26 scored 40/46 MUSTs and, with its two
corrections, 39/51 SHOULDs.

- **Criterion 1, code not in use published** (SHOULD): partial to met.
  The partial counted branches the maintainer hadn't pushed, a local
  matter that isn't part of the project.

Three verdicts kept their count with new evidence:

- **Criterion 11, every standard listed** (MUST): still partial. The
  specifications missing then are listed, and four others aren't.
- **Criterion 9, examples for all functionality** (SHOULD): still
  partial. A journey now crams a leech and finishes a day, and features
  released since have no example.
- **Criterion 16, ready dependencies** (MUST): still partial, for the
  same four packages. Mermaid 13 no longer brings packages before 1.0.0.

One fact was wrong before: the maintainer's email address is in three
more deck versions than the 205 this page counted (criterion 1).

### Earlier scores

Against the assessment of 2026-10-18 (41/46 and 36/51), the assessment
of 2026-11-26, at 8.5.7, had one MUST go from met to partial and three
SHOULDs go to met:

- every standard listed (11), as standards.md lacked the sign-in
  specifications the app's own Solid client implements;
- software catalogs (14), with the listing on solidproject.org;
- used by several parties, and a roadmap shaped by several parties (3).
  It first scored both partial, asking for more than the Standard does,
  and was corrected on 2026-12-30.

It also recounted criterion 6 with one rule for every merge commit. The
assessment of 2026-10-18 counted a merge queue merge whose body is only
the pull request's title as having a body, so its 113 commits with no
body at `befdae42` were 156.

Against the assessment of 2026-10-16 (41/46 and 34/51), the
assessment of 2026-10-18 had two SHOULDs go from partial to met, with
the fixes of #165: terms explained (10) and a persistent identifier (14).

Against the re-review of 2026-10-13 (41/46 and 36/51), the assessment
of 2026-10-16, at 2.1.1, had two SHOULDs go from met to partial:

- terms explained (10), as DOI had come with the Zenodo archive and
  ACR, WCAG and `EDUC` had been missed;
- the persistent identifier (14), whose entry the re-review hadn't
  checked for the website.

`main` at `90652c08` alone scored 36/46 MUSTs and 31/51 SHOULDs. The
branch `public-code-followup` added 4.3, 7.4, 10.3, 10.6, 11.3, 12.1,
16.2 and the changelog's SHOULD in criterion 16. The branch
`semantic-release` turned 16.3 from met to partial, declaring 1.0.0
ready to use with four dependencies before their own 1.0.0. Its first
release, 1.0.0, met 16.1 and criterion 6's SHOULD to mark released
versions, bringing the MUSTs to 41/46.

The assessment of 2026-10-11 scored 39/46 and 37/51, and the first one
17/44 and 8/50. Each later one was stricter, counting as partial what
isn't done yet, such as reviews by someone else (7.2, 7.5), examples
for every feature (9.6) and a check of the docs' coverage (12.7). The
first assessment counted too few requirements in criteria 1, 10 and
11; the counts above are the Standard's own.

The six MUSTs left are in criteria 6 (old commits with no reason or no
issue link), 7 (no second reviewer), 11 (standards not listed) and 16
(dependencies before 1.0.0).

## GitHub settings

Some requirements depend on settings outside the repository. Their
state on 2026-12-30, read from GitHub's and Zenodo's public APIs:

- Discussions and issues are on; the wiki and projects are off. The
  repository's description is "Spaced-repetition flashcards and courses
  in your Solid Pod.", its homepage solid-memo.com, and it has twelve
  topics.
- The issue forms' labels exist: `deck`, `interop`, `i18n`,
  `accessibility`, `bug` and `enhancement`.
- The ruleset on `main` (24560297) is active. It blocks deletion and
  force pushes, and requires a pull request with no approvals, the
  `ci-ok` check, and the merge queue. A pull request's review threads
  must be resolved before it merges. The merge queue merges with merge
  commits, building each pull request on top of `main` and those ahead
  of it, so the branch need not be up to date
  ([testing.md](testing.md#the-merge-queue)). Its bypass list names
  only "Deploy keys", through which the release pushes each release
  commit.
- The ruleset "version tags" (25032384) is active on `refs/tags/v*`:
  it restricts their creation, update and deletion, and blocks force
  pushes. Its bypass list names "Deploy keys" and the Repository admin
  role.
- Five environments each allow deployments from `main` only:
  `github-pages`, `release`, `journeys`, `storybook` and
  `labour-market-deck`. Each holds its own key as an environment
  secret, and the repository has no secret of its own. The release's
  key, `SEMANTIC_RELEASE_KEY`, is the only deploy key with write access
  to this repository (#80).
- Private vulnerability reporting, secret scanning and push protection
  are on, with no open secret scanning alert. "Allow auto-merge" is on,
  so Renovate can add its pull requests to the merge queue.
- CodeQL's default setup is on, with no open alert.
- Every version from 1.0.0 to 8.21.1, 347 in all, has its tag and its
  GitHub release. Zenodo has archived all but 1.0.1 and 2.1.1 under
  the concept DOI.

## Criteria

### 1. Code in the open

- MUST, met — the source code in use is public. Production runs only
  the newest released version, once its GitHub release is made and CI
  passes on the release commit its tag names, and runs the site CI
  built and tested from that code, given the released version
  ([deployment.md](deployment.md#the-build-ci-tested)). A deploy by
  hand runs only from `main`, deploys the newest version, and runs
  `npm run check` on it first. The journeys' report at
  journeys.solid-memo.com and the Storybook at
  storybook.solid-memo.com are built from this repository too, and
  published through repositories that hold no code of their own
  ([storybook.md](storybook.md)).
- MUST, met — the source of the policy in use is public: the SM-2 and
  FSRS-6 schedulers and the library's rules ([policy.md](policy.md)).
- MUST, met — no sensitive information about users or third parties, and
  no secrets in the tree or its history. The maintainer's email address
  is in the code of conduct, as its contact, and in 208 of the 271
  published deck versions
  ([privacy.md](privacy.md#what-the-project-has-published)).
  - 205 name it as their creator's `foaf:mbox`, by his choice. The other
    66 give the issue tracker as their contact; every version since
    2.1.1 does.
  - Three of those 66, Famous paintings 4 to 6, hold the address in the
    recorded command that made them. The library's check and the
    Studio's read only `foaf:mbox`, and privacy.md doesn't say so
    ([Small fixes](#small-fixes-this-assessment-found)).
- SHOULD, met — publish code not in use. The history, the pull requests,
  the old deck and shape versions and every released version are public.
  Each release is tagged, with its docs in the repository at its tag
  and, since 3.3.0, in an archive on its GitHub release
  ([deployment.md](deployment.md#older-releases-docs)).
- OPTIONAL, met — the footer on every screen links to the About page,
  the docs, the source code, the commit, the changelog, the issue
  tracker and Discussions
  ([`Footer.tsx`](../packages/ui/src/ui/Footer.tsx),
  [configuration.md](configuration.md#vite_repo_url)).

### 2. Bundle policy and source code

- MUST, met — the policy is included. No public policy applies, as
  [policy.md](policy.md) says. It lists the project's own rules and the
  outside rules the code follows, with versions and links: SM-2,
  FSRS-6, the CLDR plural rules, BCP 47, NFC and DCAT-AP. Its own rules
  include the site's Content Security Policy.
- MUST, met — no policy is based on source code, so there's none to
  include.
- SHOULD, met — policy in machine-readable formats: SHACL shapes, the
  library's rules in
  [`libraryRules.ts`](../packages/core/domain/src/release/libraryRules.ts)
  and `curationRules.ts`, and SM-2 and FSRS-6 as pure functions in
  `packages/core/domain`.
- SHOULD, met — CI checks the code against the policy. `sm2.test.ts`
  checks the scheduler against every row of
  [srs.md's worked examples](srs.md#worked-examples), read from the
  page. `fsrs.test.ts` checks it against
  [the FSRS-6 worked examples](srs.md#fsrs-6-worked-examples) and the
  test vectors fsrs-rs publishes, so a change to one that the other
  doesn't match fails. `npm run library:check` refuses a new deck
  version without a license, with the wrong contact, or without its
  languages and picture descriptions.

### 3. Make the codebase reusable and portable

- MUST, met — reusable in other contexts. A build reads its name, its
  repository, its Pod providers and its deck library from `VITE_`
  settings ([configuration.md](configuration.md)), and
  [reuse.md](reuse.md) explains how to run a separate instance. The
  GitHub Pages deploy deploys only released versions, so a fork using
  it releases its own, with its own deploy key
  ([releasing.md](releasing.md#the-deploy-key)), and serves its own
  releases' docs. The site's address follows `CNAME` (#1252).
  [Ponder Source's fork](https://github.com/pondersource/solid-memo)
  does so, with its own domain, since 2026-11.
- MUST, met — no dependency on secret or proprietary software or
  services. The site is static, and every Solid server and identity
  provider it's tested with is open source. A pulled image is pinned by
  exact version and digest, and an image built for the tests from a
  Dockerfile pins its base. The build draws the docs' diagrams in
  Chromium, which is open source, and `DOCS_DIAGRAMS=skip` builds
  without it ([configuration.md](configuration.md#docs_diagrams)).
  Weekly jobs, not gates, check the links, the interop servers, the
  taxonomy and Wikidata's labels, and read the discovery documents of
  the Pod providers onboarding suggests
  ([testing.md](testing.md#pod-providers)). The release, the deploys and
  those jobs run on GitHub Actions, for this deployment only. A build
  needs none of them.
- SHOULD, met — used by several parties. Besides this project's own
  deployment, Ponder Source, a non-profit that maintains forks of open
  source projects, runs
  [its own](https://solid-memo.pondersource.com/) from its fork and
  offers it among [its apps](https://pondersource.com/apps/solid-memo/).
  The fork changes the domain, the page's metadata and how the app
  stores data.
- SHOULD, met — a roadmap shaped by several parties.
  [ROADMAP.md](../ROADMAP.md) names the work people outside the project
  asked for, and says how to propose an item. Issues from four of them
  led to merged work:
  - Linked Web Storage sign-in (#594, #604);
  - the type index (#643, #644, #672, #799);
  - logging in over `http` on a loopback address (#975, #976);
  - corrections to the Solid course (#863, #868);
  - the order of new decks (#1211).

  What Ponder Source's fork had to change by hand led to #1252 and
  #1253.
- SHOULD, not met — developed by several parties. Of the 3,045 commits
  on `main`, 2,372 are the maintainer's, 324 Renovate's, 347 the
  release's and one the project's taxonomy app's. One, `89796353`, has a
  placeholder author, from a test of the maintainer's. No pull request
  from another person has been opened.
- SHOULD, met — configuration rather than code.
- SHOULD, met — localizable. The app speaks six languages, and card
  text written right to left, such as the Arabic decks', keeps its
  direction ([i18n.md](i18n.md)). The docs and the About page are in
  English only, by choice, and say so.
- SHOULD, partial — no situation-specific information. The app's name,
  its Pod providers, its library and its repository links are settings;
  the footer's links and `index.html`'s links to the repository (its
  JSON-LD and its `noscript` source link) follow `VITE_REPO_URL`.
  Still written for this deployment, and listed in
  [reuse.md](reuse.md#6-what-you-edit-by-hand) as files to edit by
  hand:
  - `index.html`'s description and the developer its app-store block
    names;
  - the About page's text;
  - Solid Memo's wordmark and logo;
  - the screenshots of the app;
  - `CNAME`, the one place the site's address is written;
  - `publiccode.yml`;
  - the README;
  - the journeys' and the Storybook's jobs, with the repository and host
    each publishes to;
  - the docs, which the build publishes and which describe this
    deployment.

  reuse.md doesn't list the contact every new library deck must name,
  this project's issue tracker, or a few files such as `CITATION.cff`
  ([Small fixes](#small-fixes-this-assessment-found)).
  The footer's credit to antwika stays, by choice. The tree names no
  path on the maintainer's machine, but three old commits on `main`
  do.
- SHOULD, met — modules documented for reuse: each of the 14 packages'
  READMEs says what it exports and may import.
- SHOULD, met — no single-vendor platform. Any static host serves the
  site ([deployment.md](deployment.md)), and any Solid provider holds
  the data.

### 4. Welcome contributors

- MUST, met — anyone can suggest a change: in an issue from one of the
  issue forms, or in a pull request from a fork, which CI runs on. Every
  pull request, the maintainer's and Renovate's included, is merged
  through the merge queue (#76). People outside the project have opened
  ten issues, and none has opened a pull request.
- MUST, met — contribution guidelines in [CONTRIBUTING.md](../CONTRIBUTING.md).
- MUST, met — governance in [GOVERNANCE.md](../GOVERNANCE.md). It,
  `.github/CODEOWNERS` and CODE_OF_CONDUCT.md name the maintainer's
  account, `@ixuz`. A decision exists only once written in an issue, a
  discussion or a pull request, its commit messages included (decision
  13). GOVERNANCE.md says who holds the domain solid-memo.com, the
  project's one cost, paid by the maintainer (#161), and how donations
  through GitHub Sponsors are used, with no say over decisions (#546).
- SHOULD, met — who pays for reviews: volunteers, in their own time
  ([CONTRIBUTING.md](../CONTRIBUTING.md#review)).
- SHOULD, met — the engagement of organizations: GOVERNANCE.md says
  none is committed.
- SHOULD, met — a public roadmap in [ROADMAP.md](../ROADMAP.md). Its
  "Done recently" lists what came after 1.0.0 and names the work people
  outside the project asked for, up to 8.5
  ([Small fixes](#small-fixes-this-assessment-found)).
- SHOULD, met — activity statistics: the README's badges for commit
  activity, the last commit and the contributors, and links to GitHub's
  pulse and activity graphs.
- OPTIONAL, met — a code of conduct: the Contributor Covenant 2.1, with a
  private email contact for reports.

### 5. Make contributing easy

- MUST, met — a public issue tracker, with seven forms: bugs, features,
  decks and courses, translations, interop reports, a server for the
  interop tests, and accessibility barriers. Blank issues are off. The
  app's footer links the forms, a card from a library deck links the
  deck form to report a mistake (#152), and the error screen links a
  bug report.
- MUST, met — the README links the issues and the pull requests.
- MUST, met — communication channels. The README, CONTRIBUTING.md,
  the issue forms, the app's footer (#113) and the message of the day
  send questions to Discussions, where a learner opened the first one
  on 2026-12-26 (#1248). The project talks only in public and in writing (issues,
  Discussions, pull requests and commit messages), with no chat and no
  calls; only security and code of conduct reports are private
  (decision 13, [GOVERNANCE.md](../GOVERNANCE.md#where-the-project-talks)).
- MUST, met — a closed channel for vulnerability reports.
  [SECURITY.md](../SECURITY.md) points to GitHub's private vulnerability
  reporting. A reporter needs a GitHub account. The project has
  published 397 advisories since 2026-10-20.
- MUST, met — instructions for reporting a vulnerability, in
  SECURITY.md.

### 6. Maintain version control

- MUST, met — every file is in Git.
- MUST, partial — decisions in commit messages.
  - Of the 3,045 commits on `main` at `97b7f196`, 1,213 have no body once
    their trailers are left out, 96 of them from before 1.0.0
    (`d5d13c84`).
  - Since 1.0.0, 1,117 of the 2,638 commits have none: 940 merge commits
    whose message names the pull request that says why, 176 release
    commits and one merge of `main` into a branch (`094e64be`), which CI
    now refuses.
  - Every other commit since 1.0.0 has a body, which CONTRIBUTING.md
    asks to say why: all 1,119 of the maintainer's, all 230 of
    Renovate's and the taxonomy app's one. Renovate's (`commitBody` in
    `renovate.json5`) give each update, from what version to what, where, its source and release
    notes, and why. Each release commit carried its changelog until
    6.29.21. Since, its message is its subject alone,
    `chore(release): X.Y.Z`, and the changelog is in `CHANGELOG.md` and
    the GitHub release.
  - From 1.0.0 on, every commit but the merge commits follows
    Conventional Commits, its type recording the kind of decision.
    CI's `commits` job checks with commitlint that every commit of a
    pull request has a body, and refuses a pull request with a merge
    commit, which commitlint skips.
  - The history can't change, so this stays partial; it applies from
    1.x (decision 12).
- MUST, partial — commit messages link to issues and discussions.
  - Of the 3,045 commits, 1,695 link an issue or a pull request; since
    1.0.0, 1,681 of 2,638. Another 451 since 1.0.0 name a security
    advisory (`Refs: GHSA-…`) instead, as CONTRIBUTING.md asks of a
    security fix.
  - Since the commit checks (#92), every commit of the maintainer links
    one or the other. Of the 506 since 1.0.0 that link nothing, 268 are
    release commits, 228 are Renovate's and two are merges: `094e64be`
    and `05078e24`, an advisory's fix
    ([criterion 12](#12-use-continuous-integration)). The other eight
    are the Arabic decks and the fix released as 1.0.1, rebased onto
    `main` before every pull request was merged with a merge commit.
  - CONTRIBUTING.md asks for a `Closes: #NN` footer. CI's `commits` job
    checks with commitlint that every commit of a pull request names an
    issue, pull request, discussion or advisory, and that the pull
    request closes its issue (`npm run check:closes`).
  - Renovate's updates can't name their pull request, so they carry the
    `Why:` line of their `commitBody`, and their merge commit names the
    pull request.
  - Older commits link nothing, and the history can't change; this too
    applies from 1.x (decision 12).
- SHOULD, met — a distributed version control system: Git.
- SHOULD, met — guidelines ask for one logical change per commit.
- SHOULD, met — released versions marked. semantic-release tags each
  version `vX.Y.Z` and makes a GitHub release of it, `v1.0.0` to
  `v8.21.1`, protected by the ruleset "version tags"
  ([releasing.md](releasing.md)).
- SHOULD, met — diff-friendly formats: CONTRIBUTING.md asks for text
  formats, and `.gitattributes` fixes the line endings.
- OPTIONAL, partial — signed commits and an email address. 1,196 of the
  3,045 commits are signed, each by GitHub: the merge commits, most of
  Renovate's and one edit on the web. The maintainer's own and the
  release commits aren't. Every commit has an author's email address,
  one of them a placeholder (`89796353`).

### 7. Require review of contributions

- MUST, not met — every contribution reviewed by someone other than its
  author.
  - The maintainer merges his own pull requests without review, a
    temporary exception GOVERNANCE.md states, and Renovate merges its
    own once CI passes.
  - Of the 942 pull requests merged into `main` since `90652c08`, 712
    are the maintainer's, 229 Renovate's and one the taxonomy app's.
    Only #55 has an approval, from the maintainer.
  - Of the 170 merged since 8.5.7, 70 are the maintainer's, 99
    Renovate's and one the taxonomy app's. None has a review. Renovate
    merged six of its own, and the maintainer the rest.
  - The 347 release commits reach `main` with no pull request, from the
    `release` environment, holding only what semantic-release writes
    from commits already merged. One advisory's fix reached `main` from
    its private fork with no pull request (`05078e24`).
  - A decided gap while there's one maintainer (decision 12).
- MUST, partial — reviews cover the source, the policy, the tests and
  the docs, as CONTRIBUTING.md says, but no one but the author has
  reviewed a change yet. A decided gap.
- MUST, met — a written reason for every declined contribution,
  required by GOVERNANCE.md and CONTRIBUTING.md, public by decision 13.
  - No pull request from outside the project exists to decline.
  - Since 8.5.7 the maintainer closed two of Renovate's pull requests
    (#1236, #1246). Neither says why: the same updates were merged in
    #1240 and #1247
    ([Small fixes](#small-fixes-this-assessment-found)).
  - Renovate closed one of its own as no longer needed (#1113).
- SHOULD, met — review checks the standards, the architecture and the
  decisions: CONTRIBUTING.md's review checklist for the reviewer.
  `npm run check:boundaries` enforces the import rules, and CI runs
  `npm run check:breaking`, which fails a change to
  [the public API](releasing.md#the-public-api) that no commit calls
  breaking.
- SHOULD, partial — review runs the software and the tests. CI runs
  every gating test on every pull request, a fork's too, and again in
  the merge queue ([testing.md](testing.md#the-merge-queue)). The
  reviewer's checklist says to try a change users see in the app, with
  no reviewer yet.
- SHOULD, not met — a reviewer from a different context.
- SHOULD, not met — no unreviewed changes on `main`. The ruleset
  requires no approval, so the maintainer's and Renovate's pull
  requests reach `main` unreviewed. Renovate merges on its own only
  minor and patch updates of the test servers' images
  ([GOVERNANCE.md](../GOVERNANCE.md#dependency-updates)). It proposes a
  version only once it has been public for 3 days, and npm and uv lock
  no package an update pulls in to a younger version. A bad one can be
  pulled first; that wait isn't a review.
- SHOULD, not met — review within two business days: a stated target
  one volunteer can't assure, and nothing measures it.
- OPTIONAL, not met — review by several reviewers.

### 8. Document codebase objectives

- MUST, met — [objectives.md](objectives.md) states the mission, the
  goals and who the app is for.
- SHOULD, met — objectives.md links each principle to the check that
  enforces it, and [policy.md](policy.md) to the rules behind them.
- OPTIONAL, met — the about page explains the project to the public,
  and opens, like the README, with the maintainer's "Why I made Solid
  Memo". The app's footer links it, and it links the docs, which the
  site publishes at `/docs/` for the current release, objectives.md
  among them (#129, #153, #280).

### 9. Document the code

- MUST, met — all functionality described, for learners in
  [user-guide.md](user-guide.md) and for developers in the topic pages.
  - The user guide describes what came since 3.11.0, such as pausing a
    deck, the message of the day, FSRS-6, cramming leeches and
    palettes. It covers a course's language and preview, zooming a
    picture, choosing a type index and a release's link to try it.
  - The topic pages describe the rest, such as remembering the WebID
    ([onboarding.md](onboarding.md)), Linked Web Storage
    ([lws.md](lws.md)) and the Client ID Document
    ([authentication.md](authentication.md)).
  - What came since 8.5.7 is described too, such as the suggested cram,
    letting a leech go and the one menu at the top. The logo for a
    holiday and the line shown while a server asks the app to wait are
    only in the developers' pages, [theme.md](theme.md) and
    `architecture.md`.
  - One cosmetic change is in no page: the logo comes in one color at a
    time.
  - The site serves these docs at `/docs/`, and the about page, the
    site's page without script and `publiccode.yml` link to them.
- MUST, met — how to install and run, in the README.
- MUST, met — examples of the key functionality: the user guide and the
  29 journeys of the
  [user journeys](https://journeys.solid-memo.com/) report.
- SHOULD, met — an overview for a wide audience: the README's "About"
  and the about page.
- SHOULD, met — how to run a standalone copy: the README's "Run it on its
  own", [reuse.md](reuse.md), and guest mode, a test dataset with no
  Pod.
- SHOULD, partial — examples for all functionality.
  - [markdown.md](markdown.md), [boundaries.md](boundaries.md) and
    [deck-library.md](deck-library.md) have them, and the user guide
    has worked examples for guest mode, the theme, a second instance,
    and exporting and importing a deck file.
  - Journeys show most features since 3.11.0: the FSRS-6 switch,
    palettes, a card's and a course's language, the course preview, a
    release's link to try it, the Graph, pausing a deck and attaching
    an instance by its address. The user guide's table names
    all 29.
  - Since 8.5.7, journeys also cram a leech, finish a day, run the app
    in Swedish, Korean and German, and browse a library deck's cards
    before it's imported.
  - Neither a journey nor a worked example shows these:
    - a release's themes, the message of the day and the highlights
      of what's new;
    - the gold rows and stars of a learned deck or a finished course;
    - the suggested cram, and letting a leech go;
    - the logo for a holiday, and the wait a server asks for;
    - zooming a picture;
    - choosing a type index and removing old registrations;
    - remembering the WebID, the advisory link of a stopped login and
      a folded sources list.
  - No journey shows text written right to left.
- SHOULD, met — the components and their relations, in
  [architecture.md](architecture.md), which follows the packages'
  groups by role (#1020). Its table is right, but its diagram of the
  packages' dependencies leaves out the Solid clients' two packages
  ([Small fixes](#small-fixes-this-assessment-found)).
- SHOULD, met — CI checks the docs: markdownlint, cspell, lychee, the
  prose check (`npm run lint:prose`), the docs' diagrams drawn at build
  time, and the docs' index, [docs.ttl](docs.ttl), which `check:docs`
  holds to every page, with its kind ([testing.md](testing.md#documentation)).

### 10. Use plain English

- MUST, met — the authoritative languages are documented: English only
  (the README, [style.md](style.md#language)).
- MUST, met — English is one of them.
- MUST, met — the docs are up to date in English, the one authoritative
  language.
  - The docs follow the packages' groups by role (#1020) and the public
    API's folder (#1034), and every relative link in the docs and the
    READMEs resolves.
  - What landed since 3.11.0 came with its docs, such as the app's own
    Solid client ([authentication.md](authentication.md)), Linked Web
    Storage, the Storybook ([storybook.md](storybook.md)) and the
    courses' languages.
  - A few passages are behind, such as the glossary's count of GitHub
    environments and what vendor-code.md says of Mermaid
    ([Small fixes](#small-fixes-this-assessment-found)).
- MUST, met — the source code is in English.
- MUST, met — the bundled policy is in English.
- SHOULD, met — terms explained.
  - [glossary.md](glossary.md) covers the code's and the tools' terms,
    such as CI, SPDX, REUSE, Conventional Commits, semantic-release,
    SemVer, DOI, ACR, WCAG and the EU data themes. Since 3.11.0 it has
    the FSRS-6 terms, cram and leech, Hangul and jamo, CLDR, CommonMark
    and GFM, Turborepo and `ci-ok`.
  - Other terms are explained or linked where they're used, such as the
    merge queue ([testing.md](testing.md#the-merge-queue)), Linked Web
    Storage (`lws.md`), the Client ID Document (`authentication.md`)
    and Mermaid ([markdown.md](markdown.md)). The glossary explains Linked
    Web Storage and the Client ID Document too. CORS, used in two
    pages, is explained in neither.
- SHOULD, met — a plain reading level. Long pages open with a plain
  summary. style.md's writing rules ask for short sentences and
  everyday words, and `npm run lint:prose` checks them on every page
  (#321). The technical pages are above that level, for their own
  readers.
- OPTIONAL, met — courtesy translations. The app's messages are in
  Swedish, Korean, German, Spanish and French too. Library decks carry
  their titles, descriptions and keywords in all six, and the label
  decks' cards in several. A course's theory can be read in another
  language (#316). The README says English is the authoritative
  language, and [i18n.md](i18n.md#translations) that it's the source,
  and how each translation was made.

### 11. Use open standards

- MUST, met — data is exchanged in open standards: the Solid Protocol,
  RDF, SHACL, DCAT, SKOS and the rest ([standards.md](standards.md)).
- MUST, met — the status of each standard is recorded: standards.md
  marks the drafts and de facto specifications, and every one used is
  open to read and to implement.
- MUST, partial — every standard is listed with a link.
  - Since 3.11.0 standards.md has added CSS Color, GraphQL, JSON and
    Zenodo's metadata (#232), `dcterms:subject`, Linked Web Storage,
    RFC 8693 and RFC 9728, CommonMark and GFM's tables, the Client ID
    Document, IndexedDB and Web Locks.
  - Since 8.5.7 it has added all that assessment found missing. That is
    the sign-in specifications of the app's own Solid client, such as
    PKCE and OpenID Connect Discovery 1.0, the subject reference data,
    card pictures' formats and the contrast media features.
  - Four that the code uses aren't listed:
    - N-Triples, the format the guest's pod is kept in;
    - RDF 1.2's base direction, which the app keeps on text and writes
      back;
    - WAI-ARIA, which the screens' roles and states follow;
    - Controlled Identifiers, the documents Linked Web Storage sign-in
      reads.
- MUST, met — the drafts and de facto ones don't hinder reuse
  (standards.md), Linked Web Storage and the Markdown extensions among
  them.
- SHOULD, met — where no standard existed, the project publishes its own
  open vocabulary and shapes in `ns/`. `semver-public-api-declaration/frozen/`
  and `npm run check:breaking` keep a published shape or term from
  being taken back ([releasing.md](releasing.md#the-public-api)).
- SHOULD, met — machine-testable standards preferred: two engines in CI
  check data against SHACL shapes.
- SHOULD, met — no non-open standard is used, so there's none to
  prefer.

### 12. Use continuous integration

- MUST, met — all functionality has automated tests, at 100% coverage
  in every package. The 29 TypeScript scripts are covered too
  (`npm run check:scripts`), and CI runs the Python scripts' tests
  before the cross-check ([testing.md](testing.md)).
- MUST, met — contributions pass all tests before they're merged.
  - CI runs on every pull request, in the merge queue and on every push
    to `main`, and `ci-ok` passes only when all the jobs it needs did.
    On `main`, a tree the merge queue already passed isn't tested again
    ([releasing.md](releasing.md#what-each-stage-checks)).
  - `ci-ok` needs `gate`, `check`, `growth`, `site`, `storybook`,
    `library`, `crosscheck`, `pod`, `contract`, `journeys`, `docs`,
    `workflows`, `commits`, `reuse`, `release-files` and
    `dependency-review`. `journeys` runs every journey in Chromium, and
    a set in Firefox, WebKit and on a phone, with axe's checks. The
    jobs for the app's own Solid client against a Pod are advisory.
  - The ruleset requires `ci-ok` on the pull request and again in the
    merge queue, and its bypass list names only "Deploy keys", for the
    release. semantic-release pushes the release commit with its key
    once CI has passed on `main`, and CI checks that commit too before
    it's deployed.
  - One change skipped the queue: the fix for the first published
    [security advisory](https://github.com/solid-memo/website/security/advisories/GHSA-fhp3-h74x-mhrr),
    merged from its private fork on 2026-10-20 (`05078e24`).
    Its push run on `main` was its first CI, and it passed before the
    release. Every advisory's fix since went through a pull request, and
    the ruleset's bypass list no longer lets such a merge past.
  - Since 8.5.7, 170 pull requests and 58 release commits reached
    `main`. Each merge passed CI in the merge queue, and each release
    commit after its push.
  - The interop workflow's advisory servers don't gate, by design
    (`testing.md`), nor does CodeQL, which scans pull requests from the
    repository's own branches, not forks
    ([testing.md](testing.md#code-scanning)).
- MUST, met — guidelines for structuring contributions in
  CONTRIBUTING.md and the pull request template.
- MUST, met — an active contributor who reviews contributions: the
  maintainer, with 347 releases since 2026-10-13, 58 since 8.5.7, a
  thin margin (criterion 7).
- SHOULD, met — test results are public, a fork's pull request's too.
- SHOULD, met — one issue per pull request, as CONTRIBUTING.md asks;
  `npm run check:closes` checks that a pull request closes its issue.
- SHOULD, partial — coverage monitored. Each package's test coverage is
  in the CI run's summary, and `npm run check:docs` checks that every
  page in `docs/` is in [the docs' index](docs.ttl). Nothing measures
  the docs' coverage: every package, app and end-to-end suite has a
  README today, but no check holds it. `npm run check:exports` finds an
  export only tests use, and nothing checks that every export has a
  comment.
- OPTIONAL, partial — the policy and the docs tested against the code.
  - The generated vocabulary, the vendored packages' list, the SM-2 and
    FSRS-6 tables and the public API in `semver-public-api-declaration/`
    are checked: a test writes each file from the code and fails when
    they disagree
    ([semver-public-api-declaration/README.md](../semver-public-api-declaration/README.md)).
  - The built site's test checks that every address publiccode.yml
    names on the site's domain is a page the build serves.
  - `npm run check:docs` fails on an `npm run` in the Markdown that
    names no script, and on a page without its kind and summary.
  - `npm run check:dependencies` holds
    [vendor-code.md](vendor-code.md#maturity) to the dependencies it
    allows, and the interop test holds [interop.md](interop.md) to each
    server's expected failures.
  - standards.md, the answers CSV's columns in statistics.md and
    testing.md's list of CI jobs aren't checked.
- OPTIONAL, met — the docs tested for style and broken links:
  markdownlint, cspell, the prose check and lychee.
- OPTIONAL, partial — the software tested with the docs' examples:
  `sm2.test.ts` and `fsrs.test.ts` use srs.md's, but the docs' Turtle
  examples aren't checked.

### 13. Publish with an open license

- MUST, met — the code and docs are under the MIT License, and the
  decks carry their own open licenses: CC0-1.0, CC-BY-4.0 or
  CC-BY-SA-4.0.
- MUST, met — MIT is approved by the OSI.
- MUST, met — a license file, and every license's text in `LICENSES/`.
- MUST, met — no copyright transfer and no contributor license
  agreement ([CONTRIBUTING.md](../CONTRIBUTING.md#licensing)).
- SHOULD, met — machine-readable notices in every file, by REUSE. The
  `docs` job, which `ci-ok` needs, runs `reuse lint`
  ([style.md](style.md#licenses)) over the 2,689 files REUSE reads,
  `semver-public-api-declaration/` included. It passed in the merge
  queue's run of `97b7f196`. `npm run check:reuse` checks that
  each deck is listed under the license it states.
- OPTIONAL, met — several licenses: MIT for the code and the docs,
  each deck's own license, and Apache-2.0 and CC-BY-4.0 for the
  vendored shapes.

### 14. Make the codebase findable

- SHOULD, not met — a descriptive name. The project is "Solid Memo", but
  the repository is still called `website`, by choice.
- SHOULD, met — a short description, on the repository, in
  `package.json` and in `publiccode.yml`. The repository's mentions
  courses, and the other two don't.
- SHOULD, met — submitted to software catalogs. solidproject.org lists
  Solid Memo among its apps, under Education, since 2026-11-07. It's in
  no public code catalog.
- SHOULD, met — a website that explains the problem for different
  readers: [solid-memo.com/about](https://solid-memo.com/about/), for
  learners, deck authors, technologists and decision makers.
- SHOULD, not met — findable by name in a search engine. A web search
  for "Solid Memo flashcards" on 2026-12-30 didn't find the project. One
  that also named Solid Pods found the GitHub releases and
  solidproject.org's listing, but not the site. The site isn't
  registered with any search engine.
- SHOULD, not met — findable by the problem it solves: a web search for
  an open source flashcard app that leaves learners their own data, on
  2026-12-30, didn't find it.
- SHOULD, met — a persistent identifier whose entry names the major
  contributors, the repository and the website.
  - Zenodo gives each GitHub release a DOI. The concept DOI,
    [10.5281/zenodo.23351087](https://doi.org/10.5281/zenodo.23351087),
    is in `CITATION.cff` and the README, and resolves to 8.21.1.
  - Zenodo doesn't take `CITATION.cff`'s `url`, so `.zenodo.json` lists
    the website (#165). Every entry since 3.11.0 names the author, the
    repository and solid-memo.com
    ([releasing.md](releasing.md#what-a-release-does)).
  - Software Heritage's copy of the code (#131) names the repository
    alone, and was last visited on 2026-12-27.
- SHOULD, met — machine-readable metadata: `publiccode.yml`, checked in
  CI, whose `documentation` is the docs on the site; `CITATION.cff`; and
  `.zenodo.json`, which Zenodo reads from each release.
- OPTIONAL, met — a domain of its own, solid-memo.com. The vocabulary,
  the shapes and the decks live under it, so the data in people's pods
  depends on it. The maintainer registers and pays for it one year at a
  time. [GOVERNANCE.md](../GOVERNANCE.md#the-domain) says who holds it,
  where its expiry is public, and that it stays renewed for at least 3
  years if the repository is archived.
- OPTIONAL, not met — regular talks at conferences. The maintainer
  introduced the app at a meeting of the W3C Solid Community Group on
  2026-11-11, which isn't a conference.

### 15. Use a coherent style

- MUST, met — a style guide, [style.md](style.md), with rules for the
  code, Turtle, comments, the docs, their page kinds and their writing.
- SHOULD, met — style checked by Biome, the Turtle formatter,
  markdownlint, cspell and the prose check, in `npm run check` and CI.
  - Biome's lint fails on modules that import each other in a circle,
    and on a function with a cognitive complexity above 30, lowered
    from 87 in three steps (#183, #243, #526).
  - A Biome plugin of the project's own refuses spreading a large array
    into `push` (#766).
  - A rule is turned off only for the files its reason names
    ([style.md](style.md#formatting)).
- SHOULD, met — rules for comments and docs, in style.md.
- OPTIONAL, met — rules for understandable English, there too, which
  `npm run lint:prose` checks.

### 16. Document codebase maturity

- MUST, met — versioned.
  - semantic-release releases each version (criterion 6); the site
    runs only the newest, and the footer shows which.
  - Since 3.3.0 (#129), each GitHub release carries its docs as an
    archive ([deployment.md](deployment.md#older-releases-docs)).
  - 2.0.0 was a major version by mistake: no commit in it breaks
    anything, but semantic-release read a line in a commit's body as a
    breaking change, as [releasing.md](releasing.md) says. The release
    counts only a `BREAKING CHANGE:` footer (#84, in 2.0.1).
  - Every major version since is a real break, which its commit marks
    with `!` and a `BREAKING CHANGE:` footer, and the changelog says
    what it breaks:
    - 3.0.0 (#119) and 6.0.0, new card formats;
    - 4.0.0 and 5.0.0, new formats of the preferences and the deck
      schedules;
    - 7.0.0, the type index no longer registers each data class;
    - 8.0.0, the app no longer repairs or removes data that doesn't fit
      the shapes.
  - No version since 8.0.0 breaks anything.
- MUST, met — maturity stated. The README, the about page and
  `publiccode.yml` (`developmentStatus: stable`) say the app is stable
  from 1.0.0, its first version, and the releases page lists each
  released version. No version before 1.0.0 was released, so the
  footer shows no version the docs disown.
- MUST, partial — a version ready to use depends only on versions ready
  to use.
  - 1.0.0 is declared ready, and `npm run check` refuses a prerelease or
    0.x dependency of the app but four, each with its reason in
    [vendor-code.md](vendor-code.md#maturity) (decision 14):
    - `rdf-validate-shacl` 0.7 and `rdf-validate-datatype` 0.3, the
      SHACL engine the app uses;
    - `@inrupt/solid-client-errors` 0.0, released with
      `@inrupt/solid-client` 4;
    - `process` 0.11, final at 0.11 by its maintainer's choice.
  - The check covers the app's own Solid client too, which adds none.
  - Development tools bring packages before 1.0.0 too, none of them
    shipped. vendor-code.md names Mermaid as the only such tool, but
    Mermaid 13 brings none, and markdownlint-cli2 is itself one
    ([Small fixes](#small-fixes-this-assessment-found)).
  - While the app was in beta, no version was declared ready, and this
    held.
- SHOULD, met — a summary of changes, in [CHANGELOG.md](../CHANGELOG.md).
  semantic-release writes each version's entry from the commits, and a
  section written by hand sums up 1.0.0. The footer on every screen
  links to it.
- SHOULD, met — the version scheme, in `releasing.md`, with
  [the public API](releasing.md#the-public-api) a version promises and
  what counts as breaking for data in pods.
- OPTIONAL, met — Semantic Versioning, from 1.0.0, with
  `npm run check:breaking` in CI since 2.0.0. 2.0.0 raised the major
  version with nothing broken, which Semantic Versioning allows.

## Decisions made

The maintainer made these choices, each recorded where it applies.

1. **Governance.** One maintainer decides, in public, and gives reasons.
   A regular contributor can be invited as a co-maintainer. A
   maintainer who steps away hands the organization and the domain to
   a co-maintainer; otherwise the repository is archived and the domain
   stays renewed for at least 3 years ([GOVERNANCE.md](../GOVERNANCE.md)).
2. **Security contact.** GitHub's private vulnerability reporting only:
   no email address and no `/.well-known/security.txt`
   ([SECURITY.md](../SECURITY.md)).
3. **Review.** The maintainer merges his own pull requests without a
   second reviewer, a stated, temporary exception
   ([GOVERNANCE.md](../GOVERNANCE.md#merging)), and invites a second
   reviewer.
4. **Email in decks.** The 205 published deck versions keep
   `foaf:mbox`, as a published version is never edited. A new version
   names the project's contact, a `dcat:contactPoint` at the issue
   tracker, with no email address, which `npm run library:check` checks
   for every version not published at the base
   ([deck-library.md](deck-library.md#contact), [privacy.md](privacy.md)).
5. **Repository name.** Kept as `website`; the description and the
   metadata name the project.
6. **License of `docs/` and `ns/`.** MIT, as for the code, stated in the
   README and set up with REUSE.
7. **Maturity and versions** (2026-10-13), replacing "beta, Semantic
   Versioning at 0.x, tagged by hand, with a changelog in the Keep a
   Changelog format".
   - Every commit, Renovate's included, follows Conventional Commits
     1.0.0, checked by commitlint in CI.
   - semantic-release releases a version on every push to `main` with a
     releasable commit, once CI has passed. It commits the version and
     the changelog back to `main` with a deploy key the ruleset lets
     bypass its pull request, tags the commit and makes a GitHub
     release, from which Zenodo mints a DOI.
   - The first version is 1.0.0, and stable, and 0.1.0 is never tagged
     ([releasing.md](releasing.md),
     [CONTRIBUTING.md](../CONTRIBUTING.md#commit-messages)).
   - deploy.yml deploys only the commit a version tag names
     ([deployment.md](deployment.md)).
8. **Renovate.** A person merges each update, except the end-to-end
   test servers' images and commits, which are merged automatically
   through pull requests (`automergeType: 'pr'`) once CI passes.
   Renovate can't approve its own pull requests and gets no bypass:
   once `main` requires an approval, a maintainer approves each update
   before automerge. If that's too many approvals, automerge is
   narrowed, not the review
   ([GOVERNANCE.md](../GOVERNANCE.md#dependency-updates)).
9. **Formatting.** Biome, with a line width of 100
   ([style.md](style.md#formatting)).
10. **Spelling.** American English everywhere, checked by cspell.
11. **Code of conduct.** The Contributor Covenant 2.1, with reports to
    the maintainer's email, published for that purpose.
12. **Criteria 6 and 7 with one maintainer** (2026-10-13). Decisions in
    commit messages (6.2) and links to issues (6.3) apply from 1.x, and
    the commits before 1.0.0 stay as they are. Review by another
    contributor (7.1) and reviews that cover the source, the policy,
    the tests and the docs (7.2) are gaps while there's one
    maintainer.
13. **Open, written communication** (2026-10-15).
    - All collaboration, maintenance, decisions and discussion happen
      openly and in writing: issues, Discussions, pull requests and
      their reviews, and commit messages, where every decision and its
      reasons can be found and linked.
    - The project runs and endorses no chat, direct messages, or voice
      or video calls or meetings. Something said elsewhere counts for
      nothing until it's written up in public, and a maintainer points
      such a message to the public channel. This binds the maintainers
      between themselves too.
    - The two exceptions are private but written: security
      vulnerabilities go in a private advisory, made public once the fix
      is deployed, and code of conduct reports go by email or through
      GitHub's Report abuse
      ([GOVERNANCE.md](../GOVERNANCE.md#where-the-project-talks)).
14. **Dependencies before 1.0.0** (2026-10-15). Solid Memo is stable
    within an ecosystem not yet at 1.0: the Solid Protocol and
    Solid-OIDC are drafts, and the libraries around them are 0.x. The
    dependencies before 1.0.0 that
    [vendor-code.md](vendor-code.md#maturity) allows stay, each with its
    reason, and criterion 16's MUST is a recorded gap until they reach
    1.0.0 or a ready replacement exists. A new one is refused unless
    added there with its reason.

Whatever is decided later:

- Deck attribution stays "Compiled by Anton Wiklund with the help of AI".
  No contribution or review text may say or imply that the maintainer
  reviews decks.
- Published `decks/*/vN.ttl`, `ns/shapes/*/vN.ttl` and `ns/vocab/vN.ttl`
  files are never edited; a change ships as a new version.

## What remains

Each item below starts with its state: **Done.** when it has landed,
**Open.** when it hasn't.

### GitHub settings (admin)

Only an admin of the repository can change these. All are done, as
[GitHub settings](#github-settings) records:

- **Done.** **Private vulnerability reporting**, its exclusion gone
  from `lychee.toml`. *(5)*
- **Done.** **Secret scanning and push protection.** *(1)*
- **Done.** **Discussions**, their exclusion gone from `lychee.toml`.
  *(5)*
- **Done.** **Topics**, beside the description and homepage. *(14)*
- **Done.** **Labels** for the deck, interop and translation forms.
- **Done.** **The ruleset on `main`** (24560297), with no bypass for
  Renovate. *(7, 12)*
- **Done.** **Allow auto-merge.**
- **Done.** **The merge queue on `main`** (#76). *(7, 12)*
- **Done.** **The `github-pages` environment**, `main` its only
  deployment branch; the deploy runs from `main` even when it deploys
  a version's tag. *(1, 12)*

### Actions for the maintainer

- **Done.** **The blame-ignore list.** The branch
  `standard-for-public-code` was merged with a merge commit (#37), so
  the reformat's SHA in `.git-blame-ignore-revs` (`7646413`, "Reformat
  the code with Biome") names a commit on `main`
  ([style.md](style.md#formatting)). *(15)*
- **Done.** **Zenodo**, connected to the repository. *(14)*
- **Done.** **The release's deploy key**, before the branch
  `semantic-release` was merged: an SSH key pair whose public key is a
  deploy key with write access, and whose private key is the repository
  secret `SEMANTIC_RELEASE_KEY`, later moved into the `release`
  environment. "Deploy keys" went on the bypass list of the ruleset on
  `main` ([releasing.md](releasing.md#the-deploy-key)). *(1, 6, 16)*
- **Done.** **The first release.** The merge of the branch
  `semantic-release` released 1.0.0: the release commit and `v1.0.0`
  are on `main`. *(1, 6, 16)*
- **Done.** **A ruleset for version tags**, on `refs/tags/v*`. The
  deploy deploys the commit a version tag names, so without it anyone
  with write access could pick what's deployed. *(1)*
- **Done.** **The `release` environment** (#80), made, or opened if a
  run had made it, with `main` as its only deployment branch, the key
  moved into it and the repository secret, which a workflow on any branch can
  read, deleted. It stays the only deploy key with write access, as
  both rulesets' bypass lets every such key past. *(1)*
- **Done.** **The DOI**, in `CITATION.cff` and the README. *(14)*
- **Done.** **Software Heritage.** A copy of the repository is
  [preserved there](https://archive.softwareheritage.org/browse/origin/?origin_url=https://github.com/solid-memo/website),
  first as snapshot
  `swh:1:snp:dcf5c64c3cf402c99c0cf9ab72ebe36ba158d74b` (3.2.0), and
  revisited for new commits. The repository stays maintained where it
  is; the copy keeps the code findable if GitHub ever isn't. *(14)*
- **Done.** **The Solid community's app list.** solidproject.org lists
  Solid Memo under Education. *(3, 14)*
- **Done.** **The leftover `pc/*` and `*-backup` branches**, deleted.
  *(1)*
- **Open.** **Search engines:** verifying solid-memo.com in Google
  Search Console and Bing Webmaster Tools, and submitting
  `sitemap.xml`. *(14)*
- **Open.** **A second reviewer.** Once there's one, the ruleset on
  `main` requires one approval and code-owner review, and Renovate's
  pull requests wait for a maintainer's approval before automerge
  (decision 8). *(7, 12)*

### Small fixes earlier assessments found

- **Done.** **Terms, the DOI's entry, CodeQL in the docs, ROADMAP.md
  and the user guide**, from the assessment of 2026-10-16, made in
  #165 and released in 3.11.0. *(4, 9, 10, 12, 14)*
- **Done.** **privacy.md, the user guide's journeys and the journeys'
  README**, from the assessment of 2026-10-18 (#167, #177). *(1, 9,
  10)*
- **Done.** **`.zenodo.json` in standards.md**, from the assessment of
  2026-10-18, with CSS Color, GraphQL and JSON (#232). *(11)*
- **Done.** **The five gaps of the pass at 5.3.1** in the docs and the
  release notes (#281, #287).
- **Done.** **The eleven small fixes of the assessment of 2026-11-26**
  in standards.md, ROADMAP.md, the user guide, theme.md, the glossary,
  reuse.md, releasing.md, GOVERNANCE.md and a test's fixture (#1072).
  *(1, 3, 4, 7, 9, 10, 11, 12)*

### Small fixes this assessment found

Found on 2026-12-30. The scores above are still the assessment's; the
next one counts what the fixes made since change.

- **Done.** **standards.md's four gaps:** N-Triples, RDF 1.2's base
  direction, WAI-ARIA and Controlled Identifiers. Its IndexedDB row says
  "W3C specification", where the page it links is a Working Draft. RFC
  6585, RFC 6750 and RFC 7519 are listed since too. *(11)*
- **Open.** **The email address in Famous paintings 4 to 6.** privacy.md
  says that versions after the first 205 have none. The next version can
  leave it out, and the library's check can refuse an address in any
  text, not only in `foaf:mbox`. *(1)*
- **Open.** **vendor-code.md's Mermaid.** Mermaid 13 no longer brings
  the packages it names, and other development tools do bring packages
  before 1.0.0. The license exception for `elkjs` in `ci.yml` is no
  longer needed. *(16)*
- **Open.** **architecture.md's diagram** of the packages' dependencies
  leaves out `solid-client` and `inrupt-client`, and calls `build-tools`
  "site". *(9)*
- **Open.** **The glossary**, which counts three GitHub environments
  where there are five, and has no entry for CORS. *(10)*
- **Open.** **reuse.md's list of what to edit**, without the contact
  `LIBRARY_CONTACT` makes every new library deck name, `CITATION.cff`,
  `.zenodo.json`, `CODEOWNERS`, `FUNDING.yml` and the issue forms'
  links. `apps/web/.env.example` names an old path for the Pod
  providers' list, and configuration.md's counts of sentences and links
  are out of date. *(3, 10)*
- **Done.** **The user guide**, without the logo for a holiday and the
  line shown while a server asks the app to wait. theme.md doesn't say
  that the logo comes in one color at a time. *(9)*
- **Done.** **Examples** of each feature criterion 9 lists as shown by
  neither a journey nor a worked example, and of others the user guide
  describes, such as confirming a deck's documents, one deck's own
  limits and downloading the answers. *(9)*
- **Open.** **ROADMAP.md.** "Done recently" stops at 8.5. *(4)*
- **Open.** **#1236 and #1246**, closed with no comment. Each needs a
  line naming the pull request that replaced it. *(7)*

### Gaps that remain

These aren't met, and the settings and actions above don't close them:

- **Criterion 7, review by another person.** A decided gap (decision
  12). A second reviewer, with one approval required on `main` for
  every pull request, closes the MUST on review and the SHOULD on no
  unreviewed changes, and shows reviews that cover the four areas and
  run the app. The other SHOULDs need a reviewer from a different
  context, and, for review within two business days, enough reviewers
  and a way to measure it.
- **Criterion 3, developed by several parties.** Other parties use the
  code and shape the roadmap, but none has a commit on `main` yet.
- **Criterion 3, situation-specific information.** The files criterion
  3 lists, which [reuse.md](reuse.md#6-what-you-edit-by-hand) lists
  for a copy to change, and three old commits that name paths on the
  maintainer's machine.
- **Criterion 6, decisions in commit messages.** 96 of the 407 commits
  on `main` before 1.0.0 record no reason, and rewriting `main` isn't
  an option. The requirement applies from 1.x (decision 12). Since,
  only merge commits, which name their pull request, and release
  commits have no body, and CI refuses any other commit with none.
- **Criterion 6, links to issues.** 506 commits since 1.0.0, most of
  them release commits and Renovate's, and most older ones, link no
  issue. The requirement applies from 1.x (decision 12), and CI
  refuses a new commit that names no issue or advisory.
- **Criterion 9, examples for all functionality**, and **criterion 11,
  every standard listed**, until the next assessment checks what the
  small fixes above added.
- **Criterion 12, the docs' coverage**: READMEs and export comments.
- **Criterion 16, dependencies ready to use.** A decided gap (decision
  14), closed when each of the four
  ([vendor-code.md](vendor-code.md#maturity)) reaches 1.0.0 or has a
  ready replacement. [`shacl-engine`](https://github.com/rdf-ext/shacl-engine)
  1.x exists, but brings in packages before 1.0.0 of its own, and a
  SPARQL engine the app doesn't need.
- **Criterion 14, findability.** The name is kept by choice; search
  engines wait for the action above.

## The plan, as it landed

The first assessment's plan, each item marked **Done.** or **Open.**
Most of it landed on the branch `standard-for-public-code`.

### Phase 1: files and small fixes

- **Done.** **Footer**, its repository URL from `VITE_REPO_URL`, in
  every language the app speaks, with the version
  ([`Footer.tsx`](../packages/ui/src/ui/Footer.tsx), criterion 1).
- **Done.** **`CONTRIBUTING.md`**, linked from the README.
- **Done.** **`GOVERNANCE.md`** and `.github/CODEOWNERS`.
- **Done.** **`SECURITY.md`.** No `security.txt`, as decided.
- **Done.** **Templates.** The issue forms, `config.yml`, which points
  conduct reports to their email contact, the pull request template,
  and `CODE_OF_CONDUCT.md`.
- **Done.** **README.** About, Status, Run it on its own, Contributing,
  the language statement, the badges, the journeys report and the
  licenses.
- **Done.** **New pages**: [objectives.md](objectives.md),
  [policy.md](policy.md), [standards.md](standards.md),
  [privacy.md](privacy.md) and [glossary.md](glossary.md), the full SM-2
  citation, and links to the specifications.
- **Done.** **`ROADMAP.md`.**
- **Done.** **Metadata and style.** `publiccode.yml`, `CITATION.cff`,
  `CHANGELOG.md`, [releasing.md](releasing.md), `.gitattributes`,
  `.editorconfig`, [style.md](style.md), the root `package.json`'s
  metadata, and the JSON-LD in `apps/web/index.html`.
- **Done.** **Package docs.** A README and a `description` for each
  package, `e2e/journeys` in [architecture.md](architecture.md), and
  the 0.x dependencies' maturity in
  [vendor-code.md](vendor-code.md#maturity).
- **Done.** **Branches**, the leftover `pc/*` and `*-backup` ones
  deleted.

### Phase 2: CI and GitHub settings

- **Done.** **`ci.yml`.** Runs on every pull request and on pushes to
  `main`, with the `ci-ok` job, a read-only token and no secrets.
- **Done.** **The deck library's base.** Compared in `ci.yml`'s
  `library` job, which `ci-ok` waits for; `ns.yml`, whose other checks
  were all in `ci.yml`, is gone.
- **Done.** **`deploy.yml`**, which deploys as criterion 1 says.
- **Done.** **`renovate.json5`.** `automergeType: 'pr'`, and a
  `commitBody` that records each update and why.
- **Done.** **Checks in `npm run check`.** The docs index
  (`npm run check:docs`), prerelease dependencies
  (`npm run check:dependencies`), and each package's coverage in the
  run's summary.
- **Done.** **A docs job.** lychee (offline on every change, online
  weekly), `reuse lint` and the publiccode.yml parser; markdownlint and
  cspell run in `npm run check`, so in the check job.
- **Done.** **License required.** `npm run library:check` refuses a new
  deck version without `dcterms:license`, and `sm2.test.ts` checks the
  scheduler against [srs.md](srs.md#worked-examples) (criterion 2).
- **Done.** **GitHub settings**, listed above.

### Phase 3: larger work

- **Done.** **Configuration.** `VITE_APP_NAME`, `VITE_REPO_URL` and
  `VITE_POD_PROVIDERS`, [configuration.md](configuration.md),
  [reuse.md](reuse.md), and a generic custom domain section in
  [deployment.md](deployment.md). No CI build under a subpath.
- **Done.** **User documentation.** [user-guide.md](user-guide.md),
  [statistics.md](statistics.md), [browsing.md](browsing.md), examples
  in [markdown.md](markdown.md) and [boundaries.md](boundaries.md), and
  a plain summary at the top of long pages.
- **Done.** **Formatter and linter.** Biome in `npm run check`, with the
  reformat in `.git-blame-ignore-revs`.
- **Done.** **REUSE.** `REUSE.toml`, `LICENSES/`, SPDX headers, the
  license on the `ns/` graphs ([vocab.md](vocab.md#license)),
  `reuse lint` in CI, and `npm run check:reuse` for the decks' licenses.
- **Done.** **Releases.** semantic-release releases each version from
  the commits, the footer shows it, and only released versions are
  deployed, from protected tags. Zenodo archives each release, and
  Software Heritage keeps a copy (criteria 1, 6, 14 and 16).
- **Open.** **Findability.** The about page is in the build's sitemap,
  and solidproject.org lists the app; search engines remain.
- **Done.** **Deck contact.** New deck versions name the project's
  contact.
- **Open.** **A second reviewer.**

## Checking progress

- The full check passes at 100% coverage after every code change, and
  `npm run crosscheck`, `npm run format:turtle` and `npm run library`
  after a change to `ns/` or `decks/`.
- GitHub's community profile (`/community`) shows every item.
- A pull request from a fork runs CI, `ci-ok` is required, and the
  template appears.
- A pull request that edits a published deck version fails.
- A deploy by hand from a branch other than `main` is skipped.
- A push to `main` that releases nothing isn't deployed; a release
  commit is, once CI passes on it, and a deploy by hand deploys the
  newest version.
- The footer's links open the source code, the commit and the issues on
  `solid-memo/website`.
- GitHub's blame of a reformatted file on `main` shows the change that
  wrote each line, not the reformat.
- `lychee.toml` excludes no address whose setting or tag now exists.
- A re-assessment goes through the criteria again and updates the
  scorecard with the commit of `main` assessed and the date. It counts
  a body as what's left once the trailers are left out, and a link as
  an issue or pull request number or address.
