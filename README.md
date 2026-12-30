# Votula

Votula, Ltd. — Liberland's blockchain and crypto branch. Eight pages plus a brand-language reference. Live at **https://votula.ll.land**.

This repository used to be the `votula/` folder of `liberland/site` and moved here with its history. `liberlandlimited.com/votula/` only redirects here.

## How the site works

Every page is a small HTML file that loads the same shared code and then its own content. The browser
turns the JSX into JavaScript itself, so there is nothing to build.

**In:** the address of the page, `src/data.jsx` (facts), Google Fonts
**Out:** the finished page; the site stores nothing and sends nothing

```
OPEN A PAGE                                               [<page>.html]
|
+-- 1. Load the libraries                                 [vendor/]
|      React, ReactDOM, Babel
|
+-- 2. Load the facts                                     [src/data.jsx -> window.VT_DATA]
|      placeholder figures, protocol, company record, links
|
+-- 3. Load the shared pieces                             [src/kit.jsx -> window.VT]
|      marks and motifs, page parts, cards, data blocks, helpers
|
+-- 4. Load the frame                                     [src/chrome.jsx]
|      menu, footer, mountPage
|
+-- 5. Load the content of this page                      [src/page-<name>.jsx -> window.VT_PAGE]
|      one function per section, listed in order at the end of the file
|
+-- 6. Put it together                                    [mountPage]
    |
    +-- 6.1 Menu                                          [Nav]
    |       FOR EACH link
    |          IF its id is the data-page of this <body>?
    |             yes -> mark it as the current page
    |       IF the window is narrower than 940px?
    |          yes -> show the burger, open the links on click
    |          no  -> show the links in a row
    |
    +-- 6.2 Content                                       [window.VT_PAGE]
    |
    +-- 6.3 Footer                                        [Footer]
    |       site map, company record, disclaimer
    |
    +-- 6.4 Fade sections in while scrolling              [useReveal]
    |
    +-- 6.5 IF the address ends with #something?
            yes, and it is on the page -> scroll to it
            otherwise                  -> stay at the top
```

The pages and their sections, in the order the visitor reads them. Each name is a function `<Name>Section`
in the file of that page:

```
index.html     page-home.jsx      Hero, StatStrip, Marquee (MarqueeStrip), WhatWeDo, ArkVillage,
                                  Mechanism, Audience, Proof, LiberlandTie, Closing
protocol.html  page-protocol.jsx  Hero, WhatItIs, ModuleMap, Systems, RuleChange, Parameters,
                                  Audit, Operator
property.html  page-property.jsx  Hero, Why, Mechanism, Cadastre, Offerings, Risk, NextStep
llm.html       page-llm.jsx       Hero, WhatItIs, Staking, Lending, Treasury
builders.html  page-builders.jsx  Hero, Rails, Code, Grants
company.html   page-company.jsx   Hero, Billing, WhoWeAre, Structure, Compliance, Contact
docs.html      page-docs.jsx      Hero, ContentsMenu, then one <Name>Doc function per article
brand.html     page-brand.jsx     Hero, Idea, Marks, Colour, Type, Motifs, Voice, Components,
                                  Guardrails
```

**Decisions**

- **No modules.** Babel in the browser runs each file as an ordinary script, so all files share one global
  scope. They hand things over through `window.VT_DATA`, `window.VT` and `window.VT_PAGE`. The order of the
  `<script>` tags therefore matters, and two files loaded by the same page must not use the same name for
  different things.
- **Facts live only in `data.jsx`,** so that a new protocol release is one edit. Some figures are also
  written inside sentences on the pages; search for the old value when a fact changes.
- **The jump to `#section` is done by hand.** The browser looks for the section before React has drawn
  anything, does not find it and stays at the top.
- **A piece moves to `kit.jsx` once a second page needs it.** Until then it stays with its page. Every page
  compiles `kit.jsx` again in the browser, so whatever is in it slows all of them down.

## Tests

```
npm run test:unit         # unit tests: about a second, needs only Node 22, nothing to install
npm install && npm test   # browser tests (Playwright): about half a minute
```

GitHub runs the unit tests on every pull request and every push to `main` (`.github/workflows/test.yml`).
A failed test does not stop the deployment, which is a separate workflow.

| File | What it checks |
|---|---|
| `unit-tests/data.test.js` | Facts written in two places agree: address, IBC number, dates, release tag. Tables have no missing cells. The billing block is exact. |
| `unit-tests/kit.test.js` | Widths of progress bars, the wave line, which steps are dashed, fading in, safe external links. |
| `unit-tests/chrome.test.js` | Highlighted menu item, footer with the company record, order of the page, jumping to a `#section`. |
| `unit-tests/pages.test.js` | Every page: script order, one main heading, unique ids, links to sections that exist, no missing values. Also the offerings, the copy button, the contact cards and the contents of the docs. |
| `tests/site.spec.js` | The same site in a real browser: pages load, links work, nothing overflows on a phone. |

`unit-tests/load-site.js` is the helper that runs the browser files in Node. Its header says what is faked.

**Not covered:** whether the figures are true (compare them with the certificates and the release by hand),
how the pages look, and Google Fonts.

## Deployment

`.github/workflows/deploy.yml` publishes the repository as it is (no build step) on GitHub Pages on every push to `main` (or by hand: Actions → Deploy votula.ll.land → Run workflow). The deployed commit is in `/version.txt`. Settings → Pages: source GitHub Actions, custom domain votula.ll.land. DNS: `votula` CNAME `liberland.github.io`.

## Development

No build step: vendored React 18 plus in-browser Babel, the same pattern as `liberland-limited/`. Pages are plain HTML shells that load shared `src/*.jsx` components; `styles.css` holds the design tokens.

```
npx serve .        # any static server; do not use -s, this is a multi-page site
```

The design system is documented at `brand.html`.

`src/data.jsx` holds two separate blocks of facts, and the distinction matters:

- `CHAIN` — the protocol Votula operates. Every value is transcribed from the
  [`audit-freeze-2026-08-03`](https://github.com/Balazs091/Liberland-blockchain/releases/tag/audit-freeze-2026-08-03)
  release of the Liberland EVM repository (`docs/Protocol-Parameters.md`, `docs/Architecture.md`,
  `docs/Internal-Audit-Report.md`, `docs/Audit-Scope.md`). When the repository moves, re-transcribe here and
  nowhere else; `tests/site.spec.js` pins the tag so a silent drift fails the suite.
- `PLACEHOLDER` — illustrative property and grant-programme figures. Replace with audited values before launch.

The site states the protocol's real status throughout: frozen for external audit, internally evidenced, and not
approved for Ethereum mainnet launch. Do not soften that copy without a release that changes it.
