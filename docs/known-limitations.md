# Remaining acceptance gates and limitations

## Owner and external configuration

- Configure the real HTTPS production domain and verified contact/social details; none were invented.
- Create the owner-controlled Supabase project and apply the migration. Supply server-only secrets and verify an owner-controlled lead in the actual database. No live persistence or email delivery has been verified. No notification service is implemented.
- Review privacy/terms drafts, controller details, jurisdiction, retention/deletion procedures and consent wording with the business owner before accepting live submissions.
- Configure deployment TLS, edge abuse controls, operational monitoring and a lead-review process. No public deployment or paid resource creation was performed.

## Demonstrations and browser acceptance

- The current site consists of 17 commercial/legal routes and an original static SVG brand Core. Business discovery, the transformation simulator, architecture exploration, concept previews and Aegis financial views remain interactive.
- Recommendations are rule-based, simulator weights are educational assumptions and financial records are fictional. Invoice extraction uses predefined sample fields. These demonstrations do not establish actual AI inference, live accounting integration, production workflow execution or client performance results.
- Chromium is the automated browser. Safari, Firefox, real phone/tablet behavior and assistive-technology testing remain manual acceptance work unless separately recorded as completed.
- Existing screenshots and test reports may predate the latest scope simplification. Keep their revision context and verify the current website before claiming they establish its acceptance.

## Performance and security scope

- Lighthouse is a local lab measurement affected by machine load, cold startup and simulated throttling. It does not establish real-user Core Web Vitals. INP needs field measurement and is not inferred from TBT. See `QA_REPORT.md` for actual runs and targets that remain open. Removing dependencies or simplifying artwork does not itself establish a new score.
- Supabase RLS and limiter SQL are supplied and reviewed in source but cannot be verified against an unavailable database. An email-only limiter does not prevent rotating-address abuse; trusted deployment edge limits are still required.
- Production CSP retains inline framework scripts. A deployment-compatible nonce policy can tighten this. External model hosts and production script evaluation permissions are unnecessary for the current site. No privileged keys enter client code.
- The prior installation recorded an ESLint 9 end-of-support warning. Toolchain maintenance remains a follow-up unless a later dependency update explicitly resolves it. Historical audit results are not promises of future vulnerability absence.