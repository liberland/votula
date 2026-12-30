// Votula brand kit — everything that more than one page draws.
//
// Contents, in this order:
//   Marks and motifs   Mark, Lockup, WaveRule, ChainStrip, SunsetBackdrop
//   Page parts         PageHero, SectionHead, ActionPanel, BandLabel
//   Cards              AccentCard, NoteCard, MiniStat, ProgressBar, LayerConnector
//   Data               ParamTable
//   Helpers            useReveal, percentOf, EXTERNAL_LINK
//
// The pieces hold no facts: figures and texts come from the page or data.jsx.
// Something used by a single page stays in that page's file: the browser
// compiles this one again on every page, so each piece here slows them all.
// The motifs are explained for designers at brand.html.

const { useId, useEffect } = React;

/* ── Mark A · Sunset V ───────────────────────────────────────
   A setting sun cut by the horizon. The V is the first letter of
   the name and an arrow down into the water.
   Tones:  brand      yellow sun, salt V, lagoon horizon (on black)
           solid      one flat colour (on yellow, or single-colour print)
           light      all salt
------------------------------------------------------------- */
function Mark({ size = 40, tone = "brand", color, title }) {
  // Several marks can be on one page and each needs its own clip id. React's
  // ids contain colons, which would break the url(#...) reference below.
  const clip = useId().replace(/:/g, "");
  const sun = tone === "brand" ? "#FFD200" : color || (tone === "light" ? "#FBF7EC" : "#06090E");
  const vee = tone === "brand" ? "#FBF7EC" : sun;
  const bar = tone === "brand" ? "#12D8B0" : sun;
  return (
    <svg
      viewBox="0 0 120 120"
      width={size}
      height={size}
      role={title ? "img" : "presentation"}
      aria-label={title || undefined}
      aria-hidden={title ? undefined : "true"}
      style={{ flex: "none" }}
    >
      <defs>
        <clipPath id={clip}><rect x="0" y="0" width="120" height="66" /></clipPath>
      </defs>
      <circle cx="60" cy="66" r="34" fill={sun} clipPath={`url(#${clip})`} />
      <path d="M26 66 L60 108 L94 66" fill="none" stroke={vee} strokeWidth="9" strokeLinejoin="miter" />
      <rect x="10" y="62" width="100" height="7" fill={bar} />
    </svg>
  );
}

/* The mark with the name beside it (or below it when stacked). A link home
   unless href is null. Clear space equals the height of the sun disc. */
function Lockup({ markSize = 34, type = 24, tone = "brand", sub, href = "index.html", stacked = false }) {
  const ink = tone === "brand" || tone === "light" ? "var(--salt)" : "var(--black)";
  const Tag = href ? "a" : "div";
  return (
    <Tag
      href={href || undefined}
      style={{
        display: "flex",
        flexDirection: stacked ? "column" : "row",
        alignItems: stacked ? "flex-start" : "center",
        gap: 12,
        color: ink,
      }}
      aria-label="Votula — home"
    >
      <Mark size={markSize} tone={tone} title={href ? "Votula" : ""} />
      <div style={{ lineHeight: 1 }}>
        <div style={{ fontFamily: "var(--display)", fontWeight: 800, fontSize: type, letterSpacing: "-0.03em", color: ink }}>
          VOTULA
        </div>
        {sub && (
          <div style={{ fontFamily: "var(--mono)", fontSize: 9.5, letterSpacing: "0.22em", textTransform: "uppercase", marginTop: 6, color: tone === "solid" ? "rgba(6,9,14,.6)" : "var(--text-4)" }}>
            {sub}
          </div>
        )}
      </div>
    </Tag>
  );
}

/* ── Double wave rule ────────────────────────────────────────
   Replaces the horizontal divider. Lagoon over Danube blue.
------------------------------------------------------------- */

// The outline of one wave as an SVG path. y is the height of the line, width
// how far it must reach, seg the length of one bump (all in SVG units).
//   q  draws the first bump
//   t  repeats it, mirrored each time, which makes the up-and-down of a wave
function wavePath(y, width = 1200, seg = 30) {
  // 0.55 of the length is how high the bump arches. Chosen by eye, it seems:
  // no reason is recorded.
  let d = `M0 ${y} q${seg / 2} -${Math.round(seg * 0.55)} ${seg} 0`;
  for (let x = seg; x < width; x += seg) d += ` t${seg} 0`;
  return d;
}

function WaveRule({ height = 22, opacity = 0.9 }) {
  return (
    <svg className="wave-rule" viewBox="0 0 1200 24" height={height} preserveAspectRatio="none" aria-hidden="true" style={{ opacity }}>
      <path d={wavePath(9)} fill="none" stroke="var(--lagoon)" strokeWidth="3" strokeLinecap="round" />
      <path d={wavePath(18)} fill="none" stroke="rgba(10,107,214,.8)" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

/* ── Chain strip ─────────────────────────────────────────────
   Progress, timelines, steps. The last block stays dashed until
   it is confirmed.

   steps      [{ title, body }, ...]
   confirmed  index of the last finished step, counted from 0. Steps
              after it are dashed. Leave it out to finish them all.
------------------------------------------------------------- */
function ChainStrip({ steps, confirmed = steps.length - 1 }) {
  return (
    <ol
      style={{
        listStyle: "none",
        margin: 0,
        padding: 0,
        display: "grid",
        gridTemplateColumns: `repeat(auto-fit, minmax(190px, 1fr))`,
        gap: 0,
      }}
    >
      {steps.map((s, i) => {
        const isPending = i > confirmed;
        // Every step but the last draws the line that leads to the next one.
        return (
          <li key={s.title} style={{ position: "relative", paddingRight: 18 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
              <span
                style={{
                  width: 34,
                  height: 26,
                  borderRadius: 4,
                  border: `2px solid ${isPending ? "var(--text-4)" : "var(--yellow)"}`,
                  borderStyle: isPending ? "dashed" : "solid",
                  display: "grid",
                  placeItems: "center",
                  fontFamily: "var(--mono)",
                  fontSize: 11,
                  color: isPending ? "var(--text-4)" : "var(--yellow)",
                  flex: "none",
                }}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              {i < steps.length - 1 && <span style={{ flex: 1, height: 2, background: "var(--lagoon)", opacity: isPending ? 0.25 : 1 }} />}
            </div>
            <h3 className="h4" style={{ marginBottom: 6, color: isPending ? "var(--text-3)" : "var(--text)" }}>{s.title}</h3>
            <p className="small" style={{ paddingRight: 12 }}>{s.body}</p>
          </li>
        );
      })}
    </ol>
  );
}

/* ── Sunset hero background ──────────────────────────────────
   Heat at the top, ledger at the bottom. Exactly one sun.
   `full` = the landing hero ramp; otherwise a shorter interior band.
   The sun is placed by its centre, not by its corner.
------------------------------------------------------------- */
function SunsetBackdrop({ full = false, sunTop = "34%", sunLeft = "50%", sunWidth = "min(560px, 70vw)", sunOpacity = 1 }) {
  return (
    <div className="page-hero-bg" aria-hidden="true">
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: full
            ? "var(--ramp-sunset)"
            : "linear-gradient(180deg, #06090E 0%, #0B1A2A 62%, #3A1B3C 88%, #8E2A31 100%)",
        }}
      />
      <div className="sun" style={{ left: sunLeft, top: sunTop, transform: "translate(-50%,-50%)", width: sunWidth, aspectRatio: 1, opacity: sunOpacity }} />
      <div className="grid-horizon" />
      {full && (
        <div
          style={{
            position: "absolute",
            left: 0, right: 0, bottom: 0,
            height: "34%",
            background: "linear-gradient(180deg, rgba(255,210,0,0) 0%, rgba(255,138,43,.25) 100%)",
          }}
        />
      )}
    </div>
  );
}

/* ── Interior page hero ──────────────────────────────────────
   A shorter sunset band. Still exactly one sun, still ledger at
   the bottom — but the heat stops short of yellow so the page
   below it can carry the accent.
------------------------------------------------------------- */
function PageHero({ eyebrow, title, lede, actions, aside }) {
  return (
    <section className="page-hero">
      {/* Sun pushed right and dimmed: the headline and buttons live on the
          left, and nothing should have to read over the disc. */}
      <SunsetBackdrop sunTop="92%" sunLeft="72%" sunWidth="min(620px, 78vw)" sunOpacity={0.72} />
      <div className="wrap" style={{ position: "relative" }}>
        {/* Wide column on the left: the headline needs the room more than the
            aside card does. */}
        <div className="grid grid--wide" style={{ alignItems: "end", gap: 48 }}>
          <div className="stack stack--lg">
            <div className="eyebrow eyebrow--yellow">{eyebrow}</div>
            <h1 className="h1" style={{ fontSize: "clamp(40px, 5.6vw, 76px)" }}>{title}</h1>
            {lede && <p className="lede" style={{ maxWidth: "30ch", color: "var(--text-2)" }}>{lede}</p>}
            {actions && <div className="flex" style={{ gap: 12, marginTop: 4 }}>{actions}</div>}
          </div>
          {aside && <div className="stack">{aside}</div>}
        </div>
      </div>
    </section>
  );
}

/* ── Section header ──────────────────────────────────────────
   Number and title on the left, an optional remark on the right.
   title is { eyebrow, head }: the small label and the headline.
------------------------------------------------------------- */
function SectionHead({ index, title, note, tone = "lagoon" }) {
  // Lagoon is the colour .eyebrow already has, so it needs no extra class.
  const cls = tone === "lagoon" ? "eyebrow" : `eyebrow eyebrow--${tone}`;
  return (
    <div className="sec-head">
      <div>
        <div className={cls}>{index} — {title.eyebrow}</div>
        <h2 className="h2">{title.head}</h2>
      </div>
      {note && <p>{note}</p>}
    </div>
  );
}

/* ── Action panel ────────────────────────────────────────────
   The closing box of a page: a headline and what to do next.
   titleWidth and textWidth (in ch) decide where the lines break.
------------------------------------------------------------- */
function ActionPanel({ label, title, titleWidth, text, textWidth, actions }) {
  // The grid is positioned absolutely, so everything that has to be readable
  // needs position: relative to be drawn on top of it.
  const onTop = { position: "relative" };
  return (
    <div className="card card--pad stack stack--lg" style={{ marginTop: 20, position: "relative", overflow: "hidden", padding: "clamp(28px, 4vw, 44px)" }} data-reveal>
      <div className="grid-horizon grid-horizon--lagoon" style={{ height: "60%", opacity: 0.5 }} />
      <div className="eyebrow" style={onTop}>{label}</div>
      <h2 className="h2" style={{ ...onTop, maxWidth: titleWidth }}>{title}</h2>
      {text && <p className="small" style={{ ...onTop, maxWidth: textWidth, color: "var(--text-2)" }}>{text}</p>}
      <div className="flex" style={{ ...onTop, gap: 12, marginTop: 6 }}>{actions}</div>
    </div>
  );
}

/* The small label above a headline on a yellow band. The usual .eyebrow is
   lagoon, which is hard to read on yellow. */
function BandLabel({ children }) {
  return (
    <div style={{ fontFamily: "var(--mono)", fontSize: 11, letterSpacing: "0.2em", textTransform: "uppercase", opacity: 0.7 }}>
      {children}
    </div>
  );
}

/* ── Cards ───────────────────────────────────────────────────
   AccentCard  a main point, marked with its own colour
   NoteCard    a small supporting point: title and one paragraph
------------------------------------------------------------- */

// The coloured line down the left edge. The card around it must have
// position: relative (to hold it) and overflow: hidden (to round its corners).
function AccentStripe({ colour }) {
  return <span style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 3, background: colour, opacity: 0.85 }} />;
}

function AccentCard({ colour, label, title, body }) {
  return (
    <div className="card card--pad stack stack--lg" data-reveal style={{ position: "relative", overflow: "hidden" }}>
      <AccentStripe colour={colour} />
      <div className="eyebrow" style={{ color: colour }}>{label}</div>
      <h3 className="h3">{title}</h3>
      <p className="small" style={{ color: "var(--text-2)" }}>{body}</p>
    </div>
  );
}

// reveal: the card fades in on its own. Leave it out when the grid around the
// cards has data-reveal already, or they would fade in twice.
function NoteCard({ title, body, reveal = false }) {
  return (
    // undefined, not false: React would write data-reveal="false" into the
    // page, and useReveal looks only for the attribute, not for its value.
    <div className="card card--pad stack stack--sm" data-reveal={reveal || undefined}>
      <h3 className="h4">{title}</h3>
      <p className="small">{body}</p>
    </div>
  );
}

/* A figure with a caption under it, for the card beside a page headline. */
function MiniStat({ size, note, children }) {
  return (
    <div className="stack stack--sm">
      <div className="figure" style={{ fontSize: size }}>{children}</div>
      <div className="data">{note}</div>
    </div>
  );
}

/* A bar filled from the left. percent is a CSS width such as "78.87%". */
function ProgressBar({ percent, height, marginTop }) {
  return (
    <div style={{ height, borderRadius: 999, background: "rgba(251,247,236,.1)", overflow: "hidden", marginTop }}>
      <div style={{ width: percent, height: "100%", background: "var(--ramp-depth)" }} />
    </div>
  );
}

/* The short vertical line between two stacked layers. */
function LayerConnector({ height, opacity }) {
  return (
    <div style={{ display: "grid", placeItems: "center", height }} aria-hidden="true">
      <span style={{ width: 2, height: "100%", background: "var(--lagoon)", opacity }} />
    </div>
  );
}

/* ── Parameter table ─────────────────────────────────────────
   Protocol values are data, so they are set in the mono face and
   right-aligned in every column but the first. Wide tables scroll
   inside their own box rather than pushing the page sideways.
   The first cell of a row is its name and must be unique in the table.
------------------------------------------------------------- */
function ParamTable({ title, cols, rows, note }) {
  return (
    <div className="card card--clip stack" style={{ gap: 0, alignContent: "start" }}>
      <div style={{ padding: "18px 22px", borderBottom: "1px solid var(--line)" }}>
        <h3 className="h4">{title}</h3>
      </div>
      <div className="table-wrap">
        <table className="ptable">
          <thead>
            <tr>{cols.map(c => <th key={c}>{c}</th>)}</tr>
          </thead>
          <tbody>
            {rows.map(r => (
              <tr key={r[0]}>
                {r.map((cell, i) => (
                  <td key={i} className={i === 0 ? "ptable-key" : undefined}>{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {note && (
        <p className="small" style={{ padding: "14px 22px 18px", borderTop: "1px solid var(--line-soft)" }}>{note}</p>
      )}
    </div>
  );
}

/* ── Reveal-on-scroll ────────────────────────────────────────
   Fades in everything marked data-reveal when it scrolls into view.
   Called once per page, from the shell in chrome.jsx.
------------------------------------------------------------- */
function useReveal() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll("[data-reveal]"));
    if (!els.length) return;
    // The class that hides the element is added here and not in the markup, so
    // that nothing stays invisible if this function does not run.
    els.forEach(e => e.classList.add("reveal"));
    const io = new IntersectionObserver(
      entries => entries.forEach(en => {
        // Each element appears once; scrolling back does not hide it again.
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      }),
      // Wait until 6% of the element is at least 40px above the bottom edge.
      // The threshold must stay small: 6% of a very tall block still fits on a
      // phone screen, a large share of it never would.
      { threshold: 0.06, rootMargin: "0px 0px -40px 0px" }
    );
    els.forEach(e => io.observe(e));
    return () => io.disconnect();
  }, []);
}

/* ── Helpers ─────────────────────────────────────────────── */

// For links that leave the site: open a new tab, and give the other site no
// access to ours (noopener) and no information where the visitor came from.
const EXTERNAL_LINK = { target: "_blank", rel: "noopener noreferrer" };

// How much of the total is done, as a CSS width: percentOf("31", "48") gives
// "64.58333333333334%". The figures in data.jsx are text, so they are converted
// first. Anything that is not a number gives "0%", an empty bar.
function percentOf(part, total) {
  return `${(Number(part) / Number(total)) * 100 || 0}%`;
}

/* What the other files may use. They take it from window.VT, see README. */
window.VT = {
  Mark, Lockup, WaveRule, ChainStrip, SunsetBackdrop,
  PageHero, SectionHead, ActionPanel, BandLabel,
  AccentStripe, AccentCard, NoteCard, MiniStat, ProgressBar, LayerConnector, ParamTable,
  useReveal, wavePath, percentOf, EXTERNAL_LINK,
};
