import Link from "next/link";
import { industries } from "@/content/site";
import { PageIntro, Conversion } from "@/components/site-shell";
export const metadata = {
  title: "Industries",
  description:
    "Connected technology architectures for manufacturing, B2B services, retail and technology businesses.",
  alternates: { canonical: "/industries" },
};
export default function Industries() {
  return (
    <>
      <PageIntro
        eyebrow="BUSINESS CONTEXT / TECHNOLOGY RESPONSE"
        title="Built for businesses in motion."
      >
        <p>
          Different industries. Different constraints. The same belief that
          systems should work together. These are potential solution patterns,
          not claims of client experience.
        </p>
      </PageIntro>
      <div className="container">
        {industries.map((i, n) => (
          <section className="industry-detail" id={i.slug} key={i.slug}>
            <div>
              <span className="eyebrow">
                0{n + 1} / {i.name.toUpperCase()}
              </span>
              <h2>{i.label}</h2>
              <div className="tag-list">
                {i.capabilities.map((c) => (
                  <span key={c}>{c}</span>
                ))}
              </div>
            </div>
            <div>
              <h3>The business challenge</h3>
              <p>{i.challenge}</p>
              <h3>A possible connected architecture</h3>
              <p>{i.solution}</p>
              <h3>Make it tangible</h3>
              <p>
                Explore the {i.demo.toLowerCase()} to see how the components
                might work together. All demonstration data is fictional.
              </p>
              <div className="hero-actions">
                <Link href={i.href} className="text-link">
                  Open the demonstration
                </Link>
                <Link href="/contact" className="text-link">
                  Discuss your industry
                </Link>
              </div>
            </div>
          </section>
        ))}
      </div>
      <Conversion />
    </>
  );
}
