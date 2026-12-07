---
name: Ricky Choi Portfolio
description: A Korean Android developer portfolio with image-led project presentation and readable technical detail.
colors:
  paper: "#ffffff"
  paper-2: "#f9fafb"
  ink: "#191f28"
  ink-2: "#4e5968"
  muted: "#66717f"
  accent: "#1b64da"
  rule: "#e5e8eb"
  vuddy-cover: "#faf1f4"
  ai-cover: "#edf3fa"
  momentica-cover: "#f6f1e9"
  screen-shadow: "rgb(12 20 26 / 15%)"
typography:
  hero-name:
    fontSize: "clamp(4.5rem, 7.3vw, 6.5rem)"
    fontWeight: 600
    lineHeight: 1.12
  hero-role:
    fontSize: "clamp(1.5rem, 2.4vw, 2rem)"
  hero-lead:
    fontSize: "1.125rem"
    fontWeight: 500
    lineHeight: 1.75
  section-heading:
    fontSize: "clamp(2rem, 3.5vw, 3rem)"
  featured-title:
    fontSize: "clamp(1.375rem, 2vw, 1.75rem)"
  mobile-title:
    fontSize: "1.375rem"
  context:
    fontSize: "1rem"
  project-message:
    fontSize: "1.25rem"
    fontWeight: 500
    lineHeight: 1.65
  disclosure:
    fontSize: "0.875rem"
  metadata:
    fontSize: "0.8125rem"
  technology:
    fontSize: "0.75rem"
  project-title:
    fontFamily: "Noto Sans KR, Apple SD Gothic Neo, Malgun Gothic, system-ui, sans-serif"
    fontSize: "clamp(1.375rem, 2vw, 1.75rem)"
    fontWeight: 600
    lineHeight: 1.5
    letterSpacing: "-0.025em"
  project-body:
    fontFamily: "Noto Sans KR, Apple SD Gothic Neo, Malgun Gothic, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.8
rounded:
  project-cover: "24px"
  mobile-project-cover: "16px"
  project-screen: "8px"
---

# Portfolio design reference

This records the local revision prepared on 2026-10-13. Visual acceptance and deployment are separate steps. Preserve the selected introduction and factual contribution scope. Earlier studies do not authorize additional redesign. [Content](docs/portfolio/content.md) owns wording and disclosure, and [structure](docs/portfolio/structure.md) owns component organization. Local verification does not establish a public deployment.

## Project presentation

All projects use the full 1120px reading width. A sticky project name stays below the fixed site header. The desktop overview pairs a 280px introduction column containing metadata, the 20px main message and store link with the product stage in the remaining width, using a 48px gap. The stage is 480px high with 24px padding, 24px corners, 24px screen gaps and images bounded to 192px. The established rose, blue and ivory surfaces remain behind approved images.

Technical contributions follow as continuous full-width rows, each with a 280px feature-title column and a flexible description column separated by 48px. Rows have 32px vertical padding and a 1px gray top rule. Feature headings use 20px semibold ink type; bullet text retains 16px type, 1.8 leading, 12px parent gaps and 6px nested spacing. Body lists are bounded to 74ch. Technologies and the native disclosure align with the description column. This supports both two- and three-feature projects without an unpaired grid slot. At 1023px, the overview stacks, the stage returns to 420px and feature-title columns narrow to 200px. At 760px, feature titles move above their descriptions with 12px gaps and 24px row padding. Mobile stages grow with intrinsic content while retaining the 1.1-based minimum height and at least 24px top/bottom space.

All essential contributions are visible without interaction. The native disclosure uses `개발 내용 더 보기` when closed and `개발 내용 접기` when open, without parenthetical previews. Its plus/minus icon sits 8px beside the label within a content-sized control with a 44px minimum height. It supplies mechanisms and secondary cases as bullets, with an 800px reading measure. Repeated main summaries are removed from the disclosure. The image-component and Custom Lint contribution is excluded from the current public selection following the user's October 23 review. The user excluded single-file PNG compression from the selected achievements. Unconfirmed historical productivity percentages are not used.

The shared reading width remains 1120px with 32px gutters, reduced to 24px on mobile. All eight approved product screens retain their aspect ratio and masking and are visible without expanding details. Images remain bounded within their covers and link to the shipped originals.

Project covers enter once as a unit when scrolled into view; their individual screenshots stay static. Linked-image hover uses a thin blue outline without moving the image or enlarging its shadow. Text controls respond through color. Large section headings reveal through a short vertical mask, while project introductions rise before their product covers. Videos, if supplied in project data, require user playback.

## Shared visual language

White and cool gray surfaces, dark Korean typography and blue interactive feedback come from [tokens.css](tokens.css). Blue identifies navigation, actions and keyboard focus. Case headings use ink; supported results are emphasized within the bullets. Product-cover surfaces are local colors chosen around the existing approved screens, rather than new site-wide semantic colors.

The site self-hosts Noto Sans KR weights 400, 500 and 600. The established type family remains in use across display, body and controls. Shared tokens own 96px major section spacing (64px on mobile), 48px heading-to-content spacing (24px on mobile), 48px shared desktop column gaps, the 32–48px section-heading scale, the 22–28px case-heading scale, 16px body text with 1.8 leading and 16px panel radii. Metadata and technology lists intentionally remain smaller than prose. Career and all project bodies use a white reading canvas. AI tooling uses a barely tinted blue-white surface. Compact closing sections use typography and generous spacing without extra major-section rules. Text groups remain open without card enclosures. Colored project covers remain behind the actual product screens.

Links use restrained color feedback; Career titles and profile links underline on hover. Service and footer links underline on hover. The site uses native page scrolling, visible 3px keyboard focus, themed selection and scrollbars. The fixed header is 72px on desktop and 64px on compact layouts. Its AI link goes directly to the tools section. Section anchor offsets account for their own padding so titles clear the header without duplicated blank space.

## Other current sections

The hero uses a large name and blue role in the left column, followed by the current introduction at a 475px reading width. Its positioning paragraph uses 18px medium type with balanced wrapping; Android and AI/automation experience use separate 16px paragraphs, with 16px gaps and an extra 8px after the lead. The identity-to-copy gap is 24px, followed by the project/profile links. The right column presents the approved Momentica, Vuddy chat and masked AI chat images, retaining aspect ratios and adding no simulated device chrome. The product stage uses open white space, neutral layered screen shadows and a soft floor shadow. It has no colored backdrop or outer ring. Screens fan out once over 1.3 seconds, following the 900ms identity entrance with short staggered delays. Fine-pointer movement tilts the parent stage with damped interpolation and no component re-renders. The frame loop ends when the stage settles. Reduced-motion preferences disable the entrance, tilt and moving hover feedback. At 900px and below, the complete introduction and project/profile links precede the stage, matching DOM and keyboard order. Screen sizes reduce at 480px and 350px. The lead preserves the user's positioning sentence, followed by separate Android and AI/automation paragraphs. Long project titles and main messages use balanced wrapping; body copy uses pretty wrapping with Korean word boundaries retained. Other sections retain their existing presentation. In the PDF, the name is 24pt, the role 9.5pt and the profile links 9pt; the isolated website/date row is replaced by a compact Portfolio link.

Career starts with a 32px employer name, a quiet affiliation and company description. Role and tenure align to the right on desktop and stack below the company on mobile. A stronger rule separates employment identity from three open project rows. Desktop rows use a 240px identity column and a flexible contribution column. Vuddy leads with a 24px blue linked title; other row titles use 22px, and the two nested AI projects use 18px. The AI projects are consecutive full-width rows; each heading and date shares a wrapping row, with the responsibility statement below. Dates use 13px muted text and contributions retain 16px body text. All Career contributions use bullet lists, including Momentica; selected technical emphasis and contribution boundaries remain. At 1023px, the identity column narrows to 200px. At 600px, all rows stack; an inset vertical rule identifies the AI projects as children of the TF group. Company information stays in normal document flow. No new panels or icons are introduced. Career identity and chapter groups use the shared one-time content entrance.

Development tools start directly with the section heading and representative case. On desktop, the QA case pairs its title and contribution bullets with the capture using the same 0.8fr/1.2fr columns and shared gap as the network debugging tool. The QA procedure disclosure occupies a separate full-width row and retains a 760px expanded reading measure. At 1023px and below, the introduction, image and disclosure stack with 24px gaps. Notion MCP and worktree appear in the procedure disclosure, without a separate keyword line or duplicate process inventory. Its native disclosure uses a plain text control with a plus/minus state icon. Planning/token work and role-based review use consecutive title/body rows with 280px title columns on desktop and 200px columns up to 1023px. At 760px, titles stack above their descriptions. Planning work separates context from implementation bullets. Longer QA stages separate validation and deployment checks with nested bullets; short stages retain prose. The review bullet list owns the handoff configuration without a duplicate introductory paragraph. The Android network debugging tool pairs a narrower description with a wider capture on desktop and stacks up to 1023px. Values belong to `HowIWork.module.css`.

Side projects and activities use compact rows with a name, period and product summary, stacking below 720px. Open source retains two columns. Implementation bullet lists are omitted from the compact rows. Their headings and body text follow the shared scale. The user removed the closing Interests and Contact sections on 2026-10-14. Activities now lead directly to the footer; public profile destinations remain in the hero.

## Sources and maintenance

Runtime values live in [Projects](src/components/Projects.module.css), [ProjectScene](src/components/ProjectScene.module.css), [shared styles](src/styles/global.css) and the owning component modules. The earlier technical-case components and data have been removed. Source files own the current implementation.

Run `npm run check` and inspect actual desktop/mobile views, including 320px, after relevant changes. Passing checks does not establish visual acceptance or a public deployment.

## Spacing and icons, 2026-10-13

The header uses the name as its wordmark without a separate decorative Android symbol. Shared `Icon.tsx` supplies 18px GitHub, LinkedIn and disclosure icons, with a 20px mobile menu icon. Text controls use a minimum 44px target. Native disclosures show a plus when closed and a minus when open. Major-section, heading-to-content and column spacing use shared tokens. The approved introduction, contribution scope and ten images remain intact.

The introduction-to-Career gap is 48px on desktop and 40px on narrow mobile layouts. In PDF output, use 10pt from identity to introduction, 6pt between introduction paragraphs and 16pt before Career. Keep the document continuous: do not bind a project header to its complete image block when that moves the next section out of available page space.

## Section motion

The user requested section and project entrances inspired by Toss on 2026-10-23. Keep the approved copy, images and native scrolling. Section spacing and grouping follow the later boundary revision below. Large section headings use a 560ms mask/14px rise, project introductions a 640ms/28px rise, and product covers a 760ms/40px rise with a restrained 0.985 scale. Mobile reduces project/media travel to 20px/28px. Other meaningful content groups use a 520ms/20px entrance; individual technical bullets stay static. All use the existing ease-out curve, with no repeated exits, parallax or scroll locking.

`attachSectionMotion` observes only initially offscreen marked elements, reveals each once 24px inside the viewport, then unobserves it. Above-fold and restored-scroll content stays visible. One observer serves the page, without a scroll listener or permanent animation frame loop. Keyboard focus, a reduced-motion preference change and cleanup reveal pending content immediately. Without JavaScript, IntersectionObserver or a motion preference allowing animation, content is visible by default. Printing always shows all content. Runtime values live in `sectionMotion.ts` and `sectionMotion.css`.


## Persistent section boundaries, 2026-10-23

The user found section classification unclear after watching the motion preview. Major headings now use 32–48px type, distinct from 24–32px project names and 18–20px feature headings. Each project includes its introduction, cover, contribution cases and disclosure in one article. The later color revision below returns Career and project bodies to white and concentrates color in the product stages. Project starts have 64px padding on desktop and 40px on mobile, with 96px/64px closing space.

Project names are single semantic h3 headings placed before metadata and introduction. CSS sticky keeps only that name below the fixed navigation while its article is read. Metadata and introduction scroll normally, including the long mobile AI title. At viewport heights of 540px or less, and in print, the title stays in normal flow. Anchor offsets account for project and Career padding. No duplicate titles, section numbers, new claims or dependencies are introduced. Side projects, open source and activities retain their own large headings and shared section spacing.


## Product-centered palette, 2026-10-23

The user requested closer aesthetic judgement using Toss as a reference. The actual Toss asset section was inspected: a white canvas, large ink heading, ample space and a dominant product screen. The portfolio preserves its own approved images and reading structure while using that restrained relationship. Repeated gray section stripes and extra major-section rules are removed. White owns Career, project introductions and technical reading; only the tools area uses #f7f9fc.

Product-stage tokens own a soft rose (#faf1f4) for Vuddy, pale blue (#edf3fa) for the masked AI app and warm ivory (#f6f1e9) for Momentica. These are presentation surfaces, not claims about official product brand colors. Blue remains the action/focus color. Body text is never placed on the product-stage colors. The product-stage dimensions now follow the October 26 overview layout described above. At 1023px stages return to 420px with bounded images; mobile keeps a 1.1-based minimum stage height, 16px corners and native image ratios. The stage grows with its content so portrait images always retain at least 24px of space above and below. Sticky project names and the major/project/feature type hierarchy remain intact.


## Reading structure, 2026-10-26

The user requested a considered structure and layout after reducing Vuddy to three representative cases. The section order remains introduction, Career, Projects, AI tooling and compact activities. Within each project, the overview now connects product context and media on desktop, followed by aligned feature/description rows. Supporting AI-tool practices use the same left-title reading axis. Current component CSS owns the breakpoint behavior. Copy, selected achievements, media, palette, sticky names and one-time entrances retain their selected behavior.
