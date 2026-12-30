// Tests of src/kit.jsx: the shared pieces and helpers.
// Run: npm run test:unit
//
// How the pieces look is not tested here. A test repeating the styles would
// only fail whenever somebody improves them.

const { test } = require("node:test");
const assert = require("node:assert/strict");
const { React, loadSite, draw } = require("./load-site");

const site = loadSite();
const { percentOf, wavePath } = site.VT;
const h = React.createElement;

/* ── percentOf ───────────────────────────────────────────── */

test("percentOf turns two figures into a width", () => {
  // The figures in data.jsx are text, not numbers.
  assert.equal(percentOf("12", "48"), "25%");
});

test("percentOf covers an empty and a full bar", () => {
  assert.equal(percentOf("0", "48"), "0%");
  assert.equal(percentOf("48", "48"), "100%");
});

test("percentOf gives an empty bar when there is nothing to count", () => {
  // "—" stands for a number that does not exist yet. "NaN%" is not a valid
  // width, and the browser would then draw the bar full.
  assert.equal(percentOf("—", "—"), "0%");
  assert.equal(percentOf("112", "—"), "0%");
  assert.equal(percentOf("0", "0"), "0%");
});

/* ── wavePath ────────────────────────────────────────────── */

test("wavePath starts at the given height and draws the first bump", () => {
  // 30 long, so it turns at 15, and 0.55 of 30 rounded is 17 high.
  assert.equal(wavePath(9, 30, 30), "M0 9 q15 -17 30 0");
});

test("wavePath repeats the bump until the full width is reached", () => {
  // 100 is not a multiple of 30. The wave must run past the edge rather than
  // stop at 90 and leave a gap.
  assert.equal(wavePath(0, 100, 30), "M0 0 q15 -17 30 0 t30 0 t30 0 t30 0");
});

/* ── ChainStrip ──────────────────────────────────────────── */

const STEPS = [{ title: "One", body: "" }, { title: "Two", body: "" }, { title: "Three", body: "" }];

// The numbered boxes of a strip, as "01 solid" or "01 dashed".
function boxes(props) {
  return draw(h(site.ChainStrip, props))
    .filter(tag => tag.props.style?.borderStyle)
    .map(tag => `${tag.text} ${tag.props.style.borderStyle}`);
}

test("ChainStrip dashes the steps after the confirmed one", () => {
  // Dashed means "not live yet". Showing the secondary venue as finished would
  // be a false statement about an investment.
  assert.deepEqual(boxes({ steps: STEPS, confirmed: 1 }), ["01 solid", "02 solid", "03 dashed"]);
});

test("ChainStrip counts from zero, so 0 confirms the first step only", () => {
  assert.deepEqual(boxes({ steps: STEPS, confirmed: 0 }), ["01 solid", "02 dashed", "03 dashed"]);
});

test("ChainStrip confirms everything when nothing else is said", () => {
  assert.deepEqual(boxes({ steps: STEPS }), ["01 solid", "02 solid", "03 solid"]);
});

/* ── Small pieces with a decision in them ────────────────── */

test("NoteCard fades in on its own only when asked to", () => {
  // useReveal looks for the attribute and ignores its value. With false instead
  // of undefined React writes data-reveal="false", and the card would fade too.
  const card = props => draw(h(site.NoteCard, { title: "T", body: "B", ...props }))[0];

  assert.equal(card({ reveal: true }).props["data-reveal"], true);
  assert.equal(card({}).props["data-reveal"], undefined);
});

test("SectionHead colours its label", () => {
  const label = tone => draw(h(site.SectionHead, { index: "01", title: { eyebrow: "E", head: "H" }, tone }))
    .find(tag => tag.text === "01 — E").props.className;

  assert.equal(label(undefined), "eyebrow"); // lagoon, the usual colour
  assert.equal(label("yellow"), "eyebrow eyebrow--yellow");
  assert.equal(label("sunset"), "eyebrow eyebrow--sunset");
});

test("Lockup is a link home, unless there is nowhere to link", () => {
  // On the brand page it is only a picture of the logo.
  assert.equal(draw(h(site.Lockup, {}))[0].props.href, "index.html");
  assert.equal(draw(h(site.Lockup, { href: null }))[0].tag, "div");
});

test("Mark refers to its clip shape by an id without colons", () => {
  // React's ids look like ":r1:". Inside url(#...) the colons break the
  // reference, and the sun would lose its horizon.
  const tags = draw(h(loadSite().Mark, {}));
  const { id } = tags.find(tag => tag.tag === "clipPath").props;

  assert.equal(id, "r1");
  assert.equal(tags.find(tag => tag.tag === "circle").props.clipPath, "url(#r1)");
});

test("links out of the site do not hand over access to it", () => {
  assert.equal(site.VT.EXTERNAL_LINK.target, "_blank");
  assert.match(site.VT.EXTERNAL_LINK.rel, /noopener/);
});

/* ── useReveal ───────────────────────────────────────────── */

// An element that remembers its classes.
function fakeElement() {
  const classes = [];
  return { classes, classList: { add: name => classes.push(name) } };
}

test("useReveal hides elements first and shows each one once", () => {
  const seen = fakeElement();
  const below = fakeElement();
  const watched = new Set();
  let onScroll;
  const browser = loadSite({
    fakes: {
      document: { body: { dataset: {} }, querySelectorAll: () => [seen, below] },
      IntersectionObserver: class {
        constructor(callback) { onScroll = callback; }
        observe(element) { watched.add(element); }
        unobserve(element) { watched.delete(element); }
        disconnect() {}
      },
    },
  });
  browser.VT.useReveal();
  browser.effects.forEach(effect => effect());
  assert.deepEqual(seen.classes, ["reveal"]);

  onScroll([{ target: seen, isIntersecting: true }, { target: below, isIntersecting: false }]);

  assert.deepEqual(seen.classes, ["reveal", "in"]);
  assert.deepEqual(below.classes, ["reveal"]);
  // Still watching the one that is not on the screen yet, no longer the other.
  assert.deepEqual([...watched], [below]);
});
