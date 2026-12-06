# QA acceptance checklist

- [x] lint / strict TypeScript /34 unit tests / production build
- [x] all18 routes, internal links, metadata, sitemap, robots and OG image
- [x] desktop mega menu, mobile menu, Escape/focus/keyboard controls
- [x] capability selection, discovery recommendations and documented simulator assumptions
- [x] Aegis views, invoice anomaly and mandatory human review
- [x] seven form steps, back/review/validation, mocked503/network/201, real missing-config503
- [x] API invalid input, strict origin, spam/rate-limit logic and safe failures tested; migration/RLS source reviewed
- [x] spatial mouse/keyboard controls and browser-synthetic touch events, select/rotate/zoom/reset/exit
- [x] camera opt-in/denial, synthetic tracking loss, mocked cancellation/late grant/unmount cleanup and fixed camera-off visibility
- [x] twelve synthetic gesture/input tests; physical camera evidence explicitly separate
- [x] reduced motion, no-WebGL alternative, no essential gesture dependency and homepage intent loading
- [x] actual six-size screenshot review at1920×1080,1440×900,1280×720,768×1024,390×844,360×800
- [x] explicit page/console error, failed-request and overflow checks; focus checks; representative automated axe audit
- [x] actual local Lighthouse reports retained: final mobile90 / desktop100; A11y/BP/SEO100 in both
- [x] README, engineering instructions, trackers, environment/database/deployment/content/gesture guides, scorecard and limits

## Open owner/manual/deployment gates

- [ ] Physical webcam reliability, actual device touch, Safari/Firefox and manual screen-reader acceptance
- [ ] Owner-controlled live Supabase persistence, RLS/limiter execution and lead follow-up process
- [ ] Verified contacts, HTTPS domain, owner/legal review and retention/deletion settings
- [ ] Mobile LCP≤2.5s: final local result3.3s; further critical-path profiling required
- [ ] Field INP and deployed Core Web Vitals, trusted edge limits and operational monitoring

No public deployment was performed. Passing automated checks does not close these gates.
