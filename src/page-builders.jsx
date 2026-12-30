// Builders (builders.html) — dApps on Liberland, and the grant programme.
//
// The team count and the grant pool are PLACEHOLDER figures from data.jsx.
//
// All src files share one global scope (no modules, see README), so names here
// must not repeat a name from data.jsx, kit.jsx or chrome.jsx.

const { ChainStrip, PageHero, SectionHead, AccentCard, NoteCard, MiniStat, ActionPanel,
  EXTERNAL_LINK } = window.VT;
const { PLACEHOLDER, CHAIN, COMPANY } = window.VT_DATA;

/* ── Hero ─────────────────────────────────────────────────
   The invitation, with the size of the programme beside it.
------------------------------------------------------------ */
function HeroSection() {
  return (
    <PageHero
      eyebrow="Programme 03 · Builders"
      title="Build the parts we would rather not"
      lede="Contracts, identity and grants for teams shipping on Liberland's chain. We are not precious about who ships what."
      actions={
        <React.Fragment>
          <a href="#grants" className="btn btn--primary">Apply for a grant <span className="arrow">→</span></a>
          <a href="docs.html" className="btn btn--ghost">Read the docs</a>
        </React.Fragment>
      }
      aside={
        <div className="card card--warm card--pad stack stack--lg">
          <div className="eyebrow eyebrow--mute">Programme</div>
          <div className="grid grid--2" style={{ gap: 20 }}>
            <MiniStat size={34} note="teams shipping">{PLACEHOLDER.buildersShipping}</MiniStat>
            <MiniStat size={34} note="LLM grant pool">{PLACEHOLDER.grantPool}</MiniStat>
          </div>
          <p className="small">Milestone-based, paid in LLM, no equity taken.</p>
          <p className="small" style={{ color: "var(--text-4)" }}>
            Programme figures are illustrative until the first budget envelope is enacted.
          </p>
        </div>
      }
    />
  );
}

/* ── 01 · What you get ────────────────────────────────────
   The four things a team can build on from the first day.
------------------------------------------------------------ */
const RAILS = [
  {
    colour: "var(--yellow)",
    label: "Registries",
    title: "Facts you can read directly",
    body: "Identity, stake, land titles, companies, offices, budgets, referenda and seats. Generated ABIs for every one of them ship inside the frozen release.",
  },
  {
    colour: "var(--lagoon)",
    label: "Policies",
    title: "Rules you can ask instead of copying",
    body: "Citizenship, voting power, candidate eligibility, election timing, unstake portions, land signers. Ask the policy and your app stays correct after a referendum changes it.",
  },
  {
    colour: "var(--danube-lift)",
    label: "Apps",
    title: "Workflows with the checks already in them",
    body: "Write through the app contracts and you inherit the office roles, eligibility gates and timelock discipline instead of reimplementing them and getting one wrong.",
  },
  {
    colour: "var(--sunset)",
    label: "Distribution",
    title: "Real users, not an airdrop farm",
    body: "Liberland citizens, Ark Village subscribers and the Votula surfaces themselves. Small, specific, and actually holding assets.",
  },
];

function RailsSection() {
  return (
    <section className="section wrap">
      <SectionHead
        index="01"
        title={{ eyebrow: "The rails", head: "What we hand you" }}
        note="Four primitives. If you need a fifth, that is usually a grant application."
      />
      <div className="grid grid--2" style={{ paddingTop: 32 }}>
        {RAILS.map(card => <AccentCard key={card.label} {...card} />)}
      </div>
    </section>
  );
}

/* ── 02 · Code ────────────────────────────────────────────
   A working example instead of a description.
------------------------------------------------------------ */

// Real calls against the generated ABIs. No proprietary SDK exists,
// and inventing one on a marketing page would be the wrong first lie.
const READ_POLICY_SAMPLE = `import { createPublicClient, http } from "viem";
import { sepolia } from "viem/chains";

import config from "./sepolia-demo.json";
import citizenPolicyAbi from "./abis/CitizenEligibilityPolicy.json";
import votingPowerAbi from "./abis/VotingPowerPolicy.json";

const client = createPublicClient({ chain: sepolia, transport: http() });

// Ask the policy. Never reimplement the rule in your UI.
const isCitizen = await client.readContract({
  address: config.citizenEligibilityPolicy,
  abi: citizenPolicyAbi,
  functionName: "isCitizenInGoodStanding",
  args: [wallet],
});

const weight = await client.readContract({
  address: config.votingPowerPolicy,
  abi: votingPowerAbi,
  functionName: "votingPower",
  args: [wallet],
});`;

function CodeSection() {
  return (
    <section className="section wrap section--flush-t">
      <SectionHead
        index="02"
        title={{ eyebrow: "Shape of it", head: "Ask the chain, don't copy the rule" }}
        note="There is no proprietary SDK. It is viem, wagmi and the ABIs generated at the frozen tag — like any other contract system."
      />
      <div className="grid grid--wide" style={{ paddingTop: 32 }}>
        <div className="prose" style={{ maxWidth: "none" }} data-reveal>
          <pre><code>{READ_POLICY_SAMPLE}</code></pre>
        </div>
        <div className="stack stack--lg" data-reveal>
          <p className="body">
            Every constitutional value is governed, which means it can change by referendum without anyone
            touching your frontend. A hardcoded threshold is a bug with a delay fuse on it. Read the policy.
          </p>
          <p className="body">
            The same applies to timelock delays, election windows and unstake portions. If the contract exposes
            it, the contract is the answer — and if the docs and the Solidity disagree, the Solidity wins.
          </p>
          <div className="flex" style={{ gap: 8 }}>
            <span className="pill pill--lagoon">Generated ABIs</span>
            <span className="pill pill--yellow">Frozen tag</span>
            <span className="pill">No equity taken</span>
          </div>
          <div className="flex" style={{ gap: 12 }}>
            <a href="docs.html" className="btn btn--ghost btn--sm">Full documentation <span className="arrow">→</span></a>
            <a href={CHAIN.repo} {...EXTERNAL_LINK} className="btn btn--quiet btn--sm">Repository ↗</a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── 03 · Grants ──────────────────────────────────────────
   How to get funded. confirmed={2} leaves "Ship" dashed until the
   project is live. Linked to from the docs (builders.html#grants).
------------------------------------------------------------ */
const GRANT_STEPS = [
  { title: "Apply", body: "One page. What you are building, who it is for, and what you need to finish it." },
  { title: "Scope", body: "We agree three or four milestones and what each is worth. No equity, no token warrant." },
  { title: "Build", body: "Milestone payments land in LLM as each one clears. You keep the repository and the users." },
  { title: "Ship", body: "Live, documented and listed. This one is dashed until it is true, which is the point of the motif." },
];

const GRANT_TERMS = [
  ["What we fund", "Wallets, block explorers, governance and ballot interfaces, cadastre viewers, identity integrations — anything that makes a registry easier to read."],
  ["What we do not", "Yield products dressed as savings accounts, anything promising a return, and forks of things that already work."],
  ["Terms", `Paid in LLM from a ${PLACEHOLDER.grantPool} LLM pool. Milestone-based. You keep ownership of everything you build.`],
];

function GrantsSection() {
  return (
    <section id="grants" className="section wrap section--flush-t">
      <SectionHead
        index="03"
        title={{ eyebrow: "Grants", head: "How the money arrives" }}
        note="Milestones, in LLM. The last one stays dashed until the thing actually ships."
        tone="yellow"
      />
      <div style={{ paddingTop: 40 }} data-reveal>
        <ChainStrip confirmed={2} steps={GRANT_STEPS} />
      </div>

      <div className="grid grid--3" style={{ marginTop: 44 }}>
        {GRANT_TERMS.map(([title, body]) => <NoteCard key={title} title={title} body={body} reveal />)}
      </div>

      <ActionPanel
        label="Apply"
        title="Send one page, get an answer in a week"
        titleWidth="22ch"
        actions={
          <React.Fragment>
            <a href={`mailto:${COMPANY.email}?subject=Grant%20application`} className="btn btn--primary">Email the programme <span className="arrow">→</span></a>
            <a href="company.html#contact" className="btn btn--ghost">Other ways to reach us</a>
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
function Builders() {
  return (
    <React.Fragment>
      <HeroSection />
      <RailsSection />
      <CodeSection />
      <GrantsSection />
    </React.Fragment>
  );
}

window.VT_PAGE = Builders;
