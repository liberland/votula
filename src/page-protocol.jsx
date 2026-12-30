// Protocol (protocol.html) — Liberland EVM, the thing Votula actually operates.
//
// Every figure on this page comes from the frozen release named in
// VT_DATA.CHAIN. If the repository moves, edit data.jsx, not this file.
//
// All src files share one global scope (no modules, see README), so names here
// must not repeat a name from data.jsx, kit.jsx or chrome.jsx.

const { PageHero, SectionHead, ParamTable, LayerConnector, WaveRule, ChainStrip,
  AccentCard, NoteCard, MiniStat, ActionPanel, EXTERNAL_LINK } = window.VT;
const { CHAIN, COMPANY } = window.VT_DATA;
const { evidence } = CHAIN;

/* ── Hero ─────────────────────────────────────────────────
   What the protocol is, with the release card beside it so that the
   frozen status is visible before anything else is claimed.
------------------------------------------------------------ */
function HeroSection() {
  return (
    <PageHero
      eyebrow="Programme 01 · Protocol"
      title="A constitution you can compile"
      lede="Votula operates Liberland EVM: bounded governance contracts where the rule is the code, and the code is public."
      actions={
        <React.Fragment>
          <a href={CHAIN.release} {...EXTERNAL_LINK} className="btn btn--primary">
            The frozen release <span className="arrow">↗</span>
          </a>
          <a href="docs.html" className="btn btn--ghost">Integrate it</a>
          <a href="#audit" className="btn btn--quiet">Audit status</a>
        </React.Fragment>
      }
      aside={
        <div className="card card--warm card--pad stack stack--lg">
          <div className="flex" style={{ justifyContent: "space-between" }}>
            <div className="eyebrow eyebrow--mute">Release</div>
            <div className="data" style={{ color: "var(--yellow)" }}>◼ frozen</div>
          </div>
          <div className="stack stack--sm">
            <div className="data" style={{ fontSize: 15, color: "var(--text)" }}>{CHAIN.tag}</div>
            <div className="data">{CHAIN.frozen} · pending external audit</div>
          </div>
          <WaveRule height={16} opacity={0.5} />
          <div className="grid grid--2" style={{ gap: 16 }}>
            <MiniStat size={30} note="tests passing">{evidence.testsPassed}</MiniStat>
            <MiniStat size={30} note="stateful invariants">{evidence.invariants}</MiniStat>
          </div>
          <p className="small">
            Solidity {CHAIN.build.solidity} · EVM {CHAIN.build.evm} · optimizer {CHAIN.build.optimizer}.
          </p>
        </div>
      }
    />
  );
}

/* ── 01 · Not a DAO ───────────────────────────────────────
   The idea behind the design, next to the list of things the contracts
   refuse to do.
------------------------------------------------------------ */
function WhatItIsSection() {
  return (
    <section className="section wrap">
      <SectionHead
        index="01"
        title={{ eyebrow: "What it is", head: "It is not a generic DAO" }}
        note="A DAO is a treasury with a vote attached. This is a state: branches, terms, thresholds, and a timelock that does not care who you are."
      />
      <div className="grid grid--split" style={{ paddingTop: 32 }}>
        <div className="stack stack--lg" data-reveal>
          <p className="body" style={{ fontSize: 17 }}>
            Liberland EVM is a modular, constitution-aligned governance protocol in Solidity. Registries hold the
            facts. Policies decide the rules over those facts. Apps run bounded workflows. A non-repointable router
            and timelock sit underneath all three and are the only execution trust root.
          </p>
          <p className="body">
            The design constraint that shaped everything else: no contract in the system may hold a power that the
            constitution does not grant it. That rules out the shortcuts most governance codebases take — the
            emergency multisig, the arbitrary-call executor, the upgrade key held by whoever deployed it.
          </p>
          <p className="body">
            What is left is slower and considerably harder to write. It is also the only version where reading the
            code tells you who can actually do what.
          </p>
          <div className="flex" style={{ gap: 8 }}>
            <span className="pill pill--yellow">Bounded action types</span>
            <span className="pill pill--lagoon">Pinned targets</span>
            <span className="pill">Person-bound authority</span>
          </div>
        </div>

        <div className="card card--pad stack stack--lg" data-reveal>
          <div className="eyebrow eyebrow--sunset">Deliberate constraints</div>
          <div className="stack stack--sm">
            {CHAIN.constraints.map(constraint => (
              <div key={constraint} className="flex" style={{ gap: 10, alignItems: "flex-start", flexWrap: "nowrap" }}>
                <span aria-hidden="true" style={{ color: "var(--sunset-soft)", fontFamily: "var(--mono)", fontSize: 13, lineHeight: "1.55", flex: "none" }}>—</span>
                <span className="small" style={{ color: "var(--text-2)" }}>{constraint}</span>
              </div>
            ))}
          </div>
          <p className="small" style={{ color: "var(--text-4)" }}>
            Each of these is a thing the code refuses to do, verified in the test suite rather than promised in a
            blog post.
          </p>
        </div>
      </div>
    </section>
  );
}

/* ── Module chips ────────────────────────────────────────────
   One kernel layer: its name, what it is for, and the contracts
   that live in it. Contract names are data, so: mono.
------------------------------------------------------------- */
function LayerCard({ name, note, modules, colour, badge }) {
  return (
    <div className="card card--pad stack stack--lg" style={{ position: "relative", overflow: "hidden" }}>
      <AccentStripe colour={colour} />
      <div className="flex" style={{ justifyContent: "space-between", alignItems: "baseline" }}>
        <div className="stack stack--sm">
          <div className="eyebrow" style={{ color: colour }}>{name}</div>
          <p className="small" style={{ color: "var(--text-2)" }}>{note}</p>
        </div>
        {badge && <span className="data" style={{ color: "var(--text-4)", whiteSpace: "nowrap" }}>{badge}</span>}
      </div>
      <div className="flex" style={{ gap: 8 }}>
        {modules.map(m => <span key={m} className="chip">{m}</span>)}
      </div>
    </div>
  );
}

// "1 module", "3 modules"
function moduleCount(modules) {
  return `${modules.length} ${modules.length === 1 ? "module" : "modules"}`;
}

/* ── 02 · Module map ──────────────────────────────────────
   The four layers from data.jsx, drawn as a stack: a short line joins
   each layer to the one below it, so there is none after the last.
------------------------------------------------------------ */
const REPLACEMENT_RULES = [
  ["Core", "Router and timelock. Never repointable, by construction."],
  ["State, Policy, Authority", "Replaceable only through the constitutional double threshold, and only with a separately reviewed migration."],
  ["Application", "Bounded workflow pointers with no routing or review power. Ordinary module threshold."],
];

function ModuleMapSection() {
  return (
    <section id="modules" className="section wrap section--flush-t">
      <SectionHead
        index="02"
        title={{ eyebrow: "Module map", head: "Four layers, one kernel" }}
        note="Every module has a class, and its class decides how hard it is to replace. Core cannot be replaced at all."
        tone="yellow"
      />
      <div className="stack stack--lg" style={{ paddingTop: 32 }} data-reveal>
        {CHAIN.layers.map((layer, i) => (
          <React.Fragment key={layer.id}>
            <LayerCard
              name={layer.name}
              note={layer.note}
              modules={layer.modules}
              colour={layer.colour}
              badge={moduleCount(layer.modules)}
            />
            {i < CHAIN.layers.length - 1 && <LayerConnector height={22} opacity={0.45} />}
          </React.Fragment>
        ))}
      </div>

      <div className="grid grid--3" style={{ marginTop: 24 }}>
        {REPLACEMENT_RULES.map(([title, body]) => <NoteCard key={title} title={title} body={body} reveal />)}
      </div>
    </section>
  );
}

/* ── 03 · Systems ─────────────────────────────────────────
   What the protocol covers, one card per system.
------------------------------------------------------------ */
const SYSTEMS = [
  {
    colour: "var(--yellow)",
    label: "Identity",
    title: "One person, one active wallet",
    body: "Citizenship, e-Residency, delayed wallet migration and self-renunciation. Political authority follows the person, not the address, so a migrated key keeps its seat and its candidacy.",
  },
  {
    colour: "var(--lagoon)",
    label: "Stake",
    title: "Custody with an arithmetic floor",
    body: "LLMStakingVault is the sole custody boundary for redeemable political stake. Total active stake can never exceed the vault's LLM balance — that is an invariant, not a policy.",
  },
  {
    colour: "var(--danube-lift)",
    label: "Referenda",
    title: "Stake-weighted, with a double threshold",
    body: "Ordinary votes are stake-proportional. Constitutional changes need half the electorate by headcount and 65% of weighted turnout. Both are snapshotted when the referendum is created.",
  },
  {
    colour: "var(--yellow)",
    label: "Elections",
    title: "Congress on a cadence that cannot drift",
    body: "Weighted, cycle-scoped ballots and deterministic recurring windows anchored to 17:00 UTC. Late finalization advances to the next boundary rather than to the hour someone happened to send the transaction.",
  },
  {
    colour: "var(--sunset-soft)",
    label: "Senate",
    title: "Negative powers only",
    body: "Cancellation, veto, sub-legal repeal and documented disbursement suspension. The current Senate app exposes no positive execution function at all.",
  },
  {
    colour: "var(--lagoon)",
    label: "Treasury",
    title: "Budgets are laws",
    body: "Assets leave only through an allowlisted ERC-20 path against an exact active budget commitment. There is no mint function anywhere in treasury custody.",
  },
  {
    colour: "var(--yellow)",
    label: "Land cadastre",
    title: "Titles held by parties, not addresses",
    body: "Versioned parcels and titles with chained content hashes, dual-consent EIP-712 transfers, and atomic subdivision, merge and boundary adjustment.",
  },
  {
    colour: "var(--danube-lift)",
    label: "Companies",
    title: "A registry with real filings",
    body: "Official directors, share classes, share ledgers and filings — and no child state at all while a company is pending, so a rejected application cannot inherit hidden approval.",
  },
  {
    colour: "var(--sunset-soft)",
    label: "Lending",
    title: "Stake-backed USDC, conservatively",
    body: "30% maximum LTV against staked LLM at a fixed launch price, one global RAY-scaled borrow index, and liens that raise the retained-stake floor rather than bypassing it.",
  },
];

function SystemsSection() {
  return (
    <section className="section wrap section--flush-t">
      <SectionHead
        index="03"
        title={{ eyebrow: "Systems", head: "What the chain actually does" }}
        note="Nine systems, all implemented and all in the audit scope. None of them are a roadmap item."
      />
      <div className="grid grid--auto" style={{ paddingTop: 32 }}>
        {SYSTEMS.map(card => <AccentCard key={card.label} {...card} />)}
      </div>
    </section>
  );
}

/* ── 04 · How a change lands ──────────────────────────────
   The path of a rule change. confirmed={3} leaves the last step dashed,
   because execution waits for somebody to send the transaction.
------------------------------------------------------------ */
const RULE_CHANGE_STEPS = [
  { title: "Propose", body: "A citizen or Congress creates a referendum against an exact target address. A citizen proposal posts a 6,000 LLM bond." },
  { title: "Vote", body: "Stake-weighted, minimum seven days, against an electorate snapshotted at the last completed block when the referendum was created." },
  { title: "Queue", body: "Adoption delay, then a bounded typed action in the timelock with a pinned target, an earliest execution time and an expiry." },
  { title: "Object", body: "The Senate may cancel, and citizens may public-veto. Both are negative powers with published, hashed reasons." },
  { title: "Execute", body: "Anyone may execute once it is executable. The EVM cannot wake itself at a timestamp, so this step waits for a human with gas." },
];

function RuleChangeSection() {
  return (
    <section className="section wrap section--flush-t">
      <SectionHead
        index="04"
        title={{ eyebrow: "Mechanism", head: "How a rule change reaches the chain" }}
        note="Five steps, each of which can stop the change. The last one stays dashed because nothing executes on time by itself."
      />
      <div style={{ paddingTop: 40 }} data-reveal>
        <ChainStrip confirmed={3} steps={RULE_CHANGE_STEPS} />
      </div>
    </section>
  );
}

/* ── 05 · Parameters ──────────────────────────────────────
   The parameter tables from data.jsx. The left and right column
   are filled by hand, so a new table has to be added to one of them.
------------------------------------------------------------ */
function ParametersSection() {
  return (
    <section id="parameters" className="section wrap section--flush-t">
      <SectionHead
        index="05"
        title={{ eyebrow: "Parameters", head: "The whole manifest, in public" }}
        note="Transcribed from docs/Protocol-Parameters.md at the frozen tag. The Solidity manifests remain authoritative."
        tone="yellow"
      />
      <div className="grid grid--2" style={{ paddingTop: 32 }}>
        <div className="stack stack--lg" data-reveal>
          <ParamTable {...CHAIN.params.network} note="Both networks anchor election ends to 17:00 UTC — 18:00 in fixed CET, deliberately not daylight-saving CEST." />
          <ParamTable {...CHAIN.params.thresholds} />
          <ParamTable {...CHAIN.params.timelocks} />
        </div>
        <div className="stack stack--lg" data-reveal>
          <ParamTable {...CHAIN.params.llm} note="LLM is not minted by the Treasury. Contribution rewards spend a reserve that already exists in the vault." />
          <ParamTable {...CHAIN.params.senate} />
          <ParamTable {...CHAIN.params.lending} note="The fixed oracle is a launch decision, not a market feed. Until it is repriced, a falling external LLM price does not move on-chain health factors." />
        </div>
      </div>
    </section>
  );
}

/* ── 06 · Audit status ────────────────────────────────────
   Where the code really stands. The wording is a promise to the reader:
   it may not claim more than the frozen release does, and
   tests/site.spec.js fails if the verdict disappears.
------------------------------------------------------------ */
const AUDIT_STATS = [
  { label: "Tests", value: evidence.testsPassed, note: `${evidence.testsFailed} failing` },
  { label: "Statement coverage", value: evidence.coverageStatements, note: `lines ${evidence.coverageLines}` },
  { label: "Branch coverage", value: evidence.coverageBranches, note: `functions ${evidence.coverageFunctions}` },
  { label: "Slither results", value: evidence.slitherReviewed, note: `of ${evidence.slitherRaw} raw, triaged` },
];

function AuditSection() {
  return (
    <section id="audit" className="section wrap section--flush-t">
      <SectionHead
        index="06"
        title={{ eyebrow: "Audit", head: "Where the code honestly stands" }}
        note="Frozen, evidenced, and not yet independently reviewed. Saying so is cheaper than being caught not saying so."
        tone="sunset"
      />

      <div className="grid grid--4" style={{ paddingTop: 32 }} data-reveal>
        {AUDIT_STATS.map(stat => (
          <div key={stat.label} className="card card--pad stack stack--sm">
            <div className="eyebrow eyebrow--mute">{stat.label}</div>
            <div className="figure" style={{ fontSize: 34 }}>{stat.value}</div>
            <div className="data">{stat.note}</div>
          </div>
        ))}
      </div>

      <div className="grid grid--split" style={{ marginTop: 20 }}>
        <div className="card card--pad stack stack--lg" style={{ borderColor: "rgba(255,90,60,.3)", background: "rgba(255,90,60,.05)" }} data-reveal>
          <div className="eyebrow eyebrow--sunset">What this is not</div>
          <p className="small" style={{ color: "var(--text-2)" }}>
            The report at the frozen tag is internal engineering evidence. It is not an independent audit, not a
            lending-economic certification, and not mainnet approval. Its own verdict says so in as many words:
          </p>
          <p className="body" style={{ fontSize: 15, color: "var(--text)", borderLeft: "2px solid var(--sunset)", paddingLeft: 14 }}>
            “{evidence.verdict}”
          </p>
          <p className="small">
            An external auditor is expected to rerun every command against the exact commit rather than to trust
            that table. The scope they are being handed is published alongside it.
          </p>
        </div>

        <div className="stack stack--lg" data-reveal>
          <div className="card card--pad stack stack--sm">
            <div className="eyebrow eyebrow--mute">Invariants</div>
            <p className="small" style={{ color: "var(--text-2)" }}>
              {evidence.invariants} stateful invariant suites, {evidence.invariantRuns}, zero handler reverts. These are the
              properties that must hold no matter what order anyone calls things in — stake never exceeding vault
              custody, debt never surviving repayment, seats never exceeding capacity.
            </p>
          </div>
          <div className="card card--pad stack stack--sm">
            <div className="eyebrow eyebrow--mute">Runtime size</div>
            <p className="small" style={{ color: "var(--text-2)" }}>
              The EIP-170 limit is {evidence.sizeLimit} bytes. {evidence.largestContract} compiles to {evidence.largestSize}, leaving{" "}
              {evidence.largestMargin} bytes of headroom — room for roughly one more good idea, and a standing reason to
              decompose it before the next one.
            </p>
          </div>
          <div className="flex" style={{ gap: 12 }}>
            <a href={CHAIN.release} {...EXTERNAL_LINK} className="btn btn--ghost btn--sm">
              Read the release ↗
            </a>
            <a href={CHAIN.repo} {...EXTERNAL_LINK} className="btn btn--quiet btn--sm">
              Repository ↗
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── 07 · Who holds what ──────────────────────────────────
   Who has which power: Liberland, Votula and the user.
------------------------------------------------------------ */
const ROLES = [
  {
    colour: "var(--yellow)",
    label: "Liberland",
    title: "Holds the authority",
    body: "Citizens, Congress, Senate and the President hold every power the protocol grants. Votula holds none of them and cannot vote your stake.",
  },
  {
    colour: "var(--lagoon)",
    label: "Votula",
    title: "Holds the pager",
    body: "Deployment, parameter manifests, the audit handoff, the frontends, and the operational work of keeping a public chain answerable to people who did not write it.",
  },
  {
    colour: "var(--danube-lift)",
    label: "You",
    title: "Hold the keys",
    body: "Self-custody, one active wallet per person, and a migration path that takes two days and your own signature. Nobody here can move your stake.",
  },
];

function OperatorSection() {
  return (
    <section className="section wrap section--flush-t">
      <SectionHead
        index="07"
        title={{ eyebrow: "Operator", head: "We run it. We do not own it." }}
        note="The distinction matters more here than in most places, because the code enforces it."
      />
      <div className="grid grid--3" style={{ paddingTop: 32 }}>
        {ROLES.map(card => <AccentCard key={card.label} {...card} />)}
      </div>

      <ActionPanel
        label="Next"
        title="Read the contracts before you trust the summary"
        titleWidth="24ch"
        textWidth="58ch"
        text={
          <React.Fragment>
            Everything on this page is transcribed from the frozen tag. Where this page and the Solidity disagree,
            the Solidity is right and this page is a bug — tell us at {COMPANY.email}.
          </React.Fragment>
        }
        actions={
          <React.Fragment>
            <a href="docs.html" className="btn btn--primary">Integration docs <span className="arrow">→</span></a>
            <a href={`mailto:${COMPANY.email}?subject=Protocol`} className="btn btn--ghost">Ask about the protocol</a>
          </React.Fragment>
        }
      />
    </section>
  );
}

/* ── The page ─────────────────────────────────────────────
   The sections above in reading order. chrome.jsx mounts whatever
   is stored in window.VT_PAGE between the shared nav and footer.
------------------------------------------------------------ */
function Protocol() {
  return (
    <React.Fragment>
      <HeroSection />
      <WhatItIsSection />
      <ModuleMapSection />
      <SystemsSection />
      <RuleChangeSection />
      <ParametersSection />
      <AuditSection />
      <OperatorSection />
    </React.Fragment>
  );
}

window.VT_PAGE = Protocol;
