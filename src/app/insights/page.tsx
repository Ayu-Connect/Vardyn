import Link from "next/link";
import { PageIntro, Conversion } from "@/components/site-shell";
export const metadata = {
  title: "Insights",
  description:
    "Vardyn Labs perspectives on connected operations, responsible automation and scalable technology architecture.",
  alternates: { canonical: "/insights" },
};
export default function Insights() {
  return (
    <>
      <PageIntro
        eyebrow="THINKING / SYSTEMS / WHAT’S NEXT"
        title="A clearer view of the connected business."
      >
        <p>
          Practical perspectives behind our approach. Original editorial notes,
          grounded in the architectures and demonstrations on this website.
        </p>
      </PageIntro>
      <section className="section container article-list">
        <article id="connected-operations">
          <div>
            <span className="eyebrow">PERSPECTIVE / OPERATIONS</span>
            <h2>The hidden cost of a disconnected handoff.</h2>
          </div>
          <div>
            <p>
              A team can use excellent tools and still lose context between
              them. An enquiry becomes a spreadsheet row, then a CRM record,
              then a task, and finally an invoice. Each transition creates an
              opportunity for duplication and ambiguity.
            </p>
            <h3>Start with the event, not the application</h3>
            <p>
              Map what happens when an enquiry is qualified. Which system owns
              the record? Who owns the next action? What information must move,
              and what should remain restricted? These questions turn an
              integration from a connector into an operational decision.
            </p>
            <h3>Make failure visible</h3>
            <p>
              A connected workflow needs a path for errors as much as a path for
              success. An explicit retry policy, exception owner and audit
              history make it easier for people to recover when a handoff fails.
            </p>
            <Link className="text-link" href="/capabilities/operations">
              Explore connected operations
            </Link>
          </div>
        </article>
        <article id="human-review">
          <div>
            <span className="eyebrow">PERSPECTIVE / INTELLIGENCE</span>
            <h2>Automation needs an accountable boundary.</h2>
          </div>
          <div>
            <p>
              The useful question is rarely whether a process can be automated
              in full. It is which decisions can be assisted, how uncertainty is
              communicated and where a person should remain responsible.
            </p>
            <h3>Define the exception before the happy path</h3>
            <p>
              For an invoice, a mismatch in supplier details or a possible
              duplicate should have an understandable review path. The reviewer
              needs the source information, the proposed classification and the
              reason for escalation.
            </p>
            <h3>Keep the demonstration honest</h3>
            <p>
              Our Aegis AI prototype illustrates this pattern using fixed
              fictional data. It is a workflow demonstration, not an
              invoice-recognition service. A production implementation would
              require validated extraction, access controls and operational
              monitoring.
            </p>
            <Link className="text-link" href="/aegis-ai#demo">
              Explore human review in the demo
            </Link>
          </div>
        </article>
        <article id="scaling">
          <div>
            <span className="eyebrow">PERSPECTIVE / ENGINEERING</span>
            <h2>Scalability starts with knowing your constraints.</h2>
          </div>
          <div>
            <p>
              A system is ready to scale when its team understands the resource
              limits, failure behavior and operational tradeoffs that matter to
              its users. Adding infrastructure before identifying the constraint
              can add cost without solving the problem.
            </p>
            <h3>Observe before optimizing</h3>
            <p>
              Track relevant response times, queue behavior and database access
              patterns. Define a realistic service objective, then test the
              system under representative conditions. A synthetic benchmark
              alone does not establish production readiness.
            </p>
            <h3>Make delivery repeatable</h3>
            <p>
              Versioned configuration, reviewable changes, automated
              verification and a rollback plan reduce the uncertainty of each
              release. Monitoring should connect technical signals to the
              business functions they support.
            </p>
            <Link className="text-link" href="/capabilities/scale">
              Explore cloud and scalability
            </Link>
          </div>
        </article>
      </section>
      <Conversion />
    </>
  );
}
