// Tests of src/data.jsx: the facts shown on the site.
// Run: npm run test:unit
//
// The values themselves cannot be tested here, only a person can compare them
// with the certificates and the frozen release. What can be tested is that the
// facts which are written down twice still agree with each other.

const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { ROOT, loadSite } = require("./load-site");

const { CHAIN, COMPANY, LEGAL, NAV_LINKS, DISCLAIMER } = loadSite().window.VT_DATA;

test("the billing block is exactly what a supplier has to paste", () => {
  // Written out by hand. This text ends up in other companies' accounts, so
  // a change to it must be deliberate.
  assert.equal(LEGAL.billingBlock, [
    "Votula Ltd",
    "House of Francis, Room 303",
    "Ile du Port",
    "Mahé",
    "Seychelles",
    "",
    "Company No. 156846 (Seychelles IBC)",
    "Incorporated 14 November 2014",
    "VAT: None — Seychelles IBC",
    "hello@votula.com",
  ].join("\n"));
});

test("the one-line address says the same as the address in lines", () => {
  // Both are typed by hand. The footer shows one, the billing block the other.
  assert.equal(LEGAL.officeLines.join(", "), LEGAL.officeOneLine);
});

test("the disclaimer names the same company record", () => {
  // The disclaimer is one long sentence, so an update of LEGAL is easily
  // forgotten in it.
  const [building, island, mahe] = LEGAL.officeLines;

  assert.ok(DISCLAIMER.includes(`IBC No. ${LEGAL.number}`));
  assert.ok(DISCLAIMER.includes(`${building}, ${island}, ${mahe}`));
});

test("both dates of incorporation are the same day", () => {
  const fromText = new Date(`${LEGAL.incorporated} UTC`).toISOString().slice(0, 10);

  assert.equal(fromText, LEGAL.incorporatedISO);
});

test("the release link leads to the tag that the pages show", () => {
  // Otherwise the site would name one release and link to another.
  assert.ok(CHAIN.release.startsWith(CHAIN.repo));
  assert.ok(CHAIN.release.endsWith(`/${CHAIN.tag}`));
});

test("the room left in the largest contract is counted correctly", () => {
  // The protocol page prints all three numbers in one sentence, so a reader can
  // do the sum too.
  const number = text => Number(text.replace(",", ""));
  const { sizeLimit, largestSize, largestMargin } = CHAIN.evidence;

  assert.equal(number(sizeLimit) - number(largestSize), number(largestMargin));
});

test("every row of a parameter table fills every column", () => {
  // A missing cell would shift the values under the wrong network.
  for (const table of Object.values(CHAIN.params)) {
    for (const row of table.rows) {
      assert.equal(row.length, table.cols.length, `${table.title}: ${row[0]}`);
    }
  }
});

test("rows of a table and modules of a layer do not repeat", () => {
  // React uses these names as keys. With a repeated key it may drop a line.
  const lists = [
    ...Object.values(CHAIN.params).map(table => table.rows.map(row => row[0])),
    ...CHAIN.layers.map(layer => layer.modules),
  ];
  for (const names of lists) {
    assert.equal(new Set(names).size, names.length, names.join(", "));
  }
});

test("every menu link has the id of the page it opens", () => {
  // The menu marks the current page by comparing its id with data-page. If the
  // two differ, the highlight silently disappears.
  for (const { href, id } of NAV_LINKS) {
    const html = fs.readFileSync(path.join(ROOT, href), "utf8");
    assert.ok(html.includes(`<body data-page="${id}">`), href);
  }
});

test("the contact address belongs to the company domain", () => {
  assert.ok(COMPANY.email.endsWith(`@${COMPANY.domain}`));
});
