import { PageIntro, Conversion } from "@/components/site-shell";
import { BusinessDemos } from "@/components/business-demos";
import Link from "next/link";
export const metadata = {
  title: "Work & Demonstrations",
  description:
    "Explore original concept demonstrations of CRM, automation, financial operations, enterprise dashboards and scalable platforms.",
  alternates: { canonical: "/work" },
};
export default function Work() {
  return (
    <>
      <PageIntro
        eyebrow="ORIGINAL CONCEPTS / WORKING INTERACTIONS"
        title="Ideas into impact."
      >
        <p>
          Our thinking, made tangible. These original concept demonstrations use
          fictional data and local interaction. They are not client engagements
          or production products.
        </p>
      </PageIntro>
      <section className="section container">
        <BusinessDemos hideIntro />
      </section>
      <section className="section section-surface">
        <div className="container editorial-grid">
          <h2>What a concept can tell you.</h2>
          <div>
            <p>
              A prototype makes a proposed workflow easier to question. It can
              demonstrate handoffs, information hierarchy and how a person stays
              in control.
            </p>
            <p>
              It cannot establish a production result. Real integrations need
              authentication, data governance, migration planning, load testing
              and acceptance by the teams who operate them.
            </p>
            <p>
              All five concepts are built with React and TypeScript in this
              website. Production implementations would use APIs, a durable
              database, authentication and deployment monitoring matched to the
              requirements.
            </p>
            <Link className="text-link" href="/aegis-ai#demo">
              Explore the Aegis AI workspace
            </Link>
          </div>
        </div>
      </section>
      <Conversion />
    </>
  );
}
