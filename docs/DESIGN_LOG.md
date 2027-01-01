## 2026-12-30 — Homepage final art-direction pass

- What we do: wider text column, balanced heading measure, tighter grid; orb scale tweak. Partner model: navy/red CTA + tab icons; journey stage timer with white/navy active cards; outcomes navy–red strokes; subdued hills on shift/CTA.

## 2026-12-30 — Homepage brand refinement (HeroFlock + home-new)

- Unified palette (`#101A38`, `#B51F3B`, `#F8FAFC`, slate headings/body) via `globals.css` + targeted `home-new.css` / `HeroFlock.module.css` overrides; shift/closing navy gradients, hills edge without teal stripe.
- Hero float panels glass-blur; problem illustration accents; journey white cards + red indicators with navy hover/active; outcomes navy type; capability rose surfaces unchanged in layout.

## 2026-12-30 — About quantal particle hero (v2 reference)

- Replaced simplified morph canvas with full Quantal reference: spring physics, hover repulsion, shapes **torus / screen / diamond / ribbon**, geometry dock + auto-cycle; theme tokens in `globals.css` + particle swatches on `.about-quantal-hero`.
- Copy unchanged in `aboutQuantalHero.ts`; internal CTAs use React Router `Link`.

## 2026-12-29 — About hero: centered copy over gems panel

- `about-cyera-fold` three-layer grid: panel bg → gems overlay → hero copy; nav breathing room; navy type + light text-shadow on lavender (no scrim).
- `AboutFloatingGemsBand foldLayout`: gems split for z-order; drop-shadow on crystals; pause bottom-right; gradient/landscape unchanged.
- Fold panel height ≈ viewport minus nav; hero type scaled down (title ≤48px, lead ≤17px) so scene reads larger than copy.

## 2026-12-23 — Services index flow diagram

- **`ServicesFlowSection`** above catalog cards (`/services`, ≥768px): navy `#111b36`, 8 linked service boxes, canvas neural core, SVG pulses in (blue) / out (red), reduced-motion still; `services-flow.css`, `servicesFlow.ts`.
- Flow nodes use **Lucide service icons** (`catalogIcons`) with `aria-label` / tooltip; core keeps “Generative & agentic AI” text.

## 2026-12-23 — Home hero Idea 1: chaos → intelligence (active)

- SVG **`HeroChaosIntelligence`**: inbound chaos particles (right) → **canvas neural sphere** + 8 **service icon** nodes (Lucide, linked) with blue in / red out pulses (`heroServicesFlow.ts`, reuses `servicesFlowSphere`); core label Generative & agentic AI; mobile lite = 2+2 icons; reduced motion = still hub.
- Canvas `HeroAnimation` experiment reverted; previous SVG chaos flow restored on `/`.

## 2026-12-23 — Home hero neural brain (superseded)

- Side-profile dot brain; replaced by chaos→intelligence flow above.

## 2026-12-23 — Home hero Option 5: deep layer stack (superseded)

- Five isometric glass layers; replaced by neural brain above.

## 2026-12-23 — Home hero closed-loop scenic illustration

- Default `/` hero: full-bleed SVG scenic (`viewBox="0 0 1440 720"`) — navy sky, three slate ridges, Operations / Customer Experience / Core Systems spires, orbital intelligence core, upward capture paths, downward action cones, ground network.
- Copy stays left: headline, subcopy, Talk to our experts / Explore our services. White navbar unchanged.
- Motion is CSS-only (orbital counter-rotation, data pulses, action beams, ground sync, pointer `--mx`/`--my` parallax). `prefers-reduced-motion` freezes the scene.

## 2026-12-21 — Home landing hero (particle sphere)

- Default `/` hero: **45/55 two-column** fold — copy left (no overlap), visual **panel** right with dense canvas sphere (5.2k particles, glow, dual rings) and 2×3 **service chip grid** inside panel footer.
- `prefers-reduced-motion`: static sphere. Alternate heroes unchanged (`signal`, `video`, `turbine` backdrops).

## 2026-12-18 — Preloader and route transitions (animations branch, Stage 5)

- Session preloader (`SitePreloader`): brand + spectrum progress, slide-up exit; Skip / Esc; once per tab via sessionStorage.
- `PageTransition`: AnimatePresence cross-fade + vertical drift between routes; toggles via `motionFeatures.pageTransitions`.

## 2026-12-18 — Pointer interactions (animations branch, Stage 4)

- Magnetic `.zp-magnetic` CTAs, `.zp-tilt` catalog/about cards, footer underline draws (custom cursor disabled per art direction); forms use `data-no-cursor` where needed.

## 2026-12-18 — Scroll section reveals (animations branch, Stage 3)

- GSAP ScrollTrigger batch: `ScrollRevealGroup` / `ScrollRevealItem`, masked `ScrollRevealHeading` (`scroll-reveal.css`).
- Wired on catalog card grids, detail sections, related carousels, about pillars/who-we-are, software section title, global footer, `HomeNewClosing`.

## 2026-12-18 — Hero intros (animations branch, Stage 2)

- Shared GSAP hero system: `heroIntroTimeline`, `useHeroIntro`, `HeroIntroScope`, `HeroMaskLine`, `hero-intro.css`.
- Masked line reveals + illustration scale on load across catalog heroes, home hero (mobile + desktop), detail heroes, about, enterprise/legal, contact copy, careers, carevie, management team.

## 2026-12-18 — Motion foundation (animations branch, Stage 1)

- Added `src/animations/`: shared `motionConfig`, GSAP plugin bootstrap, Lenis + ScrollTrigger sync (desktop lg+, off for reduced motion / mobile), `RouteScrollSync` on navigate, unified `Reveal` (`preset: section | home`).
- `MainLayout` wrapped in `SmoothScroll`; merged duplicate Reveal implementations via re-exports.

## 2026-12-16 — Management Team page brand alignment

- Retired mint/teal page tokens; `--zp-navy`, crimson accents, `#E1E8F2` borders, `--zp-prose-*` body copy across profiles, vision, shift, chips, tagline lockup.
- Hero: `--zp-cta-ink-warm` copy card; neutral portraits panel; crimson frame borders.
- Statement band: `--zp-closing-gradient` with navy wash; blue/violet accents on counter and quotes.
- Shift “glow” card: `--zp-cta-ink`; bottom CTA band matches warm crimson panel + white primary button.

## 2026-12-16 — AI solution detail brand accent

- `--zp-heading-spectrum` (crimson-first, blue tail) + `.zp-spectrum-heading` with `width: fit-content`; `/home-new` `.hn-spectrum-heading` uses the same token. AI detail eyebrows use the gradient too.
- `/services/:slug` uses `accent="brand"` on overview label, section nav, **Related AI solutions**, **Key capabilities** (headings + capability cards).
- `/industries/:slug` uses the same `accent="brand"` as AI solution detail: overview industry label, section titles, carousel, How AI helps cards, services panel + CTAs.
- `/ai-solutions/:slug` uses `accent="brand"`: section titles (spectrum gradient), sub-labels/icons, step indices, carousel pager, section nav active, and services panel tabs/numbered list.
- `--zp-brand-btn-gradient` + `.zp-brand-btn`: services panel **Discuss with Zeldapro** on industry + AI detail (brand accent); **View service detail** = spectrum outline pill.

## 2026-12-15 — Management Team page

- Mobile pass (phones ≤767px): header logo capped so the menu stays visible; phone CTAs share height, radius, and inline icon. Tablet/desktop button chrome unchanged. Vite `server.host: true` for LAN testing.

## 2026-12-14 — Hero glass towers

- Replaced three green faceted “tree” towers with `GlassTowers` (navy glass faces, seeded windows, crimson beacons); dashed flows terminate on beacons; mid hill still masks bases.

## 2026-12-12 — Home hero “The Spotlight” (smart-focus pass)

- Perspective process grid + indigo/violet sky inside `HeroSpotlight`; hills and landscape chrome removed from `HeroIllustration`.
- GSAP sequence: grid scan → three golden beams → Forecast / Review / Approve tiles + caption “AI where it counts.”

## 2026-12-12 — Home hero “The Reroute” (superseded)

- Network map experiment; removed in favour of The Spotlight.

## 2026-12-12 — About gems band: single full-width card

- `AboutFloatingGemsBand`: removed left/right peek panels and track offset; one 16:9 card aligned to `max-w-content` + navbar padding; `max-height: calc(100vh - nav - 48px)`; crystals/pause unchanged.

## 2026-12-12 — Services index hero art

- `/services` split-hero left panel: cairn landscape (`services-hero-cairn.png`) replaces SVG slab illustration; full-bleed cover like Software / Innovation.

## 2026-12-12 — Innovation index hero art

- `/innovation`: telescope illustration in split-hero left panel (`innovation-hero-telescope.png`), cover fit matching Software hero pattern.

## 2026-12-10 — Industry relevant services panel (horizontal tabs + split card)

- `RelevantServicesOfferingsPanel`: horizontal scrollable tab row under intro; full-width bordered card with 40/60 grid on `lg+` (contain image on `#F5F7FA`, copy + 2-col capabilities + CTAs); stacked below `lg`; 200ms opacity on tab change.

## 2026-12-08 — About page Cyera-style fold

- Replaced full-viewport gradient `InnerPageHero` (mountain scene) with light `#f9f8f4` editorial hero: large mixed-weight heading, subtitle, dark Contact CTA; gems band tucked directly underneath in `about-cyera-fold`.

## 2026-12-08 — Careers split-card hero (AI Solutions layout)

- `/contact/careers`: Cyera-style `catalog-split-hero` — 34% original `careers-door-landscape.png` (unfiltered), clipped door open animation; 66% content card; breadcrumb in hero padding.

## 2026-12-08 — Catalog split heroes (Services + AI Solutions)

- Shared `catalog-split-hero.css` + Cyera layout (31.6% art, viewport height, scaled type). Services: slab SVG; AI Solutions: node-network art from Cyera template folder. `SolutionsCyeraHero`, `SolutionsHeroIllustration`.

## 2026-12-07 — Inner hero illustration + copy polish

- Clouds: semi-transparent fills, light stroke, drop shadow; corner placement only. Scene radial glow + art drop shadow; stroked layers on services/about. Hero copy block unified in one centered column with scrim, balance, and consistent eyebrow/title/description scale.

## 2026-12-07 — Inner illustration heroes: full viewport

- `InnerPageHero` + `inner-hero.css`: `--viewport` shell (`min-height: calc(100svh - var(--nav-h))`), flex layout with larger stage and copy anchored at bottom. Applies to Services/Solutions/Industries, About, Insights, Contact, Careers. Detail photo heroes unchanged (`StickyHero` already full height).

## 2026-12-07 — Inner pages: spectrum micro-accents (senior-design pass)

- `--zp-accent-spectrum`, `--zp-prose-heading/body/muted` in `globals.css` (hex from existing CTA stops only).
- `inner-theme.css`: charcoal body/headings; combination appears on eyebrows (gradient text), link underlines, 1px card rules, tab rail, pillar/article hover bars, scale stat hover — not flat red/blue fills.
- `about-page.css` aligned to shared tokens; catalog hovers neutral shadow; wire icons charcoal stroke + violet/accent nodes.

## 2026-12-07 — Site-wide theme from `/home-new` (Cyera usage pattern)

- `:root` tokens `--zp-*` (canvas, navy, blue, red accents, hero + closing gradients) and utilities `.zp-gradient-hero`, `.zp-gradient-closing`, `.zp-section-tint` in `globals.css`. Tailwind `@theme` brand/electric/surface/ink remapped to the same values.
- Inner illustration heroes use `--zp-hero-gradient` (same sky as `/home-new` hero). Index/marketing closings use `HomeNewClosing` / `zp-gradient-closing`; detail templates use gradient `PageCta`.
- Removed per-catalog pastel canvases (peach/lavender/mint). Nav/mega link blues → `--zp-blue`; active indicator → `--zp-red`.

## 2026-12-02 — /home-new (Cyera-inspired, Zeldapro content)

- New route `/home-new` only. Story: hero, problem, turn, capabilities, advantage tabs, four-step journey, qualitative outcomes, resources, closing band. Shared Navbar/Footer stay on other routes.
- On `/home-new` the bar is full-width and transparent over the navy hero, then solid `#081d29` after scroll or when a menu is open. Contact is a white pill. Mega panel uses the dark surface on this route only.
- Palette stays brand navy `#081d29`, teal, and sky. Motion: hero parallax, R3F point field, GSAP diagram draw, tab and journey timers, Framer reveals. `prefers-reduced-motion` disables those.
- Dropped Cyera announcement, news rail, logos, stories, badges, and statistics. Careers added to the footer company column.

## 2026-11-22 — Detail pages: TCS hero, curtain, Let&apos;s talk form

- **Services / AI Solutions / Industries** detail: removed `BreadcrumbBar` strip (second nav). Hero is full-bleed image + gradient, breadcrumb trail on hero, headline/summary from data; **Let&apos;s talk** → topic contact routes (same as prior Get in touch / `PageCta`). **`DetailPageCurtain`** + `StickyHero` scroll-over reveal (md+). No inline form under hero.

## 2026-11-22 — Nav `#000000` / expanded `#1E2222`

- Default bar: **`#000000`**, links **`#FFFFFF`**, Contact CTA unchanged. When a mega/dropdown is open, bar + panel switch to **`#1E2222`** (200ms transition). Mobile drawer: `#000000`.

## 2026-11-22 — TCS-style charcoal navbar + mega panels (superseded)

## 2026-11-22 — Approved light corporate navbar palette (superseded)

- Bar/dropdowns/mobile drawer: `#F0F4F6`, border `#DCE5EA`, shadow `0 4px 18px rgba(7,19,31,0.08)`. Links `#172B3A` → hover/active `#078BCB`. CTA `#087FC1` / `#FFFFFF`. Tokens in `src/data/navTheme.ts` (`NAV_LIGHT`).

## 2026-11-22 — Light nav bar `#ECF1F2` (superseded)

- Navbar + desktop mega / simple drop panels: `bg-[#ECF1F2]` (was `#FFFFFF`).

## 2026-11-22 — Curtain reveal fix + page surface `#F6F8F9`

- **White gap / hero scroll-away:** `StickyHero` no longer re-gates `md` (parent only); hero keeps `min-h-[calc(100svh-var(--nav-h))]` in curtain mode so it cannot collapse. Sticky uses `top-0` (pins under fixed nav like TCS). `<main>` uses `overflow-x-clip` so sticky isn’t broken by `overflow-x-hidden`.
- **`--color-surface-0`** → `#f6f8f9` (matches `surface-50`); navbar / mega-menus stay **`#FFFFFF`**.

## 2026-11-22 — Homepage hero curtain reveal (TCS-style)

- **`StickyHero`** (`src/components/layout/StickyHero.tsx`): `sticky` + `top: var(--nav-h)` + `height: calc(100svh - var(--nav-h))`, `z-0`, md+ only; disabled for `<768px` and `prefers-reduced-motion` (normal scroll).
- **`HomeHeroCurtain`**: wraps hero + rest of home; post-hero stack is `relative z-10 bg-surface-0` with top edge `shadow-[0_-12px_40px_rgba(11,20,36,0.18)]`. `useScroll` / `useTransform` on hero progress: `translateY` 0→−40px, opacity 1→0.4, scale 1→0.97; GhostFibers `paused` when progress ≥ 0.95 (no remount).
- **Sticky ancestors:** navbar stays `fixed z-50`; layout `pt-[var(--nav-h)]`. `<main>` keeps `overflow-x-hidden` (document scrollport); no transform on `PageTransition` opacity-only. Hero section `overflow-hidden` is inside the sticky box only.

## 2026-11-22 — Fixed navbar pinning (light bar)

- **Cause:** `position: sticky` on the header inside `MainLayout`’s `overflow-x-hidden` flex wrapper — sticky is confined/broken by the overflow ancestor, so the bar scrolled away.
- Navbar is now **`fixed inset-x-0 top-0 z-50`**; layout shell uses **`pt-[var(--nav-h)]`** once; horizontal clip moved to `<main>`. Light bar: solid `#FFFFFF`, `#E1E8F2` border; `scrollY > 8` adds `0 4px 24px rgba(11,20,36,0.10)` (200ms). Mega-menus: white + border + shadow under the bar.

## 2026-11-22 — TCS-style solid navbar (earlier)

- `NAV_THEME` (`light`): navy links, `#2878F0` Contact; `--nav-h` 64/76px; logo `logo-new.png.png`; hero offsets and scroll anchors per `--nav-h`.

## 2026-11-22 — Homepage hero: copy, layout, fibers-only

- Hero background is **only** navy `#0B1424` + GhostFibers (`HeroFibersLayer` unchanged); homepage video/poster removed (`public/videos/hero.mp4`, `src/config/heroMedia.ts`, `src/data/hero.ts`).
- Bondist-style left-aligned block: eyebrow pill, exact headline (`Smarter Enterprise.` in electric blue), senior description, CTAs → `/services` and `/contact`; dual rotating tagline rows per BRIEF (no `docs/reference/index.html` in repo).
- Contact banner `media` variant now uses bundled `src/assets/hero.png` (no shared video asset).

## 2026-11-18 — Design tokens & primitives (v0.1)

- Theme anchored on **#081d29** with restrained teal accents (`accent-500/600`), light surfaces, and dual **light/dark** tone props on primitives.
- Typography: **Sora** (headings) + **Inter** (body) via `@fontsource-variable`, wired through `src/styles/globals.css`.
- Added `/design` review route showcasing buttons, cards, badges, type scale, color swatches, `Reveal`, and SVG wordmark.

## 2026-11-18 — Content model (data layer)

- Typed `src/data` modules for 9 services, 6 solutions, 8 industries, 4 **DRAFT** insights, and `company` (vision, mission, values, approach, contact placeholders).
- Cross-links use stable slugs; industry **exampleScenarios** are flagged `illustrative: true` per compliance guardrails.
- Copy written for enterprise readers—no client logos, stats, or delivered-work claims.

## 2026-11-18 — App shell & navigation

- `MainLayout` with sticky navbar (transparent on home hero → solid on scroll), data-driven mega-menus, and mobile full-screen drawer with accordions.
- Footer, `Seo`, skip link, `ScrollToTop`, and subtle `PageTransition` (respects reduced motion); stub routes wired for all BRIEF §3 pages plus privacy/terms/404; `/design` kept outside layout.

## 2026-11-18 — Shell polish (contrast & nav)

- Headings inherit on `.dark-surface`; hero/footer copy uses light text. Navbar/footer/`Container` share content width; mega-menus render full-bleed under header with intro column + truncated grid.
- Solid nav links use navy + electric-blue active/hover underlines; dev-only form endpoint note removed from UI (documented in README).

## 2026-11-18 — Homepage

- Ten content sections on `/`: hero (full-viewport navy + network SVG), intro, interactive services, alternating solution rows, industry tiles, why, scroll timeline, tech matrix, sample insights, closing CTA.
- Layouts differ by section; motion is fade-up, hover, and a scroll-drawn timeline, all reduced when `prefers-reduced-motion` is set. No invented metrics.

## 2026-11-18 — Homepage v2 (hero, services, solutions)

- Hero is a full-bleed `/videos/hero.mp4` with navy overlay and white type. Reduced motion or a failed video shows `/videos/hero-poster.jpg` only. The node SVG is gone.
- Services are nine equal cards (icon, summary, detail link). Solutions keep alternating rows, each with a distinct line illustration and the first practical use case from `src/data`.

## 2026-11-23 — Homepage intro (post-hero)

- **`IntroSection`**: `#F5F7FA`, `z-10` opaque over sticky hero; 42/58 two-column layout with sticky left rail; three principle cards (01–03, Lucide icons, hover/focus shift); concentric ring SVG decor; facts strip from `services` / `solutions` / `industries` / `company.approachSteps` counts with scroll count-up; Framer Motion + `prefers-reduced-motion`. Copy and `/about` CTA unchanged.

## 2026-11-18 — Homepage v2 (Carevie, industries, why)

- **Carevie** spotlight follows AI Solutions; `/carevie` page uses `src/data/carevie.ts`, marketing image `carevie.png`, and labelled UI placeholders. Non-live features use **Coming soon** badges.
- **Homepage Carevie** (`CarevieSpotlight`): `CAREVIE_URL` → `https://carevie.in/landing-page` (new-tab CTA); assets in `src/assets/carevie/` (`overview.*`, screen slugs via glob); conditional placeholder caption; hero renamed `overview.png`.
- Carevie spotlight screen thumbnails: **6:5** aspect (`1200×1000`), `object-cover` + `object-top`; single column on mobile, three columns `sm+`.
- **Industries** bento grid: featured wide tiles, dot texture, hover lift, sector gradients, arrow CTA.
- **Why Zeldapro** pairs company values with a numbered expectation panel and About link.
- Verified on dev (`/` section order, `/carevie`); `npm run lint` + `npm run build` pass. No `src/assets/carevie/` screenshots yet—spotlight and product page use labelled UI placeholders.

## 2026-11-18 — Homepage v2 (how we work, tech, insights, contact)

- **How we work:** `ApproachTimeline` uses `company.approachSteps` (Discover → Evolve). Five-step **horizontal** grid on `lg+`, **vertical** timeline on smaller viewports—scroll-draw animation removed for clarity.
- **Technology capabilities:** Simplified to eight BRIEF-aligned domain chips in `src/data/aiDomains.ts` (`TechMatrix` flex-wrap, no dense icon matrix).
- **Insights:** One featured (7-col) + two supporting cards; category and read time on all; “All insights” visible on mobile.
- **Contact CTA:** Inset panel on textured navy with **Talk to our team** + **Explore services**; `MainLayout` gets `overflow-x-hidden` to curb horizontal scroll on narrow viewports.

## 2026-11-19 — Homepage v3 (hero & navbar, §1)

- **Hero (Bondist-inspired):** `min-h-[90vh]`, layered navy overlay on existing hero video/poster; left-aligned pill badge “AI-Powered Engineering”; headline/mission/CTA copy unchanged—last two headline words in `electric-400`; primary CTA solid electric blue + arrow, secondary outlined.
- **Hero stats strip:** Counts from `services`, `solutions`, `industries`, `company.approachSteps` with divider—labels Core services, AI solution areas, Industries, 5-step Delivery approach.
- **Navbar (Infosys-inspired):** Fixed overlay on home until ~80px scroll, then floating white pill (blur/shadow); non-home uses pill immediately; mega-menus, mobile drawer, and Contact CTA preserved; `MainLayout` top padding on inner pages for fixed header clearance.

## 2026-11-19 — Homepage v4 (hero cover, compact nav, transparent logo)

- Hero media is `absolute inset-0` with `object-cover` so the video/poster fills the section with no side gaps; navy overlay unchanged. Copy, badge, buttons, and stats row unchanged.
- Navbar State A stays a full-width dark glass bar (logo left, links centre, Contact right). After ~80px it becomes a shorter frosted white pill (`py-1`, smaller type and logo) via Framer Motion border-radius animation.
- Logo asset is `src/assets/logo/logo-transparent.png` (white field removed, colours unchanged). Dark surfaces use a frosted white pill (nav State A, footer, mobile drawer); State B shows the mark directly on the light bar.

## 2026-11-19 — Homepage v4 (overlay preview & services catalog)

- Overlay items show `ItemPreview` (icon + existing summary) on hover/focus for fine pointers, positioned inside the panel and viewport. Touch keeps the summary in the stacked list and navigates on tap.
- `/services` uses reusable `InteractiveCatalog`: navy grid/network backdrop, numbered editorial rows, existing service summaries, Lucide icons. Desktop hover/focus preview; mobile shows the summary under each title.

## 2026-11-19 — Services catalog layout & dark nav offset

- `InteractiveCatalog` rework: cinematic layered hero (gradient, ice grid, network lines, top-right radial), desktop 45/55 split with sticky glass preview (icon, summary, three `capabilities` chips, Explore service), mobile tap accordion, contact CTA band. Props: `items`, `basePath`.
- Dark index pages (`/services`, `/ai-solutions`, `/industries`): no `main` top padding; navbar transparent wrapper, home-style State A over dark hero until ~80px scroll. Logo default height ~44px (`h-11`).

## 2026-11-19 — Marketing detail pages (BRIEF §3)

- Shared **EnterprisePageHero**, **ContentSection**, **PageCta**, **RelatedLinks**, and detail templates for services, solutions, and industries (data-driven sections, cross-links via `relatedContent.ts`).
- **About** from `company.ts`: vision, mission, values, approach lifecycle, why section; no invented metrics.
- **Insights** listing with category filter; article pages marked **Sample** / draft. **Privacy** and **Terms** as clearly labelled legal drafts.

## 2026-11-19 — Homepage v3 (category cards & overlay, §2–3)

- Replaced home `ServicesExplorer`, `SolutionsRows`, and `IndustriesGrid` with **`CategoryCards`**: three Infosys-style tall cards with `src/assets/home` photography (`services.avif`, `solutions.webp`, `industries.webp`), uniform 5:4 image frame, image-only hover zoom, gradient fallback on load error; overlapping white panels, hover lift/dim on fine pointer only.
- Removed SVG/CSS **`CategoryCardArt`** from the three home cards (Vite static imports, `800×500` attrs, lazy load). Verified identical image frames at 360 / 768 / 1440 px; no horizontal overflow; console clean on home.

## 2026-11-19 — Contact hub & topic forms (Infosys-style structure, Zeldapro brand)

- **`/contact`**: rounded hero banner (home poster/video or gradient), floating transparent nav, breadcrumb, centred “How can we help you?”, topic grid (`contactTopics.ts`) with ice-blue underlined links (4 / 2 / 1 columns).
- **`/contact/:topic`**: gradient banner, topic title + **`ContactForm`** (validation, honeypot, toggles, service preselect from `?service=`, POST `VITE_FORM_ENDPOINT` with topic in payload, success/error). Invalid slug → 404.
- Layout/nav: contact routes drop main top padding and use dark-hero navbar like home. Service/solution/industry CTAs deep-link to relevant topics.

## 2026-11-19 — Software & Innovation pages + homepage links

- Added `docs/reference/software.html` and `innovation.html` (reference copy; replace with senior files if wording updates), data modules, **`/software`** and **`/innovation`** pages (dark hero, breadcrumbs, capability grid / innovation path, “Start a conversation” CTA).
- Homepage **`SoftwareInnovationLinks`** after category cards (11 underlined navy links, Reveal, anchor targets for software capabilities).
- Routes + footer links; navbar **Software & Innovation** simple two-link dropdown + mobile accordion; nav link sizing tuned for 1024–1440 px.
- **TCS-style overlay:** `CategoryOverlay` dialog—navy panel, ice-blue links, 3/2/1 column grid from `services` / `solutions` / `industries` data; Esc, backdrop, focus trap, scroll lock, return focus to card. Legacy section components retained for other routes.

## 2026-11-20 — Hero landing layout & favicon

- **Favicon:** `public/favicon.png` from approved `logo-transparent.png`; `index.html` links PNG + apple-touch-icon (replaces default Vite SVG).
- **Hero:** Full viewport (`h-svh`), centred headline only; mission, pill badge, CTA buttons, and stats strip removed; looping fade taglines below headline (`AI-Powered Engineering` + former stat labels); staggered initial fade-in via Framer Motion (respects reduced motion).

## 2026-11-20 — Services index (Infosys-style panel)

- `/services` body only: 280px dark band + tech backdrop; `#F5F7FA` page; white card overlapping ~80px. Reusable `CategoryPanelList` (`title`, `items`, `basePath`) — 5+4 split, `#EEF3FC` panels, hover/focus summary popup on desktop; real links to `/services/:slug`. Removed `InteractiveCatalog` from this page.

## 2026-11-20 — Industry detail (Capgemini-inspired layout)

- `/industries/:slug`: `DetailHero`, `BreadcrumbBar`, `SectionNav`, `DetailLinkTiles`; hero images via `src/assets/industries/<slug>.webp` glob; Get in touch → `/contact/industry-enquiry`. Reusable detail primitives for future service/solution templates.
- Industry detail: hero full-bleed under fixed navbar (no main top padding); `darkHeroIndex` + breadcrumb row below nav like Capgemini; placeholder/image to viewport top.

## 2026-11-20 — Pinned navbar + wordmark

- New wordmark: `src/assets/logo/zeldapro-wordmark.jpg`. Navbar fixed `top-0` (no scroll pill / position shift); navy frosted bar with light links on all routes.

## 2026-11-21 — Solution detail: trim content sections

- AI solution detail: removed on-page **Problems it solves**, **Use cases**, and **Business benefits** (data unchanged in `solutions.ts`); section nav updated.

## 2026-11-21 — Solution detail: Relevant industries peek carousel

- `RelatedCarousel` `variant="peek"`: `#EAF0FA`, 66/86% slides, scale/blur inactive, no wrap, industry hero glob, click-to-focus. Default variant unchanged for service Related AI solutions.

## 2026-11-21 — Relevant services offerings panel (industry + solution detail)

- `RelevantServicesOfferingsPanel`: Infosys-style left tabs, hero visual, numbered capabilities from `services.ts`, dual CTAs to service page and `/contact/request-for-services?service=<slug>`. Industry `relevant-services` + solution `related-services` only.

## 2026-11-20 — Service detail: Related AI solutions carousel

- `RelatedCarousel` on `/services/:slug` only: Infosys-style stacked slide, prev/next + keyboard/swipe, solution hero glob or icon placeholder, `#F5F7FA` band.
- Carousel: Infosys-style `#E4EAF2` rounded tray, white slide card + shadow; side peek strips removed per review.

## 2026-11-20 — Service & AI solution detail (industry-parity layout)

- `/services/:slug` and `/ai-solutions/:slug`: `DetailHero` + breadcrumb dropdowns + `SectionNav` + alternating `#fff` / `#F5F7FA` sections + `PageCta`. Hero images: `src/assets/services/<slug>.webp`, `src/assets/ai-solutions/<slug>.webp` (glob, placeholder if missing). Shared: `DetailSection`, `ChallengeList`, `IconCardGrid`, `ChipList`, `HowItWorksFlow`. Contact: `/contact/request-for-services?service=<slug>`, `/contact/ai-solutions-enquiry`. MainLayout dark-hero for service/solution detail URLs.

## 2026-11-20 — Navbar State A (catalog index + home)

- Restored full desktop row on dark-hero State A: Home, About Us, three megas, Software & Innovation, Insights, Contact Us (`lg+`). Cause of gap: prior trim left only megas + About; Contact and static links were removed from the `ul` / CTA slot.

## 2026-11-20 — AI Solutions & Industries index (panel layout)

- Extracted `PageHeaderBand` (`backgroundImage`); `CategoryIndexBand` wraps it for `/services` unchanged.
- `/ai-solutions` and `/industries` mirror services layout: header images under `src/assets/headers/`, 3+3 and 4+4 `CategoryPanelList`, links to detail slugs; row previews use `whatItIs` / first challenge from data.

## 2026-11-23 — Industry hero assets + hero overlay

- `industryHeroImages.ts`: multi-format glob (`jpg` / `jpeg` / `png` / `webp` / `avif`), slug resolution with format preference (jpeg → png → webp → avif); tolerant parse for misnamed `slug.jpg.<ext>` uploads until renamed to `slug.<ext>`.
- Legacy `.webp` for slugs with new JPEG assets moved to `old-assets/industries-backup/` (not deleted).
- Global `hero-section-overlay` (`::before` horizontal dark gradient) on `DetailHero` and `EnterprisePageHero` (not homepage `HeroSection`); `hero-primary-text` (white + text-shadow) on hero headlines and supporting copy for photo legibility.

## 2026-11-23 — AI solution hero assets (multi-format loader)

- `solutionHeroImages.ts`: same pattern as industries—glob `src/assets/ai-solutions/*.{jpg,jpeg,png,webp,avif}`, format priority, tolerant `slug.jpg.<ext>` parsing; missing files return `null` (no build break).
- Fix: hero files were under `src/assets/AI Solutions/` (not globs); copies placed in `src/assets/ai-solutions/`. `import.meta.glob` paths must be string literals (no `flatMap`).

## 2026-11-23 — Service detail layout (overview-first)

- `/services/:slug`: removed **Business challenges**, **Relevant technologies**, **Practical applications** from template; TCS-style **Overview** (`overview` in `services.ts`) → **Related AI solutions** (`#F4F3F9` flat carousel) → **Key capabilities**; nav tabs match. Legacy arrays retained in data for index/nav previews.
- **Key capabilities** (`IconCardGrid`): white section band; capability cards `#F5F7FA`; numbered gradient-icon cards, hover lift/shadow, scroll reveal.
- Detail related carousels + **Relevant services** panels: section bands `#ffffff`; removed `#E4EAF2` trays; industry **Relevant AI solutions** uses `surface="flat"` like services.
- Industry **Relevant AI solutions** section band restored to lavender `#F4F3F9` (flat cards, no grey tray).
- Service **Related AI solutions** section band lavender `#F4F3F9` (matches industry).
- Homepage category cards: **detached light popup** over the page (portal, gap below nav—not merged with navbar mega); navbar unchanged when cards open.

## 2026-11-23 — Service detail: flat Related AI solutions carousel

- `/services/:slug` **Related AI solutions** uses `RelatedCarousel` `surface="flat"`: white full-width band (no `#E4EAF2` tray), same `Container` rhythm as `DetailSection`; slide cards get `1px #F4F3F9` border + `0 8px 30px rgba(11,20,36,0.08)`; stacked peek strip matches border. Industry/solution default carousel remains `surface="boxed"`.

## 2026-11-23 — Solution detail flow + tray backgrounds

- `/ai-solutions/:slug`: section order **What it is** (expanded with pressures/outcomes from data) → **Relevant industries** → **How it works** (animated step cards) → **Related services**; nav tabs match.
- Industry carousel/service trays: outer band `#F4F3F9` only on section; inner curved tray stays `#E4EAF2` (no lavender inset on the box).

## 2026-11-23 — Industry detail layout (TCS-style overview)

- Removed **Industry challenges** from detail template; each industry has `overview` (headline + two paragraphs) in `industries.ts`.
- Section order: **Overview** (white) → **AI solutions** carousel (`#F4F3F9`) → **How AI helps** (white, animated cards) → **Relevant services** (`#F4F3F9`).
- `RelatedCarousel` supports `sectionBackground`; services panel `bandTone: lavender`.

## 2026-11-23 — Industry detail: solutions carousel

- `/industries/:slug`: **Relevant AI solutions** uses the same `RelatedCarousel` stack as service detail (replaces link tiles); **Example applications** section removed from template and section nav.

## 2026-11-23 — Insights block + footer legal bar

- Homepage **Insights**: black featured card (navbar-aligned), gradient accents, supporting cards with hover motion, intro copy, pill CTA to `/insights`.
- Footer: **`bg-black`** to match navbar; © + Privacy row above bottom hairline; Terms and legal-name placeholder removed from bar.

## 2026-11-23 — Footer simplification

- Footer trimmed to brand column + **Company** (About, Insights, Contact), **Capabilities** (hub links to services / AI solutions / industries), and **Connect** (email, phone, site, social). Long per-item service/solution/industry lists removed; primary CTA **Talk to our experts**.

## 2026-11-23 — Nav trim, contact form contrast, homepage sections

- Navbar: removed **Home** and **Software & Innovation** (desktop + mobile); `/software` and `/innovation` routes unchanged.
- Homepage: removed **Why Zeldapro** block; Carevie spotlight drops secondary “AI-enabled products” link.
- Contact topic forms: white card + bordered fields on `bg-surface-100` for clearer separation from page background.
- **Technology capabilities** (`TechMatrix`): 4-column capability cards with icons, numbered labels, gradient accents, hover lift, and soft ambient background.

## 2026-11-23 — Service hero assets (multi-format loader)

- `serviceHeroImages.ts`: same pattern as industries and AI solutions—glob `src/assets/services/*.{jpg,jpeg,png,webp,avif}`, format priority, tolerant `slug.jpg.<ext>` parsing; missing files return `null` (no build break).

## 2026-11-24 — Contact careers topic

- `/contact/careers`: hero uses **photo banner** (`about-collaboration.jpg`) with title **Careers** (not “Contact Us”); breadcrumb shows hub → Careers.
- Dedicated **`CareersContactForm`**: full name, email, phone, location, area of interest, profile/résumé link, about you; no company/service/marketing fields.
- Server `contactPayload` + mail templates accept careers fields (`roleArea`, `linkedinUrl`, `location`).

## 2026-11-24 — Careers page experience (UX pass)

- **`CareersTopicLayout`**: immersive split hero (copy + layered imagery), values grid from `company.values`, hire-area pills, sticky apply rail + **elevated** form card (`border-t-electric`); hiring-process grid and apply bullet list removed per feedback.
- **Careers apply image**: placeholder below “What’s your story”; spec `careersApplyImageSpec` **960×720** (4:3), file `src/assets/images/careers-apply.{jpg,png,webp}`.
- **Careers “Build with us”**: replaces former How we work / values / hire pills block; copy in `careersBuildWithUs`, layout `CareersBuildWithUsSection` (list + sticky teal card).
- Copy in `src/data/careersPage.ts`; no invented headcount or open-role listings (BRIEF placeholder).

## 2026-11-25 — Detail hero center + Let&apos;s talk arrow

- `DetailHero`: breadcrumb, headline, description, and CTA vertically centered in the hero (services / AI solutions / industries detail pages).
- **Let&apos;s talk** arrow: solid white circle, dark arrow icon (replaces translucent bordered control).

## 2026-11-25 — TCS detail hero copy + layout

- Shared hero: semantic breadcrumb, divider, clamp headline (`.detail-hero-headline`), 60ch description, CTA → `/contact`; background `#0B1424`.
- Copy for all 23 detail slugs in `src/data/detailHeroCopy.ts`; page `title` drives breadcrumb name.
- Detail hero copy block centered in viewport (TCS-style); headline up to `4rem` at wide breakpoints.
## 2026-11-26 — Light cinematic redesign (`zeldapro-redesign`)

- **Safety:** `backup/pre-redesign-2026-11-26` preserves pre-redesign `main`; work on `zeldapro-redesign` only (see `docs/REDESIGN.md`).
- **MotionSites alignment (no new MCP prompts):** Palomar/Halden light hero, animated capability cards, subtle network hero motif, scroll `Reveal`s — restrained for enterprise credibility.
- **Home hero:** `LightCinematicHero` replaces dark fiber curtain; soft lavender/sky gradients + low-opacity `about-hero` plate + `HeroAmbientNetwork`.
- **Home rhythm:** `HomeSectionShell` + `HomeCapabilityCard`; nine service cards from `services` data; six solution cards; eight industry chips; `IntroSection` as About; Carevie + Approach + Final CTA; insights gated off (`SHOW_INSIGHTS`).
- **Scroll delivery:** `HomeScrollStorySection` — pinned lifecycle narrative on lg+ (progress bar + step sync); static fallback on mobile / `prefers-reduced-motion`.
- **Carevie home:** `CarevieHomeSection` — product headline from data, four verified capabilities, overview visual, `/carevie` + `carevie.in` CTAs (no placeholder screen grid).
- **Home interactivity (pass 2):** Services bento (12-col, featured pair), solutions horizontal snap carousel, industries chip explorer + detail panel, Carevie selectable capabilities, hero jump chips, About overlaps hero; scroll section before Carevie.
- **Home premium (pass 3):** `HeroIntelligenceScene` (glass + network), split hero typography; services **stage** with real hero imagery; solutions **alternating editorial rows** with photos; industries **cinematic panel**; Carevie **device cascade**; section tone accents + tighter vertical rhythm.

## 2026-12-04 — Contact hub hero + unified form

- `/contact` hero: shared `InnerPageHero` + `ContactMessageSceneSvg` (680×280, inline clouds), full-bleed aqua gradient; unified split contact form with navy aside.
- Topic tiles removed; single `#contact-form` card with “I'm looking for” dropdown + existing topic forms (`ContactHubFormSection`, hub field styling).
- Site CTAs → `/contact#contact-form` via `contactFormPath()`; legacy `/contact/:topic` (non-careers) redirects to hub with `?topic=`.

## 2026-12-08 — Contact Cyera-style hero

- `/contact`: rounded panel; left white “Contact us” copy; right white card with existing `ContactHubFormSection` (`layout="hero"`).
- Full-section `contact-lowpoly-landscape.jpg` (`cover`, grain + atmospheric overlays); Cyera proportions; form logic unchanged; closing CTA below unchanged.

## 2026-12-09 — Mobile experience (≤1023px)

- Added `src/styles/mobile.css` (imported from `globals.css`) for touch targets, forms, footer, split-hero stacking, `100svh` contact hero heights, and `(hover: none)` pressed states.
- Nav drawer: backdrop dismiss, `aria-controls`, 44px menu control, 48px link rows, focus on open, safe-area padding.
- Breakpoint hygiene: catalog/careers split heroes, capability/outcome/challenge grids, and journey timeline align to `lg` (1024px) so tablet matches mobile stacking rules.
- Viewport meta: `viewport-fit=cover` in `index.html`.

## 2026-12-09 — Home (/) mobile animation + hero stack

- Mobile hero: copy first, deferred stacked `HeroIllustration` (`xMidYMax meet`, clamp 280–340px); desktop keeps full-bleed backdrop unchanged at `lg+`.
- Fewer hero shapes/towers/flows on mobile; slower CSS loops; IO + `visibilitychange` pause; GSAP scroll scenes skipped ≤1023px; `Reveal` shorter on mobile; section atmosphere decor thinned + pause off-screen.

## 2026-12-10 — Industry overview geometric diagrams

- `GeoIcons.jsx` + `diagram` on industry & service detail data; shared `DetailOverviewDiagram` in overview two-column grid (`lg+`), spectrum stroke, `--geo-bg: #fff`, fade-in; stacked ~220px on mobile.

## 2026-12-10 — Service detail hero zoom-out

- Service, AI solution, and industry detail pages: `DetailHero` background layer animates `scale(1.18)` → `1` over 8s (`heroZoomOut` in `globals.css`; tokens `--detail-hero-zoom-from`, `--detail-hero-zoom-duration`).
- Background isolated in `.detail-hero-bg-layer`; overlay (`::before`) and copy unchanged; `prefers-reduced-motion` disables animation; `key={slug}` remounts background on route change.
## 2026-12-21 — Home `/` editorial hero + voxel helix

- Replaced cinematic particle/cards hero with editorial layout: light flat `#f7f9fc`, 9–10% side margins, hairline rules, mono micro-labels, split headline/support band.
- Canvas centrepiece: double-helix voxel tower (strand + rung cubes, plinth, core, orbiting cubes), 1.7s assembly, slow rotation, upward rung pulse; static when `prefers-reduced-motion` or off-screen pause.
- Flanking captions (`01 / WHAT WE BUILD`, `02 / HOW WE WORK`); styles scoped via `HomeLandingHero.module.css` only.

## 2026-12-23 — Personal v1 Spline hero experiment

- Added `@serafimcloud` / 21st **Spline Scene** pattern: lazy `SplineScene` (`src/components/ui/splite.tsx`), Aceternity `Spotlight` (`Spotlight.tsx`), `--animate-spotlight` keyframes in `globals.css`.
- Preview route **`/personal-v1`**: split hero on brand `#081d29`, copy from `homeNewHero`, deferred Spline load (IO + reduced motion skip). Scene URL override via `VITE_SPLINE_SCENE_URL` (default: 21st demo `kZDDjO5HuC9GJUM2`); swap for “Personal · v1” export from Spline.

## 2026-12-30 — Careers hero reverted to door art

- `/contact/careers` left panel restored: `careers-door-landscape.png`, clipped door swing (`careers-door-open`), lavender panel `#b8b4e8`; `CareersMorph` particle experiments removed.

## 2026-12-30 — Innovation catalog morph hero

- `/innovation` left panel matches other catalog morph heroes: `#05070e`, `HeroBackground`, `PageMorph set="innovation"`.
- Particle set: light bulb, rocket, lab flask, atom, compass, telescope.
- Mobile (&lt;768px): text first, morph panel 380px; morph-hero mobile rules use higher specificity so they override `mobile.css`.

## 2026-12-30 — Home capabilities pastel cards

- “What we do” grid: per-card pastel `--hn-cap-bg` (rose, lavender, sky, mint, slate, peach); borders via `color-mix` against `#172554`.
- Titles: navy `#172554` + Zeldapro red accent span; body copy `#172554`; arrow chip `#EAF0FF`; hover deepens pastel + `translateY(-4px)` (no red border).

## 2026-12-31 — About WordShapes sculpture scale

- `/about` tube canvas raised from 520px / 46vw to `min(740px, 52vw)` so the sculpture reads closer to the Anubi reference; stage max-width 1400px. Mobile canvas `min(640px, 92vw)`.

## 2026-01-01 — Careers apply panel hero background

- `/contact/careers` apply card: `HeroBackground` (same animated canvas as home `HeroFlock`) behind `RibbonLoop`; fallback `#101a38` on panel shell.

