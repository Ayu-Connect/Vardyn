import { PageIntro } from "@/components/site-shell";
import { DiscoveryForm } from "@/components/forms/discovery-form";
import { Suspense } from "react";
export const metadata = {
  title: "Start a Conversation",
  description:
    "Tell us about your business challenges. Explore relevant Vardyn capabilities and prepare your project brief.",
  alternates: { canonical: "/contact" },
};
export default function Contact() {
  return (
    <>
      <PageIntro
        eyebrow="A CONVERSATION ABOUT WHAT’S NEXT"
        title="Every connected business starts with a question."
      >
        <p>
          Tell us where you are today and where you want to go. A short
          discovery process helps connect the right capabilities to your
          challenge.
        </p>
      </PageIntro>
      <div className="container contact-layout">
        <aside className="contact-aside">
          <span className="eyebrow">YOUR BUSINESS. YOUR NEXT CHAPTER.</span>
          <h2>Context before solutions.</h2>
          <p>
            Share only the information you&apos;re comfortable providing. Please
            leave out passwords, financial account numbers and sensitive
            documents.
          </p>
          <p>
            Your brief will include a rule-based capability recommendation. It
            is a starting point for a conversation, not a project commitment.
          </p>
        </aside>
        <Suspense fallback={<p>Preparing the discovery form…</p>}>
          <DiscoveryForm />
        </Suspense>
      </div>
    </>
  );
}
