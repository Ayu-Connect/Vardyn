# Business interaction modules

Mount the named exports from `src/components/business-demos.tsx` directly: each owns a semantic section, heading, responsive width and spacing. Do not duplicate its heading/container in a route wrapper. Its CSS is imported by the component module. `BusinessDemos` and `AegisDemo` accept optional `heading` and `hideIntro` props; use `hideIntro` when a dedicated page already supplies the section introduction. The section retains its accessible region label.

- Discovery: multi-select needs, deterministic capability recommendations, service links and `/contact?needs=...`. Canonical needs IDs match the lead form: customers, manual, scale, tools, accounting, product, transformation. All service data, need labels and recommendation rules are imported from centralized content. Only supplemental explanation copy is feature-local.
- ArchitectureDiagram: nine selectable systems explain one source-to-destination handoff at a time. Animation is bounded, then replays only on interaction; reduced motion disables it.
- TransformationSimulator: six independent toggles, five transparent illustrative metrics, reset and exact weight documentation in the interface. Weights are educational assumptions, not measured outcomes or forecasts.
- BusinessDemos: local fictional CRM, supervised workflow, exception queue and capacity distribution. No messages, jobs or integrations execute. `/work#crm`, `#workflow`, `#operations`, `#platform` open matching previews. Aegis workspace is linked to its dedicated route.
- AegisDemo: fictional financial overview with chart data table, expense categories, invoice workflow and reconciliation exceptions. Sample extraction uses predefined data, not OCR. Recording requires an explicit human review checkbox, including resolution of the flagged duplicate-reference example. Nothing is sent to an accounting system.

## Verification evidence — 2026-12-04

Executed targeted ESLint with no remaining findings; full `npm run typecheck` passed. `npx vitest run src/features/business/model.test.ts`: one file, five tests passed. Tests cover recommendation deduplication and unknown inputs, all-capability transformation rules, simulation baseline and all 64 toggle combinations, and the required invoice approval gate.

Visual inspection and browser interaction checks are integration responsibilities and are not claimed by these unit results. Financial data is fictional; there is no accounting advice or financial outcome claim.
