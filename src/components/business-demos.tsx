"use client";

import Link from "next/link";
import { useId, useState, useSyncExternalStore } from "react";
import {
  advanceInvoice,
  architectureModules,
  businessCapabilities,
  businessProblems,
  initialSimulation,
  invoiceStages,
  recommendCapabilities,
  simulate,
  simulationControls,
  type InvoiceStage,
  type SimulationKey,
} from "@/features/business/model";
import "./business-demos.css";

function DemoLabel({ children }: { children: React.ReactNode }) {
  return <p className="bd-label">{children}</p>;
}

export function Discovery() {
  const [selected, setSelected] = useState<string[]>([]);
  const recommendations = recommendCapabilities(selected);
  const uid = useId();
  const toggle = (id: string) =>
    setSelected((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id],
    );
  return (
    <section
      className="bd-section bd-discovery"
      aria-labelledby={`${uid}-heading`}
    >
      <div className="bd-section-head">
        <DemoLabel>YOUR NEXT CHAPTER</DemoLabel>
        <h2 id={`${uid}-heading`}>
          Complex challenges.
          <br />
          <span>Connected solutions.</span>
        </h2>
        <p>
          Start with what is holding your business back. We will help connect
          the right capabilities.
        </p>
      </div>
      <div className="bd-discovery-layout">
        <fieldset className="bd-problems">
          <legend>Select every challenge that applies</legend>
          {businessProblems.map((problem) => (
            <label
              key={problem.id}
              className={
                selected.includes(problem.id)
                  ? "bd-problem is-selected"
                  : "bd-problem"
              }
            >
              <input
                type="checkbox"
                checked={selected.includes(problem.id)}
                onChange={() => toggle(problem.id)}
              />
              <span>{problem.label}</span>
              <span className="bd-check" aria-hidden="true">
                {selected.includes(problem.id) ? "✓" : "+"}
              </span>
            </label>
          ))}
        </fieldset>
        <div
          className="bd-recommendation"
          aria-live="polite"
          aria-atomic="true"
        >
          <DemoLabel>YOUR CONNECTED STARTING POINT</DemoLabel>
          {selected.length ? (
            <>
              <h3>
                {recommendations.length === 6
                  ? "A whole-business perspective."
                  : `${recommendations.length} connected capabilities.`}
              </h3>
              <div className="bd-recommendation-list">
                {businessCapabilities
                  .filter((capability) =>
                    recommendations.includes(capability.id),
                  )
                  .map((capability) => (
                    <Link href={capability.path} key={capability.id}>
                      <span className="bd-recommendation-verb">
                        {capability.verb}
                      </span>
                      <span>
                        {capability.title}
                        <small>{capability.short}</small>
                        <small className="bd-services">
                          {capability.services.slice(0, 3).join(" · ")}
                        </small>
                      </span>
                    </Link>
                  ))}
              </div>
              <details className="bd-explanation">
                <summary>Why these capabilities?</summary>
                {businessProblems
                  .filter((problem) => selected.includes(problem.id))
                  .map((problem) => (
                    <p key={problem.id}>{problem.explanation}</p>
                  ))}
              </details>
              <Link
                className="bd-action"
                href={`/contact?needs=${encodeURIComponent(selected.join(","))}`}
              >
                Discuss{" "}
                {selected.length === 1 ? "this challenge" : "these challenges"}
              </Link>
            </>
          ) : (
            <>
              <h3>
                A better system starts
                <br />
                with a better question.
              </h3>
              <p>
                Select a challenge to explore a practical combination of
                services.
              </p>
              <div className="bd-empty-diagram" aria-hidden="true">
                <span />
                <span />
                <span />
                <span />
              </div>
            </>
          )}
          <p className="bd-note">
            Rule-based guidance. A starting point for discovery, not a live AI
            assessment.
          </p>
        </div>
      </div>
    </section>
  );
}

export function ArchitectureDiagram() {
  const [active, setActive] = useState(0);
  const uid = useId();
  const activeModule = architectureModules[active];
  const destination = architectureModules.find(
    (item) => item.id === activeModule.connects,
  )!;
  return (
    <section
      className="bd-section bd-architecture"
      aria-labelledby={`${uid}-heading`}
    >
      <div className="bd-section-head">
        <DemoLabel>CONNECTED BY DESIGN</DemoLabel>
        <h2 id={`${uid}-heading`}>
          Technology is powerful.
          <br />
          <span>Connected technology is transformative.</span>
        </h2>
        <p>
          We connect your digital products, customer acquisition, business
          operations and financial systems to create a more intelligent and
          efficient organization.
        </p>
      </div>
      <div className="bd-system-map">
        <div
          className="bd-system-grid"
          role="group"
          aria-label="Explore business system connections"
        >
          {architectureModules.map((item, i) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActive(i)}
              aria-pressed={active === i}
              className={
                active === i
                  ? "bd-module is-active"
                  : activeModule.connects === item.id
                    ? "bd-module is-destination"
                    : "bd-module"
              }
            >
              <span className="bd-module-icon" aria-hidden="true">
                {["◇", "⌁", "▤", "▥", "✳", "⎇", "◈", "▧", "▱"][i]}
              </span>
              {item.title}
              <small>
                {active === i
                  ? "Source selected"
                  : activeModule.connects === item.id
                    ? "Connected destination"
                    : "Explore connection"}
              </small>
            </button>
          ))}
        </div>
        <div className="bd-system-explanation" aria-live="polite">
          <DemoLabel>ONE CONNECTION, EXPLAINED</DemoLabel>
          <div className="bd-flow-label">
            <span>{activeModule.title}</span>
            <span className="bd-flow-track" aria-hidden="true">
              <i />
            </span>
            <span>{destination.title}</span>
          </div>
          <h3>{activeModule.output}</h3>
          <p>{activeModule.description}</p>
          <small>
            Illustrative architecture. Actual integrations are scoped around
            your systems, permissions and data requirements.
          </small>
        </div>
      </div>
    </section>
  );
}

export function TransformationSimulator() {
  const [state, setState] = useState(initialSimulation);
  const uid = useId();
  const metrics = simulate(state);
  const enabled = Object.values(state).filter(Boolean).length;
  const toggle = (key: SimulationKey) =>
    setState((current) => ({ ...current, [key]: !current[key] }));
  const rows = [
    {
      title: "Operational workload",
      value: metrics.workload,
      suffix: "/100",
      width: metrics.workload,
      note: "Lower indicates less routine effort",
    },
    {
      title: "Process visibility",
      value: metrics.visibility,
      suffix: "/100",
      width: metrics.visibility,
      note: "Higher indicates clearer ownership",
    },
    {
      title: "Response time",
      value: metrics.response,
      suffix: "hrs",
      width: (metrics.response / 24) * 100,
      note: "Hypothetical internal response cycle",
    },
    {
      title: "System integration",
      value: metrics.integration,
      suffix: "/100",
      width: metrics.integration,
      note: "Higher indicates more connected records",
    },
    {
      title: "Scalability readiness",
      value: metrics.readiness,
      suffix: "/100",
      width: metrics.readiness,
      note: "Higher indicates more supporting controls",
    },
  ];
  return (
    <section
      className="bd-section bd-simulator"
      aria-labelledby={`${uid}-heading`}
    >
      <div className="bd-section-head">
        <DemoLabel>EXPLORE THE POSSIBILITIES</DemoLabel>
        <h2 id={`${uid}-heading`}>
          The Transformation
          <br />
          <span>Simulator.</span>
        </h2>
        <p>
          What changes when your systems work together? Configure a hypothetical
          business and explore the relationships.
        </p>
      </div>
      <div className="bd-simulator-shell">
        <div className="bd-simulator-controls">
          <div className="bd-panel-title">
            <h3>Your business systems</h3>
            <span>{enabled} / 6 connected</span>
          </div>
          {simulationControls.map((control) => (
            <label className="bd-toggle-row" key={control.id}>
              <span>
                {control.label}
                <small>{control.detail}</small>
              </span>
              <input
                type="checkbox"
                role="switch"
                checked={state[control.id]}
                onChange={() => toggle(control.id)}
              />
              <span className="bd-switch" aria-hidden="true" />
            </label>
          ))}
          <button
            className="bd-text-button"
            type="button"
            onClick={() => setState(initialSimulation)}
          >
            Reset to manual baseline
          </button>
        </div>
        <div className="bd-metrics" aria-live="polite" aria-atomic="true">
          <div className="bd-panel-title">
            <h3>Illustrative system model</h3>
            <span>Not a forecast</span>
          </div>
          {rows.map((row) => (
            <div className="bd-metric" key={row.title}>
              <div>
                <span>{row.title}</span>
                <strong>
                  {row.value}
                  <small>{row.suffix}</small>
                </strong>
              </div>
              <div className="bd-meter" aria-hidden="true">
                <i style={{ width: `${row.width}%` }} />
              </div>
              <small>{row.note}</small>
            </div>
          ))}
        </div>
      </div>
      <details className="bd-assumptions">
        <summary>Read the simulation assumptions</summary>
        <p>
          This is a fixed-weight educational model, not observed client data, a
          prediction or a guaranteed outcome. It starts with workload 100,
          visibility 20, response time 24 hours, integration 10 and readiness
          15. Scores describe only this fictional scenario.
        </p>
        <ul>
          <li>Automation: workload −20, response −5 hours, readiness +10.</li>
          <li>
            Integration: workload −12, visibility +20, response −3 hours,
            integration +40, readiness +15.
          </li>
          <li>
            CRM: workload −4, visibility +20, response −4 hours, integration
            +15, readiness +5.
          </li>
          <li>
            AI assistance: workload −10, response −4 hours, integration +10.
          </li>
          <li>
            Finance: workload −9, visibility +20, integration +15, readiness +5.
          </li>
          <li>Cloud: visibility +10, readiness +40.</li>
        </ul>
        <p>
          Real outcomes depend on process design, data quality, adoption, risk
          controls and implementation. Human oversight remains necessary.
        </p>
      </details>
    </section>
  );
}

const demos = [
  {
    id: "crm",
    title: "Intelligent CRM",
    problem: "An enquiry loses context as it moves between teams.",
    solution:
      "A visible owner and a deliberate next step connect qualification to follow-up.",
    architecture:
      "Enquiry → qualification → shared customer record → follow-up",
    stack: "React interface · deterministic workflow state · typed records",
    limit:
      "Local fictional records only. No outreach is sent, no model scores real people and nothing is persisted.",
    capability: "operations",
    path: "/capabilities/operations",
  },
  {
    id: "workflow",
    title: "Business Automation Engine",
    problem: "A routine request requires repeated manual handoffs.",
    solution:
      "A transparent sequence routes a sample request through validation, preparation and human approval.",
    architecture:
      "Request → validation → preparation → human review → completion",
    stack: "React · TypeScript state machine · accessible progress",
    limit:
      "Simulated workflow. No external APIs, agents or production systems are executed.",
    capability: "intelligence",
    path: "/capabilities/intelligence",
  },
  {
    id: "enterprise",
    title: "Enterprise Operations Dashboard",
    problem: "Teams cannot see where operational exceptions need attention.",
    solution:
      "One shared queue separates pending work from reviewed exceptions.",
    architecture:
      "Operational events → exception queue → owner review → reporting",
    stack: "React · typed event records · client-side selectors",
    limit:
      "Illustrative records only. No live operational data or measured productivity outcomes.",
    capability: "operations",
    path: "/capabilities/operations",
  },
  {
    id: "platform",
    title: "Scalable Digital Platform",
    problem:
      "Traffic grows without an explicit capacity and delivery strategy.",
    solution:
      "Explore how a hypothetical deployment routes requests across application workers.",
    architecture:
      "Entry point → load distribution → application workers → data layer",
    stack: "React visualization · deterministic allocation · TypeScript",
    limit:
      "Architecture demonstration, not a load test or measured infrastructure benchmark.",
    capability: "scale",
    path: "/capabilities/scale",
  },
] as const;

type DemoId = (typeof demos)[number]["id"];
function subscribeDemoHash(callback: () => void) {
  window.addEventListener("hashchange", callback);
  return () => window.removeEventListener("hashchange", callback);
}
function readDemoHash(): DemoId | null {
  const hash = window.location.hash.slice(1);
  if (hash === "operations") return "enterprise";
  return demos.find((item) => item.id === hash)?.id ?? null;
}
function readServerDemoHash() {
  return null;
}

export function BusinessDemos({
  heading = "Ideas into impact.",
  hideIntro = false,
}: { heading?: string; hideIntro?: boolean } = {}) {
  const [localSelection, setLocalSelection] = useState<DemoId>("crm");
  const hashSelection = useSyncExternalStore(
    subscribeDemoHash,
    readDemoHash,
    readServerDemoHash,
  );
  const selected = hashSelection ?? localSelection;
  const selectDemo = (id: DemoId) => {
    setLocalSelection(id);
    if (window.location.hash) {
      window.history.replaceState(
        null,
        "",
        `${window.location.pathname}${window.location.search}`,
      );
      window.dispatchEvent(new HashChangeEvent("hashchange"));
    }
  };
  const [crmStage, setCrmStage] = useState(0);
  const [workflowStep, setWorkflowStep] = useState(0);
  const [reviewed, setReviewed] = useState(false);
  const [workers, setWorkers] = useState(2);
  const uid = useId();
  const demo = demos.find((item) => item.id === selected)!;
  return (
    <section
      className="bd-section bd-business-demos"
      aria-labelledby={hideIntro ? undefined : `${uid}-heading`}
      aria-label={hideIntro ? heading : undefined}
    >
      {!hideIntro && (
        <div className="bd-section-head">
          <DemoLabel>CONCEPT DEMONSTRATIONS / INTERNAL R&amp;D</DemoLabel>
          <h2 id={`${uid}-heading`}>{heading}</h2>
          <p>
            Working interactions that make connected systems tangible. Original
            concepts, using fictional data.
          </p>
        </div>
      )}
      <div
        className="bd-demo-tabs"
        role="group"
        aria-label="Select a concept demonstration"
      >
        {demos.map((item) => (
          <button
            key={item.id}
            id={item.id === "enterprise" ? "operations" : item.id}
            type="button"
            aria-pressed={selected === item.id}
            onClick={() => selectDemo(item.id)}
          >
            {item.title}
          </button>
        ))}
        <Link href="/aegis-ai">Aegis AI Workspace</Link>
      </div>
      <div className="bd-demo-layout">
        <div className="bd-demo-context">
          <DemoLabel>INTERACTIVE PROTOTYPE</DemoLabel>
          <h3>{demo.title}</h3>
          <h4>The challenge</h4>
          <p>{demo.problem}</p>
          <h4>The system</h4>
          <p>{demo.solution}</p>
          <p className="bd-architecture-string">{demo.architecture}</p>
          <details>
            <summary>Technology &amp; limitations</summary>
            <p>{demo.stack}</p>
            <p>{demo.limit}</p>
          </details>
          <Link className="bd-text-link" href={demo.path}>
            Explore{" "}
            {demo.capability === "scale"
              ? "Cloud & Scalability"
              : demo.capability === "intelligence"
                ? "Artificial Intelligence"
                : "Business Operations"}
          </Link>
        </div>
        <div className="bd-demo-preview">
          {selected === "crm" && (
            <>
              <div className="bd-panel-title">
                <h4>Sample opportunity</h4>
                <span>Fictional record</span>
              </div>
              <p className="bd-preview-name">Northline Studio</p>
              <p>
                Needs: connected enquiry handling
                <br />
                Owner: demonstration sales team
              </p>
              <ol className="bd-pipeline">
                {["Enquiry", "Qualified", "Discovery", "Proposal"].map(
                  (stage, i) => (
                    <li
                      key={stage}
                      className={i <= crmStage ? "is-complete" : ""}
                    >
                      <span>{stage}</span>
                    </li>
                  ),
                )}
              </ol>
              <p aria-live="polite">
                {
                  [
                    "An enquiry is waiting for a qualification review.",
                    "A reviewer has confirmed the sample business need.",
                    "The record is ready for a discovery conversation.",
                    "A sample proposal task has been created. No message was sent.",
                  ][crmStage]
                }
              </p>
              <button
                type="button"
                className="bd-action"
                onClick={() => setCrmStage((current) => (current + 1) % 4)}
              >
                {crmStage === 3
                  ? "Reset sample opportunity"
                  : "Advance sample opportunity"}
              </button>
            </>
          )}
          {selected === "workflow" && (
            <>
              <div className="bd-panel-title">
                <h4>Sample onboarding request</h4>
                <span>Simulation</span>
              </div>
              <ol className="bd-workflow">
                {[
                  "Request received",
                  "Required fields validated",
                  "Workspace plan prepared",
                  "Human approval required",
                  "Approved sample completed",
                ].map((step, i) => (
                  <li
                    className={i <= workflowStep ? "is-complete" : ""}
                    key={step}
                  >
                    <span aria-hidden="true">
                      {i < workflowStep ? "✓" : i === workflowStep ? "●" : "○"}
                    </span>
                    {step}
                  </li>
                ))}
              </ol>
              <p aria-live="polite">
                {workflowStep === 3
                  ? "Automation pauses here. A person must review the proposed workspace plan."
                  : workflowStep === 4
                    ? "The simulated request is complete. No external workspace was created."
                    : "Run the next deterministic step to see the handoff."}
              </p>
              <button
                className="bd-action"
                type="button"
                onClick={() => setWorkflowStep((current) => (current + 1) % 5)}
              >
                {workflowStep === 3
                  ? "Approve sample plan"
                  : workflowStep === 4
                    ? "Reset workflow"
                    : "Run next step"}
              </button>
            </>
          )}
          {selected === "enterprise" && (
            <>
              <div className="bd-panel-title">
                <h4>Operations exception queue</h4>
                <span>Illustrative demo data</span>
              </div>
              <div className="bd-dashboard-count">
                <strong>{reviewed ? "0" : "1"}</strong>
                <span>open exception requiring review</span>
              </div>
              <div className="bd-data-row">
                <span>
                  Inventory mismatch
                  <br />
                  <small>Sample warehouse · Item VL-204</small>
                </span>
                <span className="bd-status">
                  {reviewed ? "Reviewed" : "Needs owner"}
                </span>
              </div>
              <div className="bd-data-row">
                <span>
                  Delivery handoff
                  <br />
                  <small>Sample project · Process checked</small>
                </span>
                <span>Ready</span>
              </div>
              <p aria-live="polite">
                {reviewed
                  ? "A demonstration reviewer acknowledged the mismatch. Investigation would happen in the connected source system."
                  : "A stock record differs from the sample fulfilment record. A person needs to investigate."}
              </p>
              <button
                className="bd-action"
                type="button"
                onClick={() => setReviewed((value) => !value)}
              >
                {reviewed ? "Reset exception" : "Acknowledge sample exception"}
              </button>
            </>
          )}
          {selected === "platform" && (
            <>
              <div className="bd-panel-title">
                <h4>Illustrative request distribution</h4>
                <span>Not a benchmark</span>
              </div>
              <label className="bd-range-label" htmlFor={`${uid}-workers`}>
                Application workers <strong>{workers}</strong>
              </label>
              <input
                id={`${uid}-workers`}
                className="bd-range"
                type="range"
                min={1}
                max={4}
                value={workers}
                onChange={(event) => setWorkers(Number(event.target.value))}
              />
              <div className="bd-worker-diagram" aria-live="polite">
                {Array.from({ length: workers }, (_, i) => (
                  <div key={i}>
                    <span>Worker {i + 1}</span>
                    <strong>{Math.floor(120 / workers)}</strong>
                    <small>sample requests</small>
                  </div>
                ))}
              </div>
              <p>
                A fixed batch of 120 fictional requests is divided evenly.
                Actual throughput depends on application work, storage,
                networking and resource limits.
              </p>
              <p className="bd-note">
                A load balancer alone does not establish scalability. State
                management, databases and failure recovery also matter.
              </p>
            </>
          )}
        </div>
      </div>
    </section>
  );
}

const monthlyFinance = [
  { month: "Jan", revenue: 32, expenses: 22 },
  { month: "Feb", revenue: 38, expenses: 25 },
  { month: "Mar", revenue: 35, expenses: 23 },
  { month: "Apr", revenue: 46, expenses: 30 },
  { month: "May", revenue: 42, expenses: 27 },
  { month: "Jun", revenue: 51, expenses: 33 },
];

export function AegisDemo({
  heading = "Clarity in every transaction.",
  hideIntro = false,
}: { heading?: string; hideIntro?: boolean } = {}) {
  const [view, setView] = useState<
    "overview" | "expenses" | "invoices" | "reconciliation"
  >("overview");
  const [stage, setStage] = useState<InvoiceStage>(0);
  const [approved, setApproved] = useState(false);
  const [sample, setSample] = useState<"flagged" | "standard">("flagged");
  const uid = useId();
  const reset = () => {
    setStage(0);
    setApproved(false);
  };
  return (
    <section
      className="bd-section bd-aegis"
      aria-labelledby={hideIntro ? undefined : `${uid}-heading`}
      aria-label={hideIntro ? heading : undefined}
    >
      {!hideIntro && (
        <div className="bd-aegis-intro">
          <div>
            <DemoLabel>AEGIS AI — A VARDYN LABS BRAND</DemoLabel>
            <h2 id={`${uid}-heading`}>
              {heading === "Clarity in every transaction." ? (
                <>
                  Clarity in
                  <br />
                  <span>every transaction.</span>
                </>
              ) : (
                heading
              )}
            </h2>
          </div>
          <div>
            <p>
              AI-enabled accounting, expense management and financial operations
              — designed to give businesses greater financial visibility.
            </p>
            <p className="bd-note">
              Intelligent accounting. Human expertise. Greater financial
              visibility.
            </p>
            <Link href="/aegis-ai" className="bd-text-link">
              Discover Aegis AI
            </Link>
          </div>
        </div>
      )}
      <div className="bd-finance-workspace">
        <div className="bd-finance-top">
          <span className="bd-aegis-wordmark">
            AEGIS <span>AI</span>
          </span>
          <span>Illustrative demo data.</span>
        </div>
        <div
          className="bd-finance-tabs"
          role="group"
          aria-label="Financial dashboard views"
        >
          {(
            ["overview", "expenses", "invoices", "reconciliation"] as const
          ).map((tab) => (
            <button
              type="button"
              key={tab}
              aria-pressed={view === tab}
              onClick={() => setView(tab)}
            >
              {tab === "overview"
                ? "Overview"
                : tab === "expenses"
                  ? "Expenses"
                  : tab === "invoices"
                    ? "Invoice workflow"
                    : "Reconciliation"}
            </button>
          ))}
        </div>
        <div className="bd-finance-view">
          {view === "overview" && (
            <>
              <div className="bd-finance-stats">
                <div>
                  <span>Revenue / June</span>
                  <strong>$51,000</strong>
                </div>
                <div>
                  <span>Expenses / June</span>
                  <strong>$33,000</strong>
                </div>
                <div>
                  <span>Net cash flow / June</span>
                  <strong>$18,000</strong>
                </div>
              </div>
              <div className="bd-chart-title">
                <h3>Cash flow, made visible.</h3>
                <span>
                  <i /> Revenue <i /> Expenses
                </span>
              </div>
              <div
                className="bd-finance-chart"
                role="img"
                aria-label="Illustrative January to June revenue and expense comparison. Values available in the table below."
              >
                {monthlyFinance.map((month) => (
                  <div key={month.month}>
                    <div className="bd-finance-bars">
                      <span
                        style={{ height: `${(month.revenue / 60) * 100}%` }}
                      />
                      <i
                        style={{ height: `${(month.expenses / 60) * 100}%` }}
                      />
                    </div>
                    <span>{month.month}</span>
                  </div>
                ))}
              </div>
              <details className="bd-chart-data">
                <summary>View chart data</summary>
                <table>
                  <caption>Fictional monthly financial figures in USD</caption>
                  <thead>
                    <tr>
                      <th scope="col">Month</th>
                      <th scope="col">Revenue</th>
                      <th scope="col">Expenses</th>
                      <th scope="col">Net cash flow</th>
                    </tr>
                  </thead>
                  <tbody>
                    {monthlyFinance.map((month) => (
                      <tr key={month.month}>
                        <th scope="row">{month.month}</th>
                        <td>${month.revenue},000</td>
                        <td>${month.expenses},000</td>
                        <td>${month.revenue - month.expenses},000</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </details>
              <p className="bd-note">
                Fictional cash receipts and payments. Simplified net cash flow =
                receipts − expenses. Not a profit statement or financial advice.
              </p>
            </>
          )}
          {view === "expenses" && (
            <>
              <DemoLabel>ILLUSTRATIVE EXPENSE CATEGORIZATION</DemoLabel>
              <h3>Every expense has context.</h3>
              <div className="bd-expense-list">
                {[
                  {
                    name: "Cloud infrastructure",
                    category: "Technology",
                    amount: "$4,200",
                    width: 42,
                  },
                  {
                    name: "Sample workspace lease",
                    category: "Facilities",
                    amount: "$3,000",
                    width: 30,
                  },
                  {
                    name: "Sample design tools",
                    category: "Software",
                    amount: "$1,800",
                    width: 18,
                  },
                  {
                    name: "Unusual supplier payment",
                    category: "Review required",
                    amount: "$1,000",
                    width: 10,
                  },
                ].map((expense) => (
                  <div key={expense.name}>
                    <div>
                      <span>
                        {expense.name}
                        <small>{expense.category}</small>
                      </span>
                      <strong>{expense.amount}</strong>
                    </div>
                    <div className="bd-meter" aria-hidden="true">
                      <i style={{ width: `${expense.width}%` }} />
                    </div>
                  </div>
                ))}
              </div>
              <p className="bd-note">
                A subset of fictional expenses, shown to explain categorization.
                Suggested categories require human confirmation; unusual
                payments are not automatically treated as errors or fraud.
              </p>
            </>
          )}
          {view === "invoices" && (
            <>
              <div className="bd-invoice-layout">
                <div>
                  <DemoLabel>SIMULATED INVOICE PROCESSING</DemoLabel>
                  <h3>Automation with a person in the loop.</h3>
                  <label className="bd-sample-select" htmlFor={`${uid}-sample`}>
                    Choose a sample invoice
                    <select
                      id={`${uid}-sample`}
                      value={sample}
                      onChange={(event) => {
                        setSample(event.target.value as "flagged" | "standard");
                        reset();
                      }}
                    >
                      <option value="flagged">
                        Duplicate reference · review flag
                      </option>
                      <option value="standard">
                        Standard sample · review required
                      </option>
                    </select>
                  </label>
                  <div className="bd-sample-invoice">
                    <span>FICTIONAL SAMPLE / NO UPLOAD</span>
                    <strong>
                      {sample === "flagged" ? "INV-DEMO-204" : "INV-DEMO-205"}
                    </strong>
                    <p>
                      Example supplier
                      <br />
                      {sample === "flagged" ? "$2,400.00" : "$860.00"} ·
                      Software services
                    </p>
                    {stage >= 1 && (
                      <p>Extracted from predefined sample fields.</p>
                    )}
                    {stage >= 2 && (
                      <p>Suggested category: Software subscriptions.</p>
                    )}
                    {stage >= 3 && (
                      <p className={sample === "flagged" ? "bd-anomaly" : ""}>
                        {sample === "flagged"
                          ? "Review flag: invoice reference already exists in the fictional ledger."
                          : "No duplicate reference found in the fictional ledger."}
                      </p>
                    )}
                  </div>
                </div>
                <div className="bd-invoice-steps">
                  <ol>
                    {invoiceStages.map((item, i) => (
                      <li
                        key={item}
                        className={stage >= i ? "is-complete" : ""}
                      >
                        <span aria-hidden="true">
                          {stage > i ? "✓" : i + 1}
                        </span>
                        {item}
                      </li>
                    ))}
                  </ol>
                  <div aria-live="polite" className="bd-invoice-state">
                    {stage === 5
                      ? "Recorded in this demonstration only. No accounting system was updated."
                      : stage === 4
                        ? "A human reviewer must confirm the sample before it can be recorded."
                        : `Current stage: ${invoiceStages[stage]}.`}
                  </div>
                  {stage === 4 && (
                    <label className="bd-approval">
                      <input
                        type="checkbox"
                        checked={approved}
                        onChange={(event) => setApproved(event.target.checked)}
                      />
                      I have reviewed the sample fields
                      {sample === "flagged"
                        ? " and resolved the duplicate-reference flag for this demonstration"
                        : ""}
                      .
                    </label>
                  )}
                  {stage < 5 ? (
                    <button
                      className="bd-action"
                      type="button"
                      disabled={stage === 4 && !approved}
                      onClick={() =>
                        setStage((current) => advanceInvoice(current, approved))
                      }
                    >
                      {stage === 4
                        ? "Record reviewed sample"
                        : "Process next sample step"}
                    </button>
                  ) : (
                    <button className="bd-action" type="button" onClick={reset}>
                      Reset invoice demonstration
                    </button>
                  )}
                </div>
              </div>
              <p className="bd-note">
                This is a deterministic simulation, not OCR or live AI analysis.
                No financial document is uploaded, and no transaction is sent to
                an accounting system.
              </p>
            </>
          )}
          {view === "reconciliation" && (
            <>
              <DemoLabel>ILLUSTRATIVE RECONCILIATION</DemoLabel>
              <h3>Exceptions stay visible.</h3>
              <div className="bd-reconciliation-summary">
                <strong>7 / 8</strong>
                <span>
                  fictional bank entries matched
                  <br />1 item requires human review
                </span>
              </div>
              <div className="bd-data-row">
                <span>
                  Example supplier transfer
                  <small>
                    Bank entry $2,400 · ledger reference INV-DEMO-204
                  </small>
                </span>
                <span className="bd-status">Review duplicate</span>
              </div>
              <div className="bd-data-row">
                <span>
                  Sample customer receipt
                  <small>
                    Bank entry $4,800 · ledger reference REC-DEMO-17
                  </small>
                </span>
                <span>Matched</span>
              </div>
              <button
                className="bd-text-button"
                type="button"
                onClick={() => setView("invoices")}
              >
                Inspect sample invoice workflow
              </button>
              <p className="bd-note">
                Simplified matching between fictional bank and ledger records.
                Real reconciliation also depends on dates, fees, currencies and
                the underlying accounts.
              </p>
            </>
          )}
        </div>
        <div className="bd-finance-bottom">
          <span>Human oversight is part of the system.</span>
          <span>Simulation · no live financial data</span>
        </div>
      </div>
    </section>
  );
}
