import Link from "next/link";
import { capabilities } from "@/content/site";
import { PageIntro, Conversion } from "@/components/site-shell";
import { AegisDemo } from "@/components/business-demos";
export const metadata = {
  title: "Aegis AI — Financial Operations",
  description:
    "AI-enabled accounting, expense management and financial operations with human oversight. A Vardyn Labs brand.",
  alternates: { canonical: "/aegis-ai" },
};
export default function Aegis() {
  const c = capabilities[5];
  return (
    <div className="aegis-page">
      <PageIntro
        eyebrow="AEGIS AI — A VARDYN LABS BRAND"
        title="Clarity in every transaction."
      >
        <p>
          Intelligent accounting. Human expertise. Greater financial visibility.
          AI-enabled outsourced accounting and financial operations designed
          around the people who rely on them.
        </p>
        <Link className="button" href="/contact?needs=accounting">
          Discuss financial operations
        </Link>
      </PageIntro>
      <section className="section container editorial-grid">
        <h2>A clearer financial picture.</h2>
        <div>
          <p>
            Bring documents, expenses and financial reporting into a more
            organized workflow. AI can assist with classification and exception
            identification; people provide review and accountability.
          </p>
          <p>
            Aegis AI is a specialized financial operations brand under Vardyn
            Labs. Engagement scope, review responsibilities and appropriate
            professional support must be agreed for each business. No guaranteed
            compliance, autonomous accounting or error-free outcomes are
            promised.
          </p>
        </div>
      </section>
      <section className="section container" id="demo">
        <div className="section-heading">
          <span className="eyebrow">
            INTERACTIVE PROTOTYPE / FICTIONAL DATA
          </span>
          <h2>
            Financial intelligence.
            <br />
            Human oversight.
          </h2>
          <p>
            Switch views and process a sample invoice. This local simulation has
            no live financial connections and does not run an accounting AI
            model.
          </p>
        </div>
        <AegisDemo hideIntro />
      </section>
      <section className="section container">
        <div className="section-heading">
          <span className="eyebrow">FINANCE, CONNECTED</span>
          <h2>
            Support for the
            <br />
            everyday essentials.
          </h2>
        </div>
        <ul className="service-list">
          {c.services.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      </section>
      <Conversion aegis />
    </div>
  );
}
