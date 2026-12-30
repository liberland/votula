// Tests of src/chrome.jsx: the menu, the footer and putting a page together.
// Run: npm run test:unit

const { test } = require("node:test");
const assert = require("node:assert/strict");
const { React, loadSite, draw } = require("./load-site");

const h = React.createElement;

test("the menu marks the page the visitor is on, and no other", () => {
  const site = loadSite({ bodyPage: "llm" });

  const current = draw(h(site.Nav)).filter(tag => tag.props["aria-current"]);

  assert.deepEqual(current.map(tag => tag.props.href), ["llm.html"]);
});

test("the menu marks nothing on a page that is not in it", () => {
  // The landing page and the brand page have no link in the menu.
  const site = loadSite({ bodyPage: "home" });

  assert.equal(draw(h(site.Nav)).filter(tag => tag.props["aria-current"]).length, 0);
});

test("footer links to other sites open in a new tab, our own do not", () => {
  const site = loadSite();

  const links = draw(h(site.Footer)).filter(tag => tag.tag === "a");

  for (const { props } of links) {
    const isExternal = props.href.startsWith("https://");
    assert.equal(props.target, isExternal ? "_blank" : undefined, props.href);
  }
});

test("the footer carries the company record and the disclaimer", () => {
  // They have to be on every page, and the footer is what puts them there.
  const site = loadSite();
  const { LEGAL, DISCLAIMER } = site.VT_DATA;

  const { text } = draw(h(site.Footer))[0];

  for (const fact of [LEGAL.legalName, LEGAL.numberLong, LEGAL.officeOneLine, DISCLAIMER]) {
    assert.ok(text.includes(fact), fact);
  }
});

/* ── Mounting ────────────────────────────────────────────── */

// Opens a page at the given #hash and returns the ids it scrolled to.
function openAt(hash, idsOnPage) {
  const scrolledTo = [];
  let shell;
  const site = loadSite({
    fakes: {
      location: { hash },
      scrollY: 0,
      addEventListener() {},
      document: {
        body: { dataset: { page: "home" }, classList: { toggle() {} } },
        querySelectorAll: () => [],
        getElementById: id => (id === "root" || idsOnPage.includes(id)
          ? { scrollIntoView: () => scrolledTo.push(id) }
          : null),
      },
      ReactDOM: { createRoot: () => ({ render: element => { shell = element; } }) },
    },
  });
  site.VT_PAGE = () => h("h1", null, "Content of the page");
  site.VT_mount();
  const tags = draw(shell);
  site.effects.forEach(effect => effect());
  return { scrolledTo, tags };
}

test("the content is mounted between the menu and the footer", () => {
  const { tags } = openAt("", []);

  const frame = tags.filter(tag => ["nav", "main", "footer"].includes(tag.tag));

  assert.deepEqual(frame.map(tag => tag.tag), ["nav", "main", "footer"]);
  assert.equal(frame[1].text, "Content of the page");
});

test("a link to a section scrolls to it after the page is drawn", () => {
  // The browser tries this before React has drawn anything and gives up. The
  // "View offerings" button on every page depends on it.
  assert.deepEqual(openAt("#offerings", ["offerings"]).scrolledTo, ["offerings"]);
});

test("a link to a section with encoded characters works too", () => {
  assert.deepEqual(openAt("#caf%C3%A9", ["café"]).scrolledTo, ["café"]);
});

test("an unknown or missing section leaves the page at the top", () => {
  // Old links from elsewhere must not break the page with an error.
  assert.deepEqual(openAt("#gone", ["offerings"]).scrolledTo, []);
  assert.deepEqual(openAt("", ["offerings"]).scrolledTo, []);
});
