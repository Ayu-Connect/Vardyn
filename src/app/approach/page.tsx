import { ApproachTimeline } from "@/components/approach-timeline";
import { PageIntro, Conversion } from "@/components/site-shell";
import { ArchitectureDiagram } from "@/components/business-demos";
export const metadata = {
  title: "Our Approach",
  description:
    "Discover, architect, engineer, integrate and evolve: our approach to connected business transformation.",
  alternates: { canonical: "/approach" },
};
export default function Approach() {
  return (
    <>
      <PageIntro
        eyebrow="A DELIBERATE WAY FORWARD"
        title="From complexity to clarity."
      >
        <p>
          Transformation is a sequence of considered decisions. We connect
          business understanding with working systems, verifying each step
          before building on it.
        </p>
      </PageIntro>
      <section className="section container">
        <ApproachTimeline detailed />
      </section>
      <section className="section section-surface">
        <div className="container">
          <ArchitectureDiagram />
        </div>
      </section>
      <Conversion />
    </>
  );
}
