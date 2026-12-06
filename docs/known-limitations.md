# Remaining acceptance gates and limitations

## Owner and external configuration

- Configure the real HTTPS production domain and verified contact/social details; none were invented.
- Create the owner-controlled Supabase project and apply the migration. Supply server-only secrets and verify an owner-controlled lead in the actual database. No live persistence or email delivery has been verified. No notification service is implemented.
- Review privacy/terms drafts, controller details, jurisdiction, retention/deletion procedure and consent wording with the business owner before accepting live submissions.
- Configure deployment TLS, edge abuse controls, operational monitoring and a lead-review process. No public deployment or paid resource creation was performed.

## Gesture and device acceptance

- Actual MediaPipe tracking is implemented. Synthetic landmarks and mocked browser media objects verify logic and lifecycle; they cannot establish physical tracking reliability. Webcam testing with both hands, varied lighting and repeated start/stop remains required.
- Touch-adapter tests dispatch browser-synthetic events; real phone/tablet gestures still need device checks. Chromium is the automated browser; Safari/Firefox and assistive-technology testing remain manual acceptance work.
- Open-palm navigation is a thresholded swipe, rather than continuous palm panning. Calibration requires 20 steady open-palm frames, without personalized reach-area calibration. Pinch sensitivity is adjustable.
- Inference runs on the main thread, throttled to approximately 15 attempts per second; this is a configured ceiling, not a measured device FPS claim. Tracking loss pauses actions. In-flight MediaPipe model initialization cannot be aborted, but stale models close and camera tracks stop on cancellation/unmount.
- Six capability contexts and geometric nodes share one architectural scene; they are not six independently modeled virtual worlds. Conventional controls work with the static fallback.
- The conventional homepage keeps its original vector Core on mobile/tablet, coarse-pointer and reduced-motion devices. Desktop 3D is a progressive enhancement. The dedicated experience explicitly loads its interactive scene on supported devices.

## Performance and security scope

- Lighthouse is a local lab measurement, affected by machine load, cold startup and simulated throttling. It does not establish real-user Core Web Vitals. INP needs field measurement and is not inferred from TBT. See QA_REPORT.md for actual runs and targets that remain open.
- Supabase RLS and limiter SQL are supplied and reviewed in source but cannot be verified against an unavailable database. An email-only limiter does not prevent rotating-address abuse; trusted deployment edge limits are still required.
- CSP currently permits inline framework scripts and eval needed by the optional vision runtime. A deployment-specific nonce/self-hosting policy can tighten it. No privileged keys enter client code.
- ESLint 9 emitted an end-of-support warning during installation. Its locked configuration passes checks; upgrading the lint toolchain is a maintenance follow-up. The recorded audit result is not a promise of future vulnerability absence.
