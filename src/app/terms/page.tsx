import { PageIntro } from "@/components/site-shell";
export const metadata = {
  title: "Terms",
  description:
    "Draft website terms, demonstration limitations and engagement conditions for Vardyn Labs.",
  alternates: { canonical: "/terms" },
};
export default function Terms() {
  return (
    <>
      <PageIntro
        eyebrow="LEGAL / TERMS DRAFT"
        title="A clear basis for exploration."
      >
        <p>
          These draft terms require business-owner and legal review before
          publication. They do not establish a service engagement.
        </p>
      </PageIntro>
      <article className="container legal">
        <div className="legal-callout">
          Owner review required: confirm legal entity, jurisdiction, contact
          process, intellectual property policy and final engagement terms
          before production launch.
        </div>
        <h2>Website purpose</h2>
        <p>
          This website describes Vardyn Labs capabilities and offers interactive
          concept demonstrations. Content is general information and is not a
          binding offer, a guarantee of outcomes or regulated professional
          advice.
        </p>
        <h2>Concepts and illustrative models</h2>
        <p>
          CRM, workflow, financial and infrastructure demonstrations use
          fictional data and local state. The Transformation Simulator uses
          explicitly documented assumptions. Its metrics are illustrative rather
          than predictions, verified performance measurements or guaranteed
          client results.
        </p>
        <h2>Aegis AI</h2>
        <p>
          Aegis AI is a Vardyn Labs brand for AI-enabled financial operations
          with appropriate human oversight. Information on this website does not
          constitute tax, legal, investment or regulated accounting advice.
          Scope and professional responsibilities must be agreed separately.
        </p>
        <h2>Optional spatial and camera features</h2>
        <p>
          Spatial interaction and hand tracking are experimental enhancements.
          Hardware, lighting and browser support affect reliability. Standard
          navigation remains available. You can stop the camera at any time; no
          essential service requires its use.
        </p>
        <h2>Consultation requests</h2>
        <p>
          A submission is not a contract or confirmation of project
          availability. A separate written agreement must define scope, fees,
          timelines, responsibilities, confidentiality and support. Only a
          successful server response from configured storage represents receipt
          by the website.
        </p>
        <h2>Responsible use</h2>
        <p>
          Do not submit unlawful material, attempt unauthorized access,
          overwhelm the service or include information you do not have
          permission to share. Do not submit sensitive personal or financial
          records through the discovery form.
        </p>
        <h2>Availability and third parties</h2>
        <p>
          The website may be updated or unavailable. Optional features depend on
          browser capabilities and third-party runtime/model delivery. The
          business owner must review any legally appropriate limitations and
          remedies before publication.
        </p>
        <h2>Content and ownership</h2>
        <p>
          Respect the ownership of original website materials and third-party
          software. Open-source dependencies retain their applicable licenses.
          Any client deliverable ownership must be set out in a separate
          engagement agreement.
        </p>
      </article>
    </>
  );
}
