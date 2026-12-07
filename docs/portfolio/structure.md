# Portfolio structure

This describes the current section and interaction structure. [Content](content.md) owns wording and disclosure, [design](../../DESIGN.md) owns visual values, and [performance](performance.md) owns prerendering and image delivery. `src/App.tsx` owns the section order.

## Section order and presentation

1. Introduction: a two-column hero pairs a large name and blue role with three approved product screenshots. The selected resume introduction stays as two continuous paragraphs below the identity, followed by project/profile links. On mobile, the product stage sits between the identity and introduction. Each screenshot links to its project. The PDF retains its existing compact identity and profile links.
2. Career: employer and affiliation above the project rows, with role and tenure aligned to the right on desktop. Vuddy leads with the blue linked title. Each row pairs project identity with contributions. Related AI model and Android app work share one group while retaining individual dates and smaller nested titles. Mobile stacks the rows and uses an inset rule to preserve the AI group relationship.
3. Projects: all three projects use full-width articles. Identity, main message and store links precede approved product screens. Named cases follow in an open two-column grid with one core feature heading and bullets for context, action and supported results. Headers and cases stack at 760px. Technologies and one native technical-detail disclosure close each project.
4. AI usage and development tools: AI-assisted QA ticket processing and its capture, a native procedure disclosure with validation and Hook checks, planning/design-token work, role-based AI review and the Android network debugging tool. Related descriptions use two columns where space permits and stack at 1023px.
5. Side projects: Duckie and its Compose design system.
6. Open source and activities: open columns and organization-based rows.
7. Footer: a back-to-top link. The user removed the closing Interests and Contact sections on 2026-10-14. Public profile links remain in the introduction.

The introduction follows the Summary in the user's selected Dreamus resume. Career summarizes roles and tenure, and Projects present representative responsibilities and supported outcomes, with technical depth in their disclosures. Keep reasoning and supported results without repeating generic summaries. Use bullets for project context, actions and results; reserve inline emphasis for short, meaningful outcome or constraint phrases. Keep the selected introduction as prose.

## Interaction and responsive behavior

Product and tool captures retain their aspect ratios and masking. The ten distinct product and tooling images are visible without opening disclosures and link to shipped originals; the hero reuses three of those product images. Lossless delivery variants preserve decoded pixels and use the original files as fallbacks. Videos, if supplied, require user playback. No generated decorative illustration, simulated device interface or technical diagram is used.

The header uses the name wordmark. Its mobile menu closes on selection, Escape, outside pointer input or focus leaving the header; Escape returns focus to the trigger. Native disclosures use a plus/minus icon. Career identity remains above its project rows in normal document flow.

Project cases use one title and selectively emphasized points. Disclosures use feature headings and bullet points for supplementary mechanisms; headings retain the project/group nesting. Shared tokens own section spacing, columns and typography. Text controls have a 44px minimum target. Reduced-motion styles remove the hero entrance, pointer tilt, transitions and smooth scrolling. The hero screens fan out once on entry. Pointer tilt runs only above 900px with a fine mouse pointer, hover support and no reduced-motion preference, and stops when settled. At 900px and below, the stage appears between identity and introduction; touch input never tilts it. Other sections have no viewport-triggered entrance.

## Ownership

| Subject | Source |
| --- | --- |
| Introduction and hero motion | `src/components/Hero.tsx`, `src/components/Hero.module.css`, `src/lib/heroMotion.ts` |
| Career | `src/data/experience.ts`, `src/components/Experience.tsx` |
| Projects | `src/data/projects.ts`, `src/components/Projects.tsx`, `src/components/ProjectScene.tsx` |
| AI workflows and tools | `src/components/HowIWork.tsx` |
| Side projects | `src/data/sideProjects.ts` |
| Open source | `src/data/projects.ts`, `src/components/MoreWork.tsx` |
| Activities | `src/data/activities.ts`, `src/components/Activities.tsx` |
| Public profile links and navigation | `src/data/profile.ts` |
| Shared icons | `src/components/Icon.tsx` |
| Navigation activation | `src/hooks/useActiveSection.ts`, `src/components/Header.tsx` |
| Lossless image delivery | `src/components/OptimizedImage.tsx`, `src/data/imageSources.json`, `scripts/optimize-images.mjs` |
| Prerendering and hydration | `vite.config.ts`, `src/prerender.tsx`, `src/main.tsx` |
| Visual values | `tokens.css`, `src/styles/`, component CSS modules |

## Verification

`npm run check` validates the selected introduction and asset approvals, font coverage, lossless-image integrity, frame/navigation regression tests, ESLint, TypeScript, the prerendered production build and its output contract. See [performance verification](performance.md#verification) for the behavioral comparisons. Documentation-only edits follow the narrower checks in [the index](README.md).

For relevant implementation changes, inspect the production preview on desktop and narrow mobile layouts, including 320px, direct project links, expanded disclosures, menu dismissal and Escape focus restoration. Performance changes compare text, links, image dimensions and page geometry against the prior release. Successful checks do not establish visual acceptance or public deployment. Keep local review artifacts outside the repository.
