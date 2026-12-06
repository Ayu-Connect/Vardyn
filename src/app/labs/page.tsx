import Link from "next/link";
import { PageIntro, Conversion } from "@/components/site-shell";
export const metadata = {
  title: "Research & Development",
  description:
    "Genuine browser-based experiments in workflow automation, financial review and connected business systems.",
  alternates: { canonical: "/labs" },
};
export default function Labs() {
  return (
    <>
      <PageIntro
        eyebrow="VARDYN LABS / INTERNAL R&D"
        title="Exploring what comes next."
      >
        <p>
          A space for asking better questions about how people interact with
          technology. These experiments are available to try; they are not
          claims of commercial product maturity.
        </p>
        <Link className="button" href="/work">
          Explore the concept demonstrations
        </Link>
      </PageIntro>
      <section className="section container research-list">
        <article>
          <span className="eyebrow">
            SYSTEMS MODELING / ILLUSTRATIVE SIMULATION
          </span>
          <h2>See how the pieces affect the whole.</h2>
          <p>
            The Transformation Simulator uses documented deterministic
            assumptions to explore how integration and automation change a
            hypothetical process.
          </p>
          <p>
            It is an explanatory model, not a prediction of client outcomes.
            Adjust the inputs and inspect what the model assumes.
          </p>
          <Link className="text-link" href="/#simulator">
            Open the simulator
          </Link>
        </article>
        <article>
          <span className="eyebrow">
            HUMAN OVERSIGHT / WORKFLOW DEMONSTRATION
          </span>
          <h2>Intelligence needs a review path.</h2>
          <p>
            The Aegis AI invoice concept makes extraction, categorization and
            exception review visible. A person must approve the fictional
            transaction before it can be recorded.
          </p>
          <p>
            No uploaded documents, external banking connections or live
            accounting models are involved in this demonstration.
          </p>
          <Link className="text-link" href="/aegis-ai#demo">
            Review a sample invoice
          </Link>
        </article>
      </section>
      <Conversion />
    </>
  );
}
