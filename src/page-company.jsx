// Company (company.html) — who Votula is, how it is structured, and how to
// reach it. The company record itself lives in VT_DATA.LEGAL.
//
// All src files share one global scope (no modules, see README), so names here
// must not repeat a name from data.jsx, kit.jsx or chrome.jsx.

const { Mark, WaveRule, PageHero, SectionHead, NoteCard,
  AccentStripe, LayerConnector, BandLabel, EXTERNAL_LINK } = window.VT;
const { COMPANY, LEGAL, DISCLAIMER } = window.VT_DATA;
const { useState, useEffect, useRef } = React;

/* ── Hero ─────────────────────────────────────────────────
   Who the company is, with the registered office beside it.
------------------------------------------------------------ */
function HeroSection() {
  return (
    <PageHero
      eyebrow="Company"
      title="Registered in Seychelles since 2014"
      lede="Votula is Liberland's blockchain and crypto branch — an International Business Company, deliberately boring in structure, at work on the Danube."
      actions={
        <React.Fragment>
          <a href="#billing" className="btn btn--primary">Billing details <span className="arrow">→</span></a>
          <a href="#contact" className="btn btn--ghost">Talk to us</a>
          <a href="#compliance" className="btn btn--quiet">Compliance</a>
        </React.Fragment>
      }
      aside={
        <div className="card card--warm card--pad stack stack--lg">
          <div className="flex" style={{ justifyContent: "space-between" }}>
            <div className="eyebrow eyebrow--mute">Registered office</div>
            <div className="data" style={{ color: "var(--lagoon)" }}>● good standing</div>
          </div>
          <div className="stack stack--sm">
            <div className="h3">{LEGAL.legalName}</div>
            {LEGAL.officeLines.map(l => (
              <div key={l} className="data" style={{ color: "var(--text-2)" }}>{l}</div>
            ))}
          </div>
          <WaveRule height={16} opacity={0.5} />
          <div className="flex" style={{ gap: 8 }}>
            <span className="pill pill--yellow">IBC {LEGAL.number}</span>
            <span className="pill pill--lagoon">Since 2014</span>
          </div>
        </div>
      }
    />
  );
}

/* ── Copy block ──────────────────────────────────────────────
   A block of text somebody needs to paste somewhere else — the
   billing details, mainly. Mono, selectable, and one button away
   from the clipboard.
------------------------------------------------------------- */

// How long the button says "Copied", in milliseconds.
const COPIED_MESSAGE_MS = 2200;

function CopyBlock({ text, tone = "dark" }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef(null);

  // Stop the timer when the block disappears, so that it does not try to
  // change something that is no longer there.
  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
    } catch (e) {
      // No clipboard API, or no permission in this context: fall back to
      // a hidden textarea, which works everywhere that matters.
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", ""); // keeps the phone keyboard closed
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); } catch (_) { /* nothing left to try */ }
      ta.remove();
    }
    // Said even if both ways failed. The text stays selectable by hand.
    setCopied(true);
    // A second click starts the time again instead of ending it early.
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), COPIED_MESSAGE_MS);
  };

  return (
    <div className={`copyblock copyblock--${tone}`}>
      <pre className="copyblock-text">{text}</pre>
      <button type="button" className="copyblock-btn" onClick={copy} aria-live="polite">
        {copied ? "Copied ✓" : "Copy"}
      </button>
    </div>
  );
}

/* ── Record rows ─────────────────────────────────────────────
   A certified fact and its value. Definition list, because that
   is what it is.
------------------------------------------------------------- */
function RecordList({ rows }) {
  return (
    <dl className="record">
      {rows.map(([k, v]) => (
        <div key={k} className="record-row">
          <dt>{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  );
}

/* ── Billing ──────────────────────────────────────────────
   The single most-requested thing on this site: the details a
   counterparty has to put into their accounts system. It gets the
   brand's loudest surface and sits above everything else.
   Bank details are left out on purpose, see the warning in the text.
------------------------------------------------------------ */
const REGISTRATION_RECORD = [
  ["Legal name", LEGAL.legalName],
  ["Registration", `${LEGAL.number} · International Business Company`],
  ["Incorporated", LEGAL.incorporated],
  ["Jurisdiction", LEGAL.jurisdiction],
  ["Governing act", LEGAL.actCurrent],
  ["Registered office", LEGAL.officeOneLine],
  ["Registered agent", LEGAL.registeredAgent],
  ["Authorised capital", LEGAL.authorisedCapital],
  ["VAT", LEGAL.vat],
  ["Good standing", `Certified ${LEGAL.goodStandingDate}`],
  ["Apostille", LEGAL.apostille],
  ["Email", <a href={`mailto:${COMPANY.email}`} style={{ color: "var(--lagoon)" }}>{COMPANY.email}</a>],
];

function BillingSection() {
  return (
    <section
      id="billing"
      style={{ background: "var(--yellow)", color: "var(--black)", position: "relative", overflow: "hidden", padding: "clamp(56px, 7vw, 88px) 0" }}
    >
      <div className="wrap" style={{ position: "relative" }}>
        <div className="flex" style={{ justifyContent: "space-between", alignItems: "baseline", gap: 20 }}>
          <div>
            <BandLabel>Invoicing</BandLabel>
            <h2 className="h2" style={{ fontWeight: 800, marginBottom: 10 }}>Billing details</h2>
          </div>
          <p className="small" style={{ color: "rgba(6,9,14,.72)", maxWidth: "42ch" }}>
            Everything you need to raise an invoice to us or add us to a supplier system. Copy it whole —
            the address is the registered office, not a trading address.
          </p>
        </div>

        <div className="grid grid--split" style={{ paddingTop: 28, alignItems: "start" }}>
          <div className="stack stack--lg">
            <CopyBlock text={LEGAL.billingBlock} tone="onYellow" />

            <p className="small" style={{ color: "rgba(6,9,14,.75)" }}>
              Incorporated under the {LEGAL.actIncorporated} and continued under the {LEGAL.actCurrent}.
              Certified copies of the certificates of incorporation, incumbency and good standing are
              available on request.
            </p>

            <div className="card card--pad stack stack--sm" style={{ background: "var(--black)", borderColor: "rgba(6,9,14,.25)" }}>
              <div className="eyebrow eyebrow--sunset">Before you pay anything</div>
              <p className="small" style={{ color: "var(--text-2)" }}>
                Bank and remittance details are issued with each invoice and are deliberately not published on
                this page. If account details reached you from anywhere other than an invoice bearing this
                registration number, stop and{" "}
                <a href={`mailto:${COMPANY.email}?subject=Verify%20payment%20details`}>check with us</a> first.
              </p>
            </div>

            <div className="flex" style={{ gap: 8 }}>
              <span className="pill" style={{ borderColor: "rgba(6,9,14,.3)", color: "rgba(6,9,14,.75)" }}>Good standing {LEGAL.goodStandingDate}</span>
              <span className="pill" style={{ borderColor: "rgba(6,9,14,.3)", color: "rgba(6,9,14,.75)" }}>Apostilled</span>
            </div>
          </div>

          <div style={{ background: "var(--black)", color: "var(--salt)", borderRadius: "var(--r-md)", padding: "8px 26px" }}>
            <RecordList rows={REGISTRATION_RECORD} />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── 01 · Who ─────────────────────────────────────────────
   What Votula does, and what it must not be mistaken for.
------------------------------------------------------------ */
const WHO_WE_ARE = [
  ["We are", "The operator of the Liberland EVM protocol, and a structuring company for tokenised real assets."],
  ["We are not", "A fund manager, a bank, a broker, or a custodian of your keys."],
  ["We hold", "The deployment keys, the SPV registers, and the obligation to publish what the protocol does not already publish itself."],
  ["You hold", "Your keys, and a recorded interest in a company that owns one specific thing."],
];

function WhoWeAreSection() {
  return (
    <section className="section wrap">
      <SectionHead
        index="01"
        title={{ eyebrow: "Who we are", head: "A compliance binder on a beach" }}
        note="Two things that never share a room. The company exists to make them share one."
      />
      <div className="grid grid--split" style={{ paddingTop: 32 }}>
        <div className="stack stack--lg" data-reveal>
          <p className="body" style={{ fontSize: 17 }}>
            Liberland is a small country with a large diaspora and an unusually literate one. It has land to
            develop, citizens scattered across every timezone, and a merit token most of them already hold.
            What it lacked was a company willing to do the unglamorous middle: run the chain, keep the
            register, form the vehicles, and answer the bank's questions.
          </p>
          <p className="body">
            That is Votula. We are not a fund, not a bank, and not a custodian. We operate Liberland EVM,
            structure the vehicles that hold real assets, and fund the builders who make the whole thing
            usable by somebody other than us.
          </p>
        </div>
        <div className="grid grid--2" style={{ gap: 16 }} data-reveal>
          {WHO_WE_ARE.map(([title, body]) => <NoteCard key={title} title={title} body={body} />)}
        </div>
      </div>
    </section>
  );
}

/* ── 02 · Structure ───────────────────────────────────────
   The three layers, top to bottom, joined by a line. Each can fail
   without the others, and that is why they are separate.
------------------------------------------------------------ */
const LAYERS = [
  {
    label: "Sovereign layer",
    colour: "var(--yellow)",
    name: "Liberland",
    note: "Issues citizenship and e-Residency, and holds every governing power the protocol grants. Not a party to any Votula offering.",
    href: COMPANY.parentUrl,
  },
  {
    label: "Operating layer",
    colour: "var(--lagoon)",
    name: "Votula, Ltd.",
    note: `${LEGAL.numberLong}, registered on Mahé. Operates the protocol, structures the vehicles and runs the builder programme. Holds no client assets and no governing power.`,
  },
  {
    label: "Asset layer",
    colour: "var(--danube-lift)",
    name: "One SPV per asset",
    note: "Each company owns exactly one parcel or unit. The deed sits here. Tokens record an interest in this company and nothing else.",
  },
];

function StructureSection() {
  return (
    <section id="structure" className="section wrap section--flush-t">
      <SectionHead
        index="02"
        title={{ eyebrow: "Structure", head: "Three layers, on purpose" }}
        note="Each layer can fail without taking the others with it. That is the entire reason for the separation."
      />
      <div className="stack stack--lg" style={{ paddingTop: 32 }} data-reveal>
        {LAYERS.map((layer, i) => (
          <React.Fragment key={layer.name}>
            <div className="card card--pad grid grid--split" style={{ position: "relative", overflow: "hidden", gap: 28, alignItems: "center" }}>
              <AccentStripe colour={layer.colour} />
              <div className="stack stack--sm">
                <div className="eyebrow" style={{ color: layer.colour }}>{layer.label}</div>
                <h3 className="h3">
                  {layer.href ? (
                    <a href={layer.href} {...EXTERNAL_LINK} style={{ color: "inherit" }}>{layer.name} ↗</a>
                  ) : layer.name}
                </h3>
              </div>
              <p className="small" style={{ color: "var(--text-2)" }}>{layer.note}</p>
            </div>
            {i < LAYERS.length - 1 && <LayerConnector height={26} opacity={0.5} />}
          </React.Fragment>
        ))}
      </div>
      <p className="small" style={{ marginTop: 24, maxWidth: "72ch" }}>
        Votula never takes title to an asset and never holds a subscriber's keys. If Votula stops operating
        tomorrow, each SPV still owns its asset and each register still exists — slower to transact against,
        but intact.
      </p>
    </section>
  );
}

/* ── 03 · Compliance ──────────────────────────────────────
   The checks a client or a bank will ask about, then the disclaimer.
------------------------------------------------------------ */
const COMPLIANCE_NOTES = [
  ["Identity checks", "Every wallet receiving an issued interest clears identity and sanctions screening first. e-Residency satisfies part of it, not all of it."],
  ["Source of funds", "Proportionate checks on subscriptions, escalating with size. Short paperwork, but there is paperwork."],
  ["Segregation", "Reserve accounts are kept separate from operating accounts, and the split is published rather than asserted."],
  ["Offering documents", "Every issuance has one. It names the asset, the fees, the distribution policy and what happens if a phase does not fill."],
  ["Jurisdiction limits", "Some offerings are unavailable where you live. The check happens before you spend anything, not after."],
  ["Reporting", "Protocol code, parameters and the internal audit report are published in full at a frozen tag, external review pending — not as a summary with a logo on it."],
];

function ComplianceSection() {
  return (
    <section id="compliance" className="section wrap section--flush-t">
      <SectionHead
        index="03"
        title={{ eyebrow: "Compliance", head: "Ask for the file; you get the file" }}
        note="Written for the audience that reads footnotes, which turns out to be most of them."
      />
      <div className="grid grid--auto" style={{ paddingTop: 32 }}>
        {COMPLIANCE_NOTES.map(([title, body]) => <NoteCard key={title} title={title} body={body} reveal />)}
      </div>

      <div className="card card--pad" style={{ marginTop: 20, borderColor: "rgba(255,90,60,.28)", background: "rgba(255,90,60,.05)" }} data-reveal>
        <div className="eyebrow eyebrow--sunset" style={{ marginBottom: 10 }}>Important</div>
        <p className="small" style={{ color: "var(--text-2)", maxWidth: "84ch" }}>{DISCLAIMER}</p>
      </div>
    </section>
  );
}

/* ── 04 · Contact ─────────────────────────────────────────
   Three mailboxes that are really one address: the subject line sorts
   the post.
------------------------------------------------------------ */
// Title, what it is for, and the subject line. The subject goes into a mailto:
// link, so spaces have to be written as %20.
const CONTACT_DESKS = [
  ["Property & offerings", "Offering documents, subscription mechanics, eligibility.", "Offering%20documents"],
  ["Builders & grants", "Grant applications, integration help, contract questions.", "Grant%20application"],
  ["Institutions & press", "Structure, audit scope, protocol parameters, and the file you asked for.", "Institutional%20enquiry"],
];

function ContactSection() {
  return (
    <section id="contact" className="section wrap section--flush-t">
      <SectionHead
        index="04"
        title={{ eyebrow: "Contact", head: "Reach a person" }}
        note="No ticket queue. Say which of the three programmes you mean and you will reach the right desk."
        tone="yellow"
      />
      <div className="grid grid--3" style={{ paddingTop: 32 }}>
        {CONTACT_DESKS.map(([title, body, subject]) => (
          <a key={title} href={`mailto:${COMPANY.email}?subject=${subject}`} className="card card--pad card--hover stack stack--lg" data-reveal style={{ color: "inherit" }}>
            <h3 className="h3">{title}</h3>
            <p className="small">{body}</p>
            <div style={{ fontFamily: "var(--mono)", fontSize: 12, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--lagoon)" }}>
              {COMPANY.email} →
            </div>
          </a>
        ))}
      </div>

      <div className="card card--pad" style={{ marginTop: 20, display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 20 }} data-reveal>
        <div className="flex" style={{ gap: 14 }}>
          <Mark size={44} />
          <div className="stack stack--sm">
            <div className="h4">{COMPANY.name}</div>
            <div className="data">{LEGAL.officeOneLine}</div>
            <div className="data" style={{ color: "var(--text-4)" }}>{LEGAL.numberLong} · incorporated {LEGAL.incorporated}</div>
          </div>
        </div>
        <div className="flex" style={{ gap: 12 }}>
          <a href="#billing" className="btn btn--quiet btn--sm">Billing ↑</a>
          <a href={COMPANY.parentUrl} {...EXTERNAL_LINK} className="btn btn--quiet btn--sm">liberland.org ↗</a>
          <a href={COMPANY.arkUrl} {...EXTERNAL_LINK} className="btn btn--quiet btn--sm">ark.ll.land ↗</a>
          <a href="brand.html" className="btn btn--quiet btn--sm">Brand ↗</a>
        </div>
      </div>
    </section>
  );
}

/* ── The page ─────────────────────────────────────────────
   The sections above in reading order. chrome.jsx mounts whatever
   is stored in window.VT_PAGE between the shared nav and footer.
------------------------------------------------------------ */
function Company() {
  return (
    <React.Fragment>
      <HeroSection />
      <BillingSection />
      <WhoWeAreSection />
      <StructureSection />
      <ComplianceSection />
      <ContactSection />
    </React.Fragment>
  );
}

window.VT_PAGE = Company;
