# Architecture

Next.js App Router / React / strict TypeScript, npm lockfile. Server components render commercial copy, metadata and routes. Client islands own navigation, discovery, demonstrations, lead form and lazy-loaded spatial modules.

Shared interfaces: src/content/site.ts exports capabilities ({id,verb,title,short,description,services,path}), problems ({id,label,capabilities}) and industry content. Feature modules are independently mounted React exports with no dependency on route internals.

- src/components/business-demos.tsx: Discovery, TransformationSimulator, ArchitectureDiagram, BusinessDemos, AegisDemo; own accompanying business-demos.css and deterministic logic/tests.
- src/components/spatial/: CoreVisual (hero), SpatialExperience (full route), gesture engine and input state tests; own spatial.css. Lazy import WebGL and MediaPipe only on demand.
- src/components/forms/discovery-form.tsx exports DiscoveryForm. src/app/api/leads/route.ts validates and persists using server-only credentials; Supabase migration enforces RLS and durable production rate controls.
- Root integration owns content, shell, pages, globals and test harness. Components accept standalone mounting; tests import pure logic where possible.

No browser tracking. No webcam uploads. Contact PII is submitted only after consent and never logged. Demo submission is explicit development-only and nonpersistent. Production domain and verified contacts live in configuration.
