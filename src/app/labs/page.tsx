import Link from "next/link";
import { PageIntro, Conversion } from "@/components/site-shell";
export const metadata = {
  title: "Research & Development",
  description:
    "Genuine browser-based experiments in spatial interfaces, gesture interaction and connected business systems.",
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
        <Link className="button" href="/experience">
          Enter the spatial experience
        </Link>
      </PageIntro>
      <section className="section container research-list">
        <article>
          <span className="eyebrow">
            SPATIAL INTERFACES / INTERACTIVE PROTOTYPE
          </span>
          <h2>Business systems, in another dimension.</h2>
          <p>
            Six architectural modules form one connected ecosystem. Select a
            capability, rotate the Core or move between environments using
            conventional controls.
          </p>
          <p>
            Question: can spatial relationships help explain a connected
            business architecture? A text-based capability explorer remains
            available throughout.
          </p>
          <Link className="text-link" href="/experience">
            Explore the environment
          </Link>
        </article>
        <article>
          <span className="eyebrow">ON-DEVICE VISION / EXPERIMENTAL INPUT</span>
          <h2>A gesture, with intention.</h2>
          <p>
            Opt-in MediaPipe hand tracking maps a pointer, pinch, swipe, grab
            and two-hand distance to shared spatial actions. Frames are
            processed locally without recording.
          </p>
          <p>
            Reliability depends on lighting, browser and hardware. This is
            experimental input with explicit calibration and conventional
            controls as the reliable alternative.
          </p>
          <Link className="text-link" href="/experience">
            Try gesture mode
          </Link>
        </article>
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
