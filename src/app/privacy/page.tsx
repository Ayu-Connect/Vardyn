import { PageIntro } from "@/components/site-shell";
export const metadata = {
  title: "Privacy",
  description:
    "Privacy draft describing consultation information, local camera processing and this website’s data handling.",
  alternates: { canonical: "/privacy" },
};
export default function Privacy() {
  return (
    <>
      <PageIntro
        eyebrow="LEGAL / PRIVACY DRAFT"
        title="Your information, handled deliberately."
      >
        <p>
          This draft describes the features implemented on this website. It
          requires business-owner and legal review before production use.
        </p>
      </PageIntro>
      <article className="container legal">
        <div className="legal-callout">
          Owner review required: confirm controller details, applicable
          jurisdiction, retention period, lawful basis, rights process and
          approved providers. No verified privacy contact has been supplied.
        </div>
        <h2>Consultation information</h2>
        <p>
          The discovery form collects business needs, industry, business size,
          existing systems and challenges, project stage, budget, timeline and
          contact information. Submission requires consent. Do not include
          sensitive financial details or passwords.
        </p>
        <p>
          When configured, submissions are stored in the business&apos;s
          Supabase database through a server-side endpoint. Without valid
          storage configuration, production submissions fail clearly; the
          website does not claim they were received.
        </p>
        <h2>Local draft selections</h2>
        <p>
          The form can retain nonpersonal selections in session storage for the
          current browser session. Contact information and free-text challenges
          are not included in that local draft. Clearing browser session storage
          removes it.
        </p>
        <h2>Camera and gesture mode</h2>
        <p>
          Camera access is optional and requires explicit permission. MediaPipe
          processes video frames on your device for hand landmark detection.
          This implementation does not record, upload or retain camera frames.
          It stops media tracks when gesture mode is disabled or its component
          is removed.
        </p>
        <p>
          Activating gesture mode downloads runtime and model assets from
          jsDelivr and Google Cloud Storage. These providers receive standard
          network request information such as your IP address. Browser
          permissions can be revoked in browser settings.
        </p>
        <h2>Security and abuse controls</h2>
        <p>
          The lead endpoint validates inputs, checks the request origin and uses
          spam controls. A keyed hash of an email address is used for a
          short-lived database rate-limit bucket when production storage is
          configured. Submitted contact data is not written to application logs
          by this implementation.
        </p>
        <h2>Analytics and cookies</h2>
        <p>
          No advertising trackers, analytics service, audio recording or
          marketing cookies are implemented. Hosting providers may process
          ordinary server logs under their own settings; the owner must review
          those settings before launch.
        </p>
        <h2>Retention and rights</h2>
        <p>
          The business owner must define retention, deletion and access-request
          procedures before accepting live submissions. No automatic retention
          schedule is represented as configured. Where applicable, you may have
          rights to access, correct or delete your information.
        </p>
        <h2>Development demonstrations</h2>
        <p>
          An explicitly enabled development-only form demonstration does not
          persist or send a lead. Financial dashboards and business simulations
          use fictional data and are unrelated to your actual financial
          accounts.
        </p>
      </article>
    </>
  );
}
