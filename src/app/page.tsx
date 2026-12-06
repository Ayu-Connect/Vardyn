import Link from "next/link";
import { capabilities, industries } from "@/content/site";
import { ApproachTimeline } from "@/components/approach-timeline";
import { Conversion } from "@/components/site-shell";
import { CapabilityExplorer } from "@/components/capability-explorer";
import { BrandCore } from "@/components/brand-core";
import {
  Discovery,
  TransformationSimulator,
  ArchitectureDiagram,
  AegisDemo,
} from "@/components/business-demos";
export const metadata = { alternates: { canonical: "/" } };
export default function Home() {
  return (
    <>
      <section className="hero container">
        <div className="hero-topline">
          <span className="eyebrow">
            TECHNOLOGY. INTELLIGENCE. TRANSFORMATION.
          </span>
          <span className="mono hero-coordinate">
            INDEPENDENT MINDS. INTEGRATED SYSTEMS.
          </span>
        </div>
        <div className="hero-composition">
          <div className="hero-copy">
            <h1>
              We engineer
              <br />
              what comes <span>next.</span>
            </h1>
            <p>
              Building intelligent technology, connected operations and scalable
              growth systems for ambitious businesses.
            </p>
            <div className="hero-actions">
              <Link className="button" href="/capabilities">
                Explore Our Capabilities
              </Link>
              <Link className="text-link" href="/contact">
                Start a Conversation
              </Link>
            </div>
          </div>
          <div className="hero-object">
            <div className="brand-core"><BrandCore /></div>
            <div className="object-caption">
              <span className="caption-cross" aria-hidden="true">
                +
              </span>
              <span>
                THE VARDYN CORE
                <br />
                <small>Many systems. One connected intelligence.</small>
              </span>
            </div>
          </div>
        </div>
        <div className="hero-base">
          <span className="mono">BUILD. AUTOMATE. GROW. SCALE.</span>
          <span className="mono">
            SCROLL TO EXPLORE <span aria-hidden="true">↓</span>
          </span>
        </div>
      </section>
      <section className="manifesto">
        <div className="container manifesto-grid" data-reveal>
          <span className="eyebrow">01 — OUR PERSPECTIVE</span>
          <div>
            <h2>
              Businesses don&apos;t need more disconnected solutions.
              <br />
              <span>They need systems that work together.</span>
            </h2>
            <p>
              Vardyn Labs brings engineering, intelligence, growth and
              operations into one connected ecosystem — helping businesses move
              from fragmented processes to integrated performance.
            </p>
            <Link className="text-link" href="/company">
              A different kind of technology partner
            </Link>
          </div>
        </div>
      </section>
      <section className="section container" id="capabilities">
        <div className="section-heading">
          <span className="eyebrow">02 — THE VARDYN ECOSYSTEM</span>
          <h2>
            Six capabilities.
            <br />
            One connected vision.
          </h2>
          <p>
            From the first product to the systems behind it. Everything built to
            work together.
          </p>
        </div>
        <CapabilityExplorer />
      </section>
      <div className="section-surface">
        <Discovery />
      </div>
      <ArchitectureDiagram />
      <div className="section-surface" id="simulator">
        <TransformationSimulator />
      </div>
      <div className="aegis-home-wrap">
        <AegisDemo />
        <div className="container aegis-home-link">
          <Link className="text-link" href="/aegis-ai">
            Discover Aegis AI
          </Link>
        </div>
      </div>
      <section className="section container">
        <div className="section-heading">
          <span className="eyebrow">CONTEXT MATTERS</span>
          <h2>
            Built for businesses
            <br />
            in motion.
          </h2>
        </div>
        <div className="industry-list">
          {industries.map((i, n) => (
            <Link href={`/industries#${i.slug}`} key={i.slug}>
              <span className="mono">0{n + 1}</span>
              <h3>{i.name}</h3>
              <p>{i.label}</p>
              <span aria-hidden="true">+</span>
            </Link>
          ))}
        </div>
      </section>
      <section className="section approach-section">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">OUR APPROACH</span>
            <h2>
              From complexity
              <br />
              to clarity.
            </h2>
            <p>Understand deeply. Build deliberately. Keep evolving.</p>
          </div>
          <ApproachTimeline />
          <Link className="text-link" href="/approach">
            How we work together
          </Link>
        </div>
      </section>
      <section className="section container">
        <div className="section-heading split-heading">
          <div>
            <span className="eyebrow">CONCEPTS, MADE TANGIBLE</span>
            <h2>Ideas into impact.</h2>
          </div>
          <p>
            Original interactive demonstrations, built to make our thinking
            visible. Concept work, not client case studies.
          </p>
        </div>
        <div className="work-pair">
          <Link className="work-preview" href="/work#crm">
            <div className="mini-pipeline" aria-hidden="true">
              <span>Enquiry</span>
              <i />
              <span>Qualified</span>
              <i />
              <span>Connected</span>
            </div>
            <span className="eyebrow">CONCEPT DEMONSTRATION</span>
            <h3>Intelligent CRM</h3>
            <p>From a first conversation to a connected client journey.</p>
          </Link>
          <Link
            className="work-preview work-preview-mint"
            href="/aegis-ai#demo"
          >
            <div className="mini-ledger" aria-hidden="true">
              <span>
                Received <b>✓</b>
              </span>
              <span>
                Reviewed <b>✓</b>
              </span>
              <span>
                Reconciled <b>✓</b>
              </span>
            </div>
            <span className="eyebrow">INTERACTIVE PROTOTYPE</span>
            <h3>Aegis AI Workspace</h3>
            <p>Financial operations with people in the loop.</p>
          </Link>
        </div>
        <Link className="text-link" href="/work">
          Explore all five demonstrations
        </Link>
      </section>
      <section className="labs-strip">
        <div className="container">
          <span className="eyebrow">VARDYN LABS / R&D</span>
          <h2>Exploring what comes next.</h2>
          <p>
            Connected business systems. Transparent automation. Financial
            workflows with human oversight. Experiments you can explore.
          </p>
          <Link className="button button-outline" href="/labs">
            Inside the lab
          </Link>
        </div>
      </section>
      <Conversion />
      <div className="sr-only">
        {capabilities.map((c) => (
          <Link key={c.id} href={c.path}>
            {c.title}
          </Link>
        ))}
      </div>
    </>
  );
}
