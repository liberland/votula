// Tests of the src/page-*.jsx files and the HTML files that load them.
// Run: npm run test:unit
//
// Every page is drawn once in Node. That is enough to check what holds the
// pages together: links, ids, and the few places where a page makes a decision.
// Whether they look right in a real browser is up to tests/site.spec.js.

const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { ROOT, React, loadSite, draw } = require("./load-site");

const h = React.createElement;

// HTML file -> the file in src/ with its content.
const PAGES = {
  "index.html": "page-home",
  "protocol.html": "page-protocol",
  "property.html": "page-property",
  "llm.html": "page-llm",
  "builders.html": "page-builders",
  "company.html": "page-company",
  "docs.html": "page-docs",
  "brand.html": "page-brand",
};

// All tags of each page, menu and footer included.
const drawn = {};
for (const [file, page] of Object.entries(PAGES)) {
  const site = loadSite({ page });
  drawn[file] = [h(site.Nav), h(site.VT_PAGE), h(site.Footer)].flatMap(draw);
}
const idsOf = file => drawn[file].map(tag => tag.props.id).filter(Boolean);

/* ── All pages ───────────────────────────────────────────── */

test("every HTML file on the site is tested here", () => {
  // Reminds whoever adds a page to add it to the list above.
  const files = fs.readdirSync(ROOT).filter(name => name.endsWith(".html"));

  assert.deepEqual(files.sort(), Object.keys(PAGES).sort());
});

for (const [file, page] of Object.entries(PAGES)) {
  test(`${file} loads its scripts in the order they depend on each other`, () => {
    // There are no modules, so a file can use only what was loaded before it.
    const html = fs.readFileSync(path.join(ROOT, file), "utf8");

    const scripts = [...html.matchAll(/<script [^>]*src="([^"]+)"/g)].map(match => match[1]);

    assert.deepEqual(scripts, [
      "vendor/react.production.min.js",
      "vendor/react-dom.production.min.js",
      "vendor/babel.min.js",
      "src/data.jsx",
      "src/kit.jsx",
      "src/chrome.jsx",
      `src/${page}.jsx`,
    ]);
  });

  test(`${file} has one main heading and no repeated id`, () => {
    // With two equal ids, a #link always leads to the first one.
    const ids = idsOf(file);

    assert.equal(drawn[file].filter(tag => tag.tag === "h1").length, 1);
    assert.equal(new Set(ids).size, ids.length, ids.join(", "));
  });

  test(`every #section that ${file} links to exists`, () => {
    // A wrong #section gives no error: the page opens at the top and nobody
    // notices. tests/site.spec.js checks only that the page itself exists.
    for (const { tag, props } of drawn[file]) {
      if (tag !== "a" || !props.href?.includes("#")) continue;
      const [target, id] = props.href.split("#");
      if (/^\w+:/.test(target)) continue; // another site

      assert.ok(idsOf(target || file).includes(id), props.href);
    }
  });

  test(`${file} shows no leftover of a missing value`, () => {
    // What a typo in a name from data.jsx turns into on the page.
    const text = drawn[file].map(tag => tag.text).join(" ");

    assert.doesNotMatch(text, /undefined|NaN|\[object Object\]/);
  });
}

/* ── Property: offerings ─────────────────────────────────── */

const property = loadSite({ page: "page-property" });

// An offering, open and half sold unless the test says otherwise.
function drawOffering(changes) {
  const offering = {
    name: "N", kind: "K", blurb: "B", unit: "units", facts: [],
    status: "open", statusLabel: "Open", placed: "24", total: "48",
    ...changes,
  };
  const tags = draw(h(property.OfferingCard, { offering }));
  return {
    button: tags.find(tag => tag.tag === "a").text,
    figure: tags.find(tag => tag.props.className === "figure").text,
    barWidth: tags.find(tag => tag.props.style?.width)?.props.style.width,
  };
}

test("an open offering shows how much is placed and offers the documents", () => {
  assert.deepEqual(drawOffering({}), {
    button: "Request the documents",
    figure: "24 / 48",
    barWidth: "50%",
  });
});

test("an offering that is not open has only a waitlist", () => {
  // Inviting people to ask for documents that do not exist would look like an
  // offer to sell.
  assert.equal(drawOffering({ status: "pending" }).button, "Join the waitlist");
});

test("an offering without a total shows neither a total nor a bar", () => {
  // The land parcels: 112 are recorded, but nobody knows out of how many.
  const { figure, barWidth } = drawOffering({ placed: "112", total: "—" });

  assert.equal(figure, "112");
  assert.equal(barWidth, undefined);
});

/* ── Protocol: module map ────────────────────────────────── */

test("the module map joins the layers, with no line after the last", () => {
  const site = loadSite({ page: "page-protocol" });

  const lines = draw(h(site.ModuleMapSection)).filter(tag => tag.props.style?.height === 22);

  // Four layers: core, registries, policies, apps.
  assert.equal(lines.length, 3);
});

test('a layer says "module" for one and "modules" otherwise', () => {
  const { moduleCount } = loadSite({ page: "page-protocol" });

  assert.equal(moduleCount(["a"]), "1 module");
  assert.equal(moduleCount(["a", "b", "c"]), "3 modules");
  assert.equal(moduleCount([]), "0 modules");
});

/* ── Company: contact ────────────────────────────────────── */

test("the three contact cards sort the post by its subject", () => {
  // A space in a mailto: link has to be %20, or some mail programs cut the
  // subject after the first word.
  const site = loadSite({ page: "page-company" });

  const links = draw(h(site.ContactSection)).map(tag => tag.props.href).filter(href => href?.startsWith("mailto:"));

  assert.deepEqual(links, [
    "mailto:hello@votula.com?subject=Offering%20documents",
    "mailto:hello@votula.com?subject=Grant%20application",
    "mailto:hello@votula.com?subject=Institutional%20enquiry",
  ]);
});

/* ── Company: the copy button ───────────────────────────── */

// Clicks the copy button in a browser with the given clipboard.
// Returns what the old-fashioned way copied, or null if it was not needed.
async function clickCopy(writeText) {
  let field = null;
  let copiedTheOldWay = null;
  const browser = loadSite({
    page: "page-company",
    fakes: {
      navigator: { clipboard: { writeText } },
      setTimeout: () => 0, // the message would otherwise keep the test waiting
      document: {
        body: { dataset: {}, appendChild: () => {} },
        createElement: () => (field = { style: {}, setAttribute() {}, select() {}, remove() { field = null; } }),
        execCommand: () => { copiedTheOldWay = field.value; },
      },
    },
  });

  await draw(h(browser.CopyBlock, { text: "Votula Ltd" })).find(tag => tag.tag === "button").props.onClick();

  return { copiedTheOldWay, fieldLeftBehind: field !== null };
}

test("CopyBlock uses the clipboard of the browser", async () => {
  const written = [];

  const { copiedTheOldWay } = await clickCopy(async text => { written.push(text); });

  assert.deepEqual(written, ["Votula Ltd"]);
  assert.equal(copiedTheOldWay, null);
});

test("CopyBlock copies the old way when the clipboard is refused", async () => {
  // Browsers refuse the clipboard on pages without https, for example. The
  // helper field must not stay on the page afterwards.
  const result = await clickCopy(async () => { throw new Error("not allowed"); });

  assert.deepEqual(result, { copiedTheOldWay: "Votula Ltd", fieldLeftBehind: false });
});

/* ── Docs: contents ──────────────────────────────────────── */

test("the contents of the docs list every article, in the same order", () => {
  // The menu and the headings are written separately. An article missing from
  // the menu is hard to find.
  const site = loadSite({ page: "page-docs" });
  const tags = draw(h(site.Docs));

  const inMenu = tags.filter(tag => tag.tag === "a" && tag.props.href.startsWith("#") && !tag.props.className);
  const headings = tags.filter(tag => tag.tag === "h2");

  assert.deepEqual(inMenu.map(tag => tag.props.href), headings.map(tag => `#${tag.props.id}`));
  assert.deepEqual(inMenu.map(tag => tag.text), headings.map(tag => tag.text));
});
