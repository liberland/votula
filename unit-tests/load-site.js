// Loads the site's own files in Node, without a browser, so that single
// functions can be tested.
//
// How it works: the src files are browser scripts, not modules. Babel (the same
// copy that the pages use) turns them into plain JavaScript, and they run in a
// separate context that looks to them like a browser window. Their top-level
// functions then become properties of that context.
//
// What is faked, and why:
//   - React's hooks. They work only while React is drawing a page. Here
//     useState returns its first value, and useEffect keeps the function in
//     `effects`, so that a test can run it at the moment it chooses.
//   - document, window and the clipboard. Only the few parts the site touches;
//     a test passes in what it needs.
// createElement is the real one, so the tests see what React would see.

const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const ROOT = path.join(__dirname, "..");
const React = require(path.join(ROOT, "vendor/react.production.min.js"));
const Babel = require(path.join(ROOT, "vendor/babel.min.js"));

// The files every page loads, in the order of its <script> tags.
const SHARED_FILES = ["data", "kit", "chrome"];

// Compiling is the slow part, so each file is compiled only once.
const compiled = new Map();
function compile(name) {
  if (!compiled.has(name)) {
    const source = fs.readFileSync(path.join(ROOT, "src", `${name}.jsx`), "utf8");
    // The presets Babel uses by itself for <script type="text/babel">.
    const { code } = Babel.transform(source, { presets: ["react", "env"], sourceType: "script" });
    compiled.set(name, code);
  }
  return compiled.get(name);
}

// Returns a fresh "window" with the shared files and, if given, one page
// ("page-home"). fakes are added to it before anything runs. Every test gets
// its own, so that no test can depend on another.
function loadSite({ page, bodyPage = "home", fakes = {} } = {}) {
  const effects = [];
  let lastId = 0;
  const site = {
    effects,
    React: {
      ...React,
      useState: first => [first, () => {}],
      useEffect: effect => { effects.push(effect); },
      useRef: first => ({ current: first }),
      useId: () => `:r${++lastId}:`, // looks like the real ones
    },
    document: { body: { dataset: { page: bodyPage } } },
    setTimeout,
    clearTimeout,
    ...fakes,
  };
  site.window = site;
  vm.createContext(site);

  for (const name of [...SHARED_FILES, ...(page ? [page] : [])]) {
    vm.runInContext(compile(name), site, { filename: `src/${name}.jsx` });
  }
  return site;
}

// Runs every component inside a React element until only HTML tags are left,
// and returns them as a flat list in page order: [{ tag, props, text }, ...].
// text is all the text inside the tag, as the visitor would read it.
function draw(element) {
  const tags = [];

  function visit(node) {
    if (node === null || node === undefined || typeof node === "boolean") return "";
    if (Array.isArray(node)) return node.map(visit).join("");
    if (typeof node !== "object") return String(node);
    if (typeof node.type === "function") return visit(node.type(node.props));
    if (typeof node.type === "symbol") return visit(node.props.children); // Fragment

    const tag = { tag: node.type, props: node.props, text: "" };
    tags.push(tag);
    tag.text = visit(node.props.children);
    return tag.text;
  }

  visit(element);
  return tags;
}

module.exports = { ROOT, React, loadSite, draw };
