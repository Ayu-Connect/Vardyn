import { PageIntro, Conversion } from "@/components/site-shell";
import Link from "next/link";
export const metadata = {
  title: "Company",
  description:
    "Vardyn Labs brings technology, intelligence, growth and operations together into one business transformation ecosystem.",
  alternates: { canonical: "/company" },
};
export default function Company() {
  return (
    <>
      <PageIntro
        eyebrow="VARDYN LABS / ENGINEERED FOR WHAT’S NEXT"
        title="We build systems that move businesses forward."
      >
        <p>
          We don&apos;t just build software. We build systems that run, grow and
          transform businesses.
        </p>
      </PageIntro>
      <section className="manifesto">
        <div className="container manifesto-grid">
          <span className="eyebrow">OUR PERSPECTIVE</span>
          <div>
            <h2>The space between systems is where the opportunity lives.</h2>
            <p>
              A product can be well built and still be disconnected from sales.
              An automation can save a step and still leave finance waiting. We
              approach the business as an ecosystem, connecting the work across
              those boundaries.
            </p>
          </div>
        </div>
      </section>
      <section className="section container editorial-grid">
        <h2>
          Build. Automate.
          <br />
          Grow. Scale.
        </h2>
        <div>
          <p>
            Vardyn Labs is an AI-powered technology and business transformation
            company. Our capabilities span digital engineering, intelligence,
            customer acquisition, business operations and cloud infrastructure.
          </p>
          <p>
            Aegis AI is our specialized financial operations brand, combining
            AI-assisted workflows with appropriate human oversight.
          </p>
          <p>
            We start with a business challenge and work toward an architecture
            people can understand, operate and evolve.
          </p>
          <Link className="text-link" href="/approach">
            Explore our approach
          </Link>
        </div>
      </section>
      <section className="section section-surface">
        <div className="container company-values">
          {[
            {
              t: "Connected thinking",
              p: "Design around the relationships between teams, customers, information and systems.",
            },
            {
              t: "Evidence over promises",
              p: "Make assumptions explicit. Validate working software and avoid claims the evidence cannot support.",
            },
            {
              t: "People in control",
              p: "Build for accessibility, understandable decisions and appropriate human accountability.",
            },
          ].map((v) => (
            <div key={v.t}>
              <h3>{v.t}</h3>
              <p>{v.p}</p>
            </div>
          ))}
        </div>
      </section>
      <Conversion />
    </>
  );
}
