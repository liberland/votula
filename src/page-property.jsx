// Property (property.html) — tokenised property, the flagship programme.
//
// The parcel and unit counts are PLACEHOLDER figures from data.jsx: they are
// made up and must be replaced with audited values before launch.
//
// All src files share one global scope (no modules, see README), so names here
// must not repeat a name from data.jsx, kit.jsx or chrome.jsx.

const { WaveRule, ChainStrip, PageHero, SectionHead, NoteCard, MiniStat, ProgressBar,
  EXTERNAL_LINK, percentOf } = window.VT;
const { PLACEHOLDER, COMPANY } = window.VT_DATA;

/* ── Hero ─────────────────────────────────────────────────
   The idea in three sentences, with the current counts.
------------------------------------------------------------ */
function HeroSection() {
  return (
    <PageHero
      eyebrow="Programme 01 · Property"
      title="Deeds, cut into pieces"
      lede="A parcel goes into a company. The company's economic interest becomes a fixed supply of tokens. You buy one of them."
      actions={
        <React.Fragment>
          <a href="#offerings" className="btn btn--primary">Current offerings <span className="arrow">→</span></a>
          <a href="#risk" className="btn btn--ghost">Read the risks</a>
        </React.Fragment>
      }
      aside={
        <div className="card card--warm card--pad stack stack--lg">
          <div className="eyebrow eyebrow--mute">At a glance</div>
          <div className="grid grid--2" style={{ gap: 20 }}>
            <MiniStat size={34} note="parcels recorded">{PLACEHOLDER.parcelsTokenised}</MiniStat>
            <MiniStat size={34} note="Phase I units placed">{PLACEHOLDER.arkPhaseSold}<span style={{ color: "var(--text-4)" }}>/{PLACEHOLDER.arkPhaseUnits}</span></MiniStat>
          </div>
          <WaveRule height={16} opacity={0.5} />
          <p className="small">All figures are illustrative until the first audit is published.</p>
        </div>
      }
    />
  );
}

/* ── 01 · The thesis ──────────────────────────────────────
   Why tokenise at all, and what it does not solve.
------------------------------------------------------------ */
const WHAT_CHANGES = [
  ["What changes", "The register. Ownership of the economic interest moves in seconds instead of months."],
  ["What does not", "The deed, the surveyor, the planning permission, and every obligation that attaches to real property."],
  ["What we hold", "Nothing of yours. The SPV holds the asset; you hold the token; we operate the plumbing."],
  ["What you hold", "A recorded interest in one company that owns one thing, with the terms in the offering document."],
];

function WhySection() {
  return (
    <section className="section wrap">
      <SectionHead
        index="01"
        title={{ eyebrow: "Why", head: "Small country, wrong-shaped capital" }}
        note="Property finance was built for cities with long histories and short distances to a bank. Liberland has neither."
      />
      <div className="grid grid--split" style={{ paddingTop: 32 }}>
        <div className="stack stack--lg" data-reveal>
          <p className="body" style={{ fontSize: 17 }}>
            A conventional property syndicate needs a minimum cheque, a local bank, a notary who has heard of
            your jurisdiction, and eighteen months. Ark Village needs the opposite: many small commitments,
            from people scattered across every timezone, most of whom already keep their savings on a chain.
          </p>
          <p className="body">
            Tokenising the interest solves the shape problem and nothing else. It does not make the building
            cheaper, faster or safer. It makes the ownership divisible, transferable, and legible to anyone who
            can read a block explorer — which turns out to be enough.
          </p>
          <div className="flex" style={{ gap: 8 }}>
            <span className="pill pill--yellow">Divisible</span>
            <span className="pill pill--lagoon">Transferable</span>
            <span className="pill">Legible</span>
          </div>
        </div>
        <div className="grid grid--2" style={{ gap: 16 }} data-reveal>
          {WHAT_CHANGES.map(([title, body]) => <NoteCard key={title} title={title} body={body} />)}
        </div>
      </div>
    </section>
  );
}

/* ── 02 · Mechanism ───────────────────────────────────────
   The same five steps as on the landing page, in more detail.
   confirmed={3} leaves the secondary venue dashed: it is not live.
------------------------------------------------------------ */
const TOKENISATION_STEPS = [
  { title: "Title in", body: "The parcel is recorded in the on-chain cadastre and conveyed to a Seychelles SPV formed for that asset alone. One SPV, one thing." },
  { title: "Structure", body: "The SPV's economic interest is divided into a fixed supply. Terms, fees and distribution policy are set in the offering document before issuance." },
  { title: "Issue", body: "Interests are issued to wallets that have cleared identity checks, against the linked identity rather than a bare address." },
  { title: "Distribute", body: "Net income and disposal proceeds flow back pro rata, on the published schedule." },
  { title: "Secondary venue", body: "A regulated venue for resale. Under discussion, not operating. Assume you cannot sell on demand." },
];

function MechanismSection() {
  return (
    <section className="section wrap section--flush-t">
      <SectionHead
        index="02"
        title={{ eyebrow: "Mechanism", head: "Title in, tokens out" }}
        note="The last block stays dashed until it is confirmed. A secondary venue is not live."
      />
      <div style={{ paddingTop: 40 }} data-reveal>
        <ChainStrip confirmed={3} steps={TOKENISATION_STEPS} />
      </div>
    </section>
  );
}

/* ── 03 · The cadastre ────────────────────────────────────
   The land register underneath: what it proves and what it refuses.
------------------------------------------------------------ */
const CADASTRE_NOTES = [
  ["What it stores", "Parcels, titles, parties, encumbrances, disputes and version lineage — the facts a register has to be able to prove."],
  ["What it refuses", "No geometry engine, no fee custody, no insurance fund, no court-order override. Those need law before they need code."],
  ["Who can write", "Clerks may draft. Every live record change is the registrar or the office admin, and the app enforces it rather than the UI."],
  ["What blocks a deal", "Accepted disputes and active encumbrances stop transfers and structural operations. A merely filed dispute does not."],
];

function CadastreSection() {
  return (
    <section id="cadastre" className="section wrap section--flush-t">
      <SectionHead
        index="03"
        title={{ eyebrow: "The register", head: "A cadastre, not a spreadsheet" }}
        note="The land layer is part of the protocol Votula operates, and it is deliberately narrower than a land registry needs to be."
        tone="yellow"
      />
      <div className="grid grid--split" style={{ paddingTop: 32 }}>
        <div className="stack stack--lg" data-reveal>
          <p className="body" style={{ fontSize: 17 }}>
            A title is held by a namespaced party — a person, a company or an office — not by a wallet. That one
            decision is what lets a key rotate, a director change or an administrator leave without the title
            moving anywhere. The current signer is resolved by policy at the moment of signing.
          </p>
          <p className="body">
            Transfers are a registrar-submitted dual-consent flow: both sides sign an EIP-712 authorisation
            against a pinned title version, and the registrar finalises before the deadline. Parcel and title
            versions chain their content and source-document hashes, so the lineage of a record is checkable
            rather than asserted.
          </p>
          <div className="flex" style={{ gap: 8 }}>
            <span className="pill pill--yellow">Versioned records</span>
            <span className="pill pill--lagoon">Dual-consent transfer</span>
            <span className="pill">Atomic subdivision</span>
          </div>
          <a href="protocol.html#modules" className="btn btn--ghost btn--sm" style={{ width: "fit-content" }}>
            See the module map <span className="arrow">→</span>
          </a>
        </div>
        <div className="grid grid--2" style={{ gap: 16 }} data-reveal>
          {CADASTRE_NOTES.map(([title, body]) => <NoteCard key={title} title={title} body={body} />)}
        </div>
      </div>
    </section>
  );
}

/* ── 04 · Offerings ───────────────────────────────────────
   What can be bought now. The nav button on every page leads here
   (property.html#offerings), so the id must stay.
------------------------------------------------------------ */

// Shown in place of a number that does not exist yet.
const NOT_SET = "—";

const OFFERINGS = [
  {
    id: "ark-1",
    name: "Ark Village · Phase I",
    kind: "Residential units",
    status: "open",
    statusLabel: "Open",
    blurb: "The first riverside cluster. Units are contributed to a single SPV and split into a fixed supply of interests.",
    placed: PLACEHOLDER.arkPhaseSold,
    total: PLACEHOLDER.arkPhaseUnits,
    unit: "units placed",
    facts: [["Vehicle", "Seychelles SPV"], ["Settles in", "Stablecoin"], ["Distribution", "Quarterly, pro rata"]],
  },
  {
    id: "ark-2",
    name: "Ark Village · Phase II",
    kind: "Mixed use",
    status: "pending",
    statusLabel: "Structuring",
    blurb: "Workshops, a dock and the commercial frontage. Documents are being drafted; nothing is being sold yet.",
    placed: NOT_SET,
    total: NOT_SET,
    unit: "not yet issued",
    facts: [["Vehicle", "In formation"], ["Settles in", "Stablecoin"], ["Distribution", "To be set"]],
  },
  {
    id: "liberland-land",
    name: "Liberland land parcels",
    kind: "Undeveloped land",
    status: "pending",
    statusLabel: "Register first",
    blurb: "Parcels across the territory. These follow the register, not the other way round — we issue nothing until the title is clean.",
    placed: PLACEHOLDER.parcelsTokenised,
    total: NOT_SET,
    unit: "parcels recorded",
    facts: [["Vehicle", "Per-parcel SPV"], ["Settles in", "Stablecoin"], ["Distribution", "On disposal"]],
  },
];

// One offering. Its three sections: what it is, how much of it is placed, and
// the terms. The button changes with the status: documents exist only for an
// open offering, for the others there is just a waitlist.
function OfferingCard({ offering }) {
  const isOpen = offering.status === "open";
  // Without a fixed total there is nothing to compare with, so neither
  // "/ total" nor the progress bar is shown.
  const isIssued = offering.total !== NOT_SET;

  return (
    <div className="card card--clip stack" style={{ gap: 0 }} data-reveal>
      <div style={{ padding: "22px 24px 18px", borderBottom: "1px solid var(--line)" }}>
        <div className="flex" style={{ justifyContent: "space-between", marginBottom: 12 }}>
          <span className="eyebrow eyebrow--mute">{offering.kind}</span>
          <span className={`status status--${isOpen ? "settled" : "pending"}`}>{offering.statusLabel}</span>
        </div>
        <h3 className="h3">{offering.name}</h3>
        <p className="small" style={{ marginTop: 10 }}>{offering.blurb}</p>
      </div>

      <div style={{ padding: "20px 24px" }} className="stack stack--sm">
        <div className="figure" style={{ fontSize: 30 }}>
          {offering.placed}
          {isIssued && <span style={{ color: "var(--text-4)" }}> / {offering.total}</span>}
        </div>
        <div className="data">{offering.unit}</div>
        {isIssued && (
          <ProgressBar percent={percentOf(offering.placed, offering.total)} height={8} marginTop={6} />
        )}
      </div>

      <div className="ledger" style={{ borderTop: "1px solid var(--line)" }}>
        {offering.facts.map(([name, value]) => (
          <div key={name} className="ledger-row" style={{ gridTemplateColumns: "1fr auto", padding: "12px 24px" }}>
            <span style={{ color: "var(--text-4)", letterSpacing: "0.1em", textTransform: "uppercase", fontSize: 10.5 }}>{name}</span>
            <span style={{ color: "var(--text-2)" }}>{value}</span>
          </div>
        ))}
      </div>

      <div style={{ padding: "18px 24px 24px" }}>
        <a href="company.html#contact" className={`btn btn--sm ${isOpen ? "btn--primary" : "btn--quiet"}`}>
          {isOpen ? "Request the documents" : "Join the waitlist"}
        </a>
      </div>
    </div>
  );
}

function OfferingsSection() {
  return (
    <section id="offerings" className="section wrap section--flush-t">
      <SectionHead
        index="04"
        title={{ eyebrow: "Offerings", head: "What is open right now" }}
        note="Phases open and close. Nothing here is an offer to sell; eligibility depends on where you live."
        tone="yellow"
      />
      <div className="grid grid--3" style={{ paddingTop: 32 }}>
        {OFFERINGS.map(offering => <OfferingCard key={offering.id} offering={offering} />)}
      </div>
    </section>
  );
}

/* ── 05 · Risk ────────────────────────────────────────────
   What can go wrong. Kept on the same page as the offerings on purpose;
   do not move it elsewhere.
------------------------------------------------------------ */
const RISKS = [
  ["Total loss", "Early-stage property in a jurisdiction whose recognition is contested. The asset can fail and the interest can go to zero."],
  ["Illiquidity", "There is no secondary venue. Assume you hold until the SPV disposes of the asset, which may be years or never."],
  ["Legal recognition", "Liberland's territorial status is disputed by neighbouring states. That dispute is a live risk to any title held there."],
  ["Execution", "Construction overruns, permitting, weather on a river. Ordinary property risk, undiminished by the ledger."],
  ["Key loss", "Self-custody means self-custody. Lose the key and the recovery path runs through the SPV's registrar, slowly."],
  ["Regulatory change", "Rules covering tokenised assets are moving in every jurisdiction we touch, usually without warning."],
];

function RiskSection() {
  return (
    <section id="risk" className="section wrap section--flush-t">
      <SectionHead
        index="05"
        title={{ eyebrow: "Risk", head: "What can go wrong" }}
        note="On the same page as the returns, because regulators and degens read the same page."
        tone="sunset"
      />
      <div className="grid grid--auto" style={{ paddingTop: 32 }}>
        {RISKS.map(([title, body]) => (
          <div key={title} className="card card--pad stack stack--sm" style={{ borderColor: "rgba(255,90,60,.28)", background: "rgba(255,90,60,.05)" }} data-reveal>
            <h3 className="h4" style={{ color: "var(--sunset-soft)" }}>{title}</h3>
            <p className="small" style={{ color: "var(--text-2)" }}>{body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ── CTA ──────────────────────────────────────────────────
   Where to ask for the documents.
------------------------------------------------------------ */
function NextStepSection() {
  return (
    <section className="section wrap section--flush-t">
      <div className="card card--pad stack stack--lg" style={{ position: "relative", overflow: "hidden", padding: "clamp(32px, 5vw, 52px)" }} data-reveal>
        <div className="grid-horizon" style={{ height: "55%", opacity: 0.6 }} />
        <div className="eyebrow" style={{ position: "relative" }}>Next step</div>
        <h2 className="h2" style={{ position: "relative", maxWidth: "20ch" }}>Ask for the offering document</h2>
        <p className="small" style={{ position: "relative", maxWidth: "56ch", color: "var(--text-2)" }}>
          It is short, it names every fee, and it tells you what happens if the phase does not fill.
          Identity checks take about a day. Yes, there is paperwork. It is short.
        </p>
        <div className="flex" style={{ position: "relative", gap: 12, marginTop: 6 }}>
          <a href="company.html#contact" className="btn btn--primary">Request documents <span className="arrow">→</span></a>
          <a href={COMPANY.arkUrl} {...EXTERNAL_LINK} className="btn btn--ghost">See Ark Village ↗</a>
        </div>
      </div>
    </section>
  );
}

/* ── The page ─────────────────────────────────────────────
   The sections above in reading order. chrome.jsx mounts whatever
   is stored in window.VT_PAGE between the shared nav and footer.
------------------------------------------------------------ */
function Property() {
  return (
    <React.Fragment>
      <HeroSection />
      <WhySection />
      <MechanismSection />
      <CadastreSection />
      <OfferingsSection />
      <RiskSection />
      <NextStepSection />
    </React.Fragment>
  );
}

window.VT_PAGE = Property;
