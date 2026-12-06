import Link from "next/link";
import { capabilities } from "@/content/site";
import { PageIntro, Conversion } from "@/components/site-shell";
import { CapabilityExplorer } from "@/components/capability-explorer";
export const metadata = {
  title: "Capabilities",
  description:
    "Six connected capabilities: digital engineering, AI, growth, operations, cloud and financial intelligence.",
  alternates: { canonical: "/capabilities" },
};
export default function CapabilitiesPage() {
  return (
    <>
      <PageIntro
        eyebrow="THE VARDYN ECOSYSTEM"
        title="Different disciplines. One connected vision."
      >
        <p>
          Build a product. Connect the operations behind it. Reach the people
          who need it. We bring the capabilities together around the challenge.
        </p>
      </PageIntro>
      <section className="section container">
        <CapabilityExplorer />
      </section>
      <section className="section container">
        <ul className="service-index">
          {capabilities.map((c, i) => (
            <li key={c.id}>
              <span className="mono">0{i + 1}</span>
              <div>
                <span className="eyebrow">{c.verb}</span>
                <h2>{c.title}</h2>
                <p>{c.description}</p>
              </div>
              <div className="service-detail">
                <p>{c.challenge}</p>
                <Link className="text-link" href={c.path}>
                  Explore {c.title}
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </section>
      <Conversion />
    </>
  );
}
