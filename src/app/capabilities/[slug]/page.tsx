import { notFound } from "next/navigation";
import Link from "next/link";
import { capabilities } from "@/content/site";
import { PageIntro, Conversion } from "@/components/site-shell";
import {
  ArchitectureDiagram,
  BusinessDemos,
} from "@/components/business-demos";
export function generateStaticParams() {
  return capabilities
    .filter((c) => c.id !== "aegis-ai")
    .map((c) => ({ slug: c.id }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const c = capabilities.find((c) => c.id === slug);
  return {
    title: c?.title ?? "Capability",
    description: c?.description,
    alternates: { canonical: `/capabilities/${slug}` },
  };
}
export default async function CapabilityPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const c = capabilities.find((c) => c.id === slug && c.id !== "aegis-ai");
  if (!c) notFound();
  return (
    <>
      <PageIntro
        eyebrow={`CAPABILITIES / ${c.verb.toUpperCase()}`}
        title={c.title}
      >
        <p>
          {c.description} {c.challenge}
        </p>
        <Link
          href={`/contact?needs=${c.id === "engineering" ? "product" : c.id === "intelligence" ? "manual" : c.id === "growth" ? "customers" : c.id === "operations" ? "tools" : "scale"}`}
          className="button"
        >
          Discuss your challenge
        </Link>
      </PageIntro>
      <section className="section container editorial-grid">
        <h2>Purpose before platform.</h2>
        <div>
          <p>{c.outcome}</p>
          <p>
            We begin with your existing systems and the people who use them.
            Then we define the smallest useful increment, verify it in context
            and build the connections that make it valuable.
          </p>
          <p className="architecture-copy">{c.architecture}</p>
        </div>
      </section>
      <section className="section section-surface">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">WHAT WE CAN BUILD TOGETHER</span>
            <h2>
              The capability,
              <br />
              in practice.
            </h2>
          </div>
          <ul className="service-list">
            {c.services.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
      </section>
      <section className="section container">
        <div className="section-heading">
          <span className="eyebrow">PART OF A BIGGER PICTURE</span>
          <h2>Designed to connect.</h2>
          <p>
            A standalone tool solves one problem. A connected architecture lets
            teams share context and act on the same information.
          </p>
        </div>
        <ArchitectureDiagram />
      </section>
      <section className="section section-surface">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">CONCEPT DEMONSTRATIONS</span>
            <h2>Explore the thinking.</h2>
            <p>
              Original interactive prototypes, using illustrative data. These
              are not client case studies or live commercial systems.
            </p>
          </div>
          <BusinessDemos hideIntro />
        </div>
      </section>
      <Conversion />
    </>
  );
}
