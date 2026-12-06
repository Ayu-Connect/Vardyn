# Content updates

Edit `src/content/site.ts` for capability titles, services, descriptions, paths, problems, recommendation mappings, industries and process stages. `src/config/site.ts` holds the configurable production origin and verified contact/social values. Leave unknown values empty. Capability and problem IDs are stable keys shared with navigation, business discovery and the consultation form.

The current website has 17 commercial/legal routes. Its original master brief is retained, with later owner instructions taking precedence over superseded requirements.

Editorial pages are server components in `src/app`. Insights are original notes anchored within `/insights`. Work examples are concepts: never relabel them as client work without verifiable evidence. Do not invent logos, case studies, team biographies, addresses or measured outcomes.

Simulation weights and explanatory copy are in `src/features/business/model.ts` and the simulator's expandable assumptions. Keep implementation and displayed assumptions aligned. Financial demonstration records are fixed fictional values in `src/components/business-demos.tsx`; labels must continue to identify them as illustrative. The invoice example requires human review before its simulated recording.

`src/components/brand-core.tsx` exports the static SVG `BrandCore` illustration. Preserve its architectural identity when updating the artwork. Design tokens and responsive layouts are in `src/app/globals.css`, with feature styles colocated. Licensed font files in `public/fonts` are loaded through `next/font/local`; provenance and licenses are retained there. Original SVG and CSS visuals do not require an external stock-image license. Dependency licenses still apply.

Use `hideIntro` on business/Aegis demonstrations when a dedicated page already supplies the visible section introduction. After content or layout changes, run relevant checks and inspect affected desktop and mobile sections. Record only verification that was actually performed.