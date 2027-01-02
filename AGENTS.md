# AGENTS.md — ui-kit

Rules for AI agents editing this repository.

## What this is

Multi-page **static** UI kit published on GitHub Pages from the `main` branch root:

- Gallery: https://danielwongcx.github.io/ui-kit/ (`index.html`, mirrored by `ui-combo.html`) — Digits · Buttons · Cards · Nested radius · Palettes · Off-white (`#off-white`, nine tinted page surfaces, click a hex to copy) · Brand ≠ Primary (`#brand-primary`, brand color is not the product primary) · Select · Glow border · Folder · Spacing · Hierarchy · Color combos · Transition keywords (`#transition-keywords`, awe0 page-transition and text-motion terms) · Background keywords (`#background-keywords`, awe0 background-effect terms) · Nudging notifications (`#nudging-notifications`, Android-style stack nudge, pure CSS `:has()`) · Prompting UI (`#prompting-ui`, icon size equals line-height, and better-button prompts) · Design tokens (`#design-tokens`, primitive → semantic token study) · iPhone polish (`#iphone-polish`, six ON/OFF polish rules with exact px) · iOS habits (`#ios-habits`, ten ON/OFF interaction habits: skeleton loaders, optimistic UI, tabular numbers, squircle corners, swipe to dismiss, shared-element transition, one-time-code, undo, balanced line breaks, blur placeholders) · Premium composer (`#premium-composer`, four layers and five states: focus ring, in-place upload pills, `field-sizing: content`, sticky toolbar, one send/stop node) · Interface as world (`#app-as-world`, eight fictional app studies of huashu-design 3.4: interface is the world, signature object, time has a shape, one semantic palette, content is the lead, AI lands on the object, roles carry state, accessibility sets the form) · 16 words (`#ux-words-16`, a card that opens `ux-words-16.html`); keep index unchanged when adding other pages. `index.html` and `ui-combo.html` stay byte-identical, including Color combos. Hierarchy (`#hierarchy`) owns visual rank, including the harbour ladder. Spacing links there and stays on the scale.
- Material You slider: https://danielwongcx.github.io/ui-kit/material-you-slider.html (`material-you-slider.html`) — Gallery. One custom property `--v` runs the active track, the 6px gap, the inactive track and its stop, and the 4×44px handle. Hold narrows the handle to a 2px core plus a 2px border. `prefers-reduced-motion` and `?reduce=1` skip the 150ms change; `?motion=1` plays unless `?reduce=1` is also set. No build step.
- Floating input: https://danielwongcx.github.io/ui-kit/floating-input.html (`floating-input.html`) — Gallery. Google's filled field, CSS only: the label translates up 18px and shrinks to 12px, and a 2px line scales from the center or from the left. The label stays up after typing. `prefers-reduced-motion` and `?reduce=1` skip the motion; `?motion=1` plays unless `?reduce=1` is also set. No build step.
- Eight words: https://danielwongcx.github.io/ui-kit/eight-words.html (`eight-words.html`) — Gallery. Eight live studies from @ux.amish: hierarchy, proximity, optical alignment, tabular numbers, skeleton, empty state, optimistic UI, and progressive disclosure. Copy copies each prompt, the cheat sheet, and the make-it-pop-fixer text. `prefers-reduced-motion` and `?reduce=1` skip the pulse, the press, and the price fade; `?motion=1` plays unless `?reduce=1` is also set. No build step.
- 16 words: https://danielwongcx.github.io/ui-kit/ux-words-16.html (`ux-words-16.html`) — Gallery. Sixteen live studies from @ux.amish: shared element, spring (stiffness 400, damping 28), morph, stagger 40ms, layout animation, rolling numbers, exit (150ms out, 250ms in, fade and scale 0.95), reduced-motion crossfade, hierarchy, proximity, optical alignment, tabular numbers, skeleton, empty state, optimistic UI, and progressive disclosure. Copy copies each prompt, the wallet prompt, and the ux-words-ai-actually-gets skill text. The skill stays on the page. `prefers-reduced-motion` and `?reduce=1` crossfade and skip travel; `?motion=1` plays unless `?reduce=1` is also set. No libraries. No build step.
- Continuous transition: https://danielwongcx.github.io/ui-kit/continuous-transition.html (`continuous-transition.html`) — Gallery. Shelf, one listening library, runs the eight continuous-transition patterns from 雷电芽衣 (@ZacharyZhang), expanding 枯白 (@Kubai087) tip 015: page, card, mini player, search, chart, menu, tab pill, and list reflow. Shared elements move with FLIP on transform and opacity. Pull follows the pointer and the card scales to 0.82. `prefers-reduced-motion` and `?reduce=1` snap; `?motion=1` plays unless `?reduce=1` is also set. No build step.
- Kid learning: https://danielwongcx.github.io/ui-kit/kid-learning.html (`kid-learning.html`) — Gallery. Linden, a fictional after-school reading practice. The hero is a raw WebGL wireframe torus knot. A page-local reader pins the hero, scrubs rotation and camera from scroll progress, and reverses on the way up. The page scroll stays native; the picture lerps toward that progress. Pixel ratio is capped at 1.5, the context starts when the knot is visible, and rendering pauses off-screen. `prefers-reduced-motion` and `?reduce=1` hold a still frame; `?motion=1` plays unless `?reduce=1` is also set. No libraries. No build step.
- Kid learning (libraries): https://danielwongcx.github.io/ui-kit/kid-learning-libs.html (`kid-learning-libs.html`) — Gallery. The same Linden page. Three.js 0.187.0, GSAP 3.15.1 ScrollTrigger, and Lenis 1.3.30 load from jsDelivr. ScrollTrigger pins, scrubs, and reverses. Lenis uses `autoRaf` with `prevent: false` and does not take over page overflow. Same pixel-ratio cap, lazy canvas, off-screen pause, and reduced-motion flags. No build step.
- Liquid glass: https://danielwongcx.github.io/ui-kit/liquid-glass.html (`liquid-glass.html`) — Gallery. Edge refraction from a canvas displacement map and SVG `feDisplacementMap`, not blur alone. Red is the X shift, green is the Y shift, 128 is no shift. Default scale 60 and power 2. Drag the glass to watch the picture bend. Scale presets 20, 60, and 80, and an edge power of 2 or 3, rebuild the map and the filter scale. `prefers-reduced-motion` and `?reduce=1` set the displacement scale to 0 and still allow drag; `?motion=1` plays unless `?reduce=1` is also set. No libraries. No build step.
- DESIGN.md: https://danielwongcx.github.io/ui-kit/design-md.html (`design-md.html`) — Gallery. `#compare` (How to write DESIGN.md) shows two failure modes and four approaches, and recommends a hybrid: the Google Labs YAML-and-prose shell, plus a product-UI conflict order and a short design-ban list adapted from Vercel. Copy copies a starter that uses the Daylight tokens and `omitted` for unknowns. The 1+7 note credits @tanglele0318 as also considered. Live specimens of the Google Labs DESIGN.md format stay in the Daylight Prestige / Heritage example: ink `#1A1C1E`, slate `#6C7278`, Boston Clay `#B8422E`, limestone `#F7F5F2`. Colors, typography, layout, elevation, shapes, motion, voice, and the common components (buttons, chips, lists, tooltips, checkboxes, radios, inputs, cards), plus do's and don'ts. Public Sans and Space Grotesk load from Google Fonts. `prefers-reduced-motion` and `?reduce=1` snap motion; `?motion=1` plays unless `?reduce=1` is also set. Cross-link to Google design skills and Design rules. No libraries. No build step.
- Soft delete: https://danielwongcx.github.io/ui-kit/soft-delete.html (`soft-delete.html`) — Gallery. Weekend task list, seven tasks. Soft delete is fade, then collapse, then Undo: the row fades 200ms ease-out (opacity 1 to 0, translateX −8px) and keeps its height; the list then collapses the measured height, padding, and border in 350ms with cubic-bezier(0.22, 1, 0.36, 1); the count changes when the collapse starts. A snackbar offers Undo for 4s with a progress bar and restores the row at the same index. Swipe reveals a 92px Delete track and snaps open past −46px. `prefers-reduced-motion` and `?reduce=1` delete instantly and still undo; `?motion=1` plays unless `?reduce=1` is also set. No libraries. No build step.
- Morph pill: https://danielwongcx.github.io/ui-kit/morph-pill-cta.html (`morph-pill-cta.html`) — Gallery. A circular control morphs from a 42:00 dial to a dotted color wheel to a rounded QR card, while a blue pill keeps its capsule and only swaps Start, Copy, and Save. The shell radius eases from a circle to a rounded square and the card grows to 1.24 times the dial over 900ms with cubic-bezier(0.22, 1, 0.36, 1); faces and the label crossfade in that interval. The pill sits on the lower right. Autoplay loops; click or tap advances. `prefers-reduced-motion` and `?reduce=1` snap the radius and the size and fade the face; `?motion=1` plays unless `?reduce=1` is also set. Study after SolutionB2u. No libraries. No build step.
- Orbitals: https://danielwongcx.github.io/ui-kit/orbital-elements.html (`orbital-elements.html`) — Gallery. Last-electron tour across all 118 elements. A 3D rotating hydrogenic wavefunction point cloud renders the subshell that just gained an electron (concentric radial nodes on higher-n shells and Hund's-rule orbital budding or block bloom) around a pinpoint nucleus as a curved white electron comet curves in to trigger each next element. The plate shows the subshell count, a 0–500 pm Slater radius bar (superheavies marked predicted), and a periodic table colored by actual last-electron subshell. Autoplay steps continuously 1→118 (`0.5×` / `1×` / `2×`); click a cell or use the arrows to inspect and pause. `prefers-reduced-motion` and `?reduce=1` hold a still pose and skip autoplay; `?motion=1` plays unless `?reduce=1` is also set. `?el=Li` or `?z=3` opens that element. Study after @LensScientific, shared by @Steven9ufr0. No libraries. No build step.
- Corner check: https://danielwongcx.github.io/ui-kit/corner-check.html (`corner-check.html`) — Gallery. A checkbox card cuts its top-left corner around the check with `border-shape` and `polygon(round ...)`. `--check` is 1.5em, `--gap` is 0.25em, `--r` is half the check plus the gap, and `--c` is `--r * sqrt(2)`. The check center sits at `(var(--c), var(--c))` from the border box. `polygon(round)` rounds the notch until three corners become one circle that hugs the check. The cut scales with the type size. `border-shape` is Chromium-new; elsewhere the card is a rounded rectangle and the check sits in the corner. `?shape=0` shows that fallback. Copy copies the final CSS. Study after Haz (@diegohaz). No libraries. No build step.
- Lunahibi: https://danielwongcx.github.io/ui-kit/lunahibi.html (`lunahibi.html`) — Gallery. Sideways passage from Tokyo to Taipei, scrubbed from the recorded film (`vendor/lunahibi/passage.mp4`). Scroll, the passage control, or Tokyo / Door / Taipei. The cover holds until 3s, the wooden door wipes across just after 3.4s, then Taipei 101. Scroll gives that door beat a longer stretch than the recording; the passage control stays even with the film. Foreground leaves, the roof eave, and the door travel farther than the sky and the landmarks. The opening has no corner chrome; LUNAHIBI and ログイン come in as the title leaves. The transparent layer PNGs were not published with the post, so the page scrubs that recording and does not call Gemini. `prefers-reduced-motion` and `?reduce=1` drop the long scroll and keep the passage control; `?motion=1` uses the scroll unless `?reduce=1` is also set. `?t=` opens a time, or `door`, `taipei`, or `tokyo`. Study after 阿零 (@awe0_io) and Google’s nano-banana-parallax skill. No libraries. No build step.
- 2.5D parallax: https://danielwongcx.github.io/ui-kit/parallax-25d.html (`parallax-25d.html`) — Gallery. Study of 猫宝 (@maobao_ai)'s open-source Antigravity skill `banana3-25d-parallax` (MIT). Decomposes one flat illustration into five procedural native RGBA planes (opaque `L1` auto-inpainted sky/water plus transparent `L2`–`L5`) and projects each Z-plane through a 60fps 3D perspective camera (`F = 1400`, sinusoidal orbit, dolly zoom, yaw/pitch, `L1` blur, micro-motion, and atmospheric FX: `fairy_motes`, `embers`, `stars`, `rain`, `none`). Switch between `Live 2.5D`, `3D Explode` (`-16°`/`-24°`/`-32°` Z-plate spread), and `RGBA QA` (checkerboard alpha/soft-edge audit), toggle `low`/`medium`/`high` presets, hide foreground layers to reveal `L1` inpainting, and copy install/prompt/live `scene_config.json` snippets. Supports `?view=`, `?depth=`, `?fx=`. `prefers-reduced-motion` and `?reduce=1` hold a static pose and pause orbit and particle drift; `?motion=1` plays unless `?reduce=1` is also set. No libraries. No build step.
- Never lose the question: https://danielwongcx.github.io/ui-kit/never-lose-the-question.html (`never-lose-the-question.html`) — Gallery. The question stays visible after typing. Before uses the placeholder as the label, so `03/04/` loses the question. After uses three fixes together: a floating label notched into the top border when focused or filled, a glow on the focused field only (border `#4F7CFF` and a 4px soft shadow, including `:focus-visible`), and a persistent hint under the field (`DAY / MONTH / YEAR`). Dates auto-format so `03042027` becomes `03/04/2027`. An error replaces the hint in place with Error state shake (280ms 6px/4px ease-out, 280ms fade) and does not clear the field. Each field has a compact trailing clear control with Input clear with dissolve (400ms fly/blur + radial glow streak), and Clear all fields empties the three fields, restoring the empty label, hint, and validation state. Specimen defaults to Light mode with a Light / Dark toggle (`?theme=light` / `?theme=dark`). One question per field. The button says Book the call. Copy copies the prompt and the skill. `prefers-reduced-motion` and `?reduce=1` snap the float, clear without dissolve/glow, and skip the error shake; `?motion=1` plays unless `?reduce=1` is also set. Study after @theglidestudio. No libraries. No build step.
- Scroll highlight: https://danielwongcx.github.io/ui-kit/apple-scroll-highlight.html (`apple-scroll-highlight.html`) — Gallery. Apple's scroll text highlight, pure CSS. One inline span per paragraph, letters transparent, dim `#333` under a bright coat that grows with `view-timeline` and `animation-range: cover 30% cover 60%`. The coat wraps in reading order. A slider drives the same fill. Demo 02 uses brand `#4F7CFF`. Demo 03 uses yellow `#FFE14A`. `@supports` shows the bright colour. `prefers-reduced-motion` and `?reduce=1` finish the coat and still the bounce; `?motion=1` plays unless `?reduce=1` is also set. Study after @aniakubow. No libraries. No build step.
- Dark horizon: https://danielwongcx.github.io/ui-kit/dark-horizon.html (`dark-horizon.html`) — Gallery. Ten dark diffuse gradient posters from 观默 (@guanmo_ai): a near-black sky, a soft colour mesh, a two-line serif title, and four swatches. Previous, next, and the poster row move through all ten and loop. Click a swatch to copy its hex. `prefers-reduced-motion` and `?reduce=1` snap the move; `?motion=1` plays unless `?reduce=1` is also set. `?n=` or `?poster=` opens a plate. No libraries. No build step.
- 3-layer shadow: https://danielwongcx.github.io/ui-kit/3-layer-shadow.html (`3-layer-shadow.html`) — Gallery. Stripe / Apple 3-layer tinted shadow from @zentiogrid. The medium card is three planes: contact `0 1px 2px rgba(48,49,118,0.16)`, lift `0 16px 24px rgba(55,65,165,0.24)`, ambient `0 34px 72px rgba(67,56,202,0.38)` on lavender `#E8E9FF`. The slider stacks 0–3. DEFAULT is the single black blob `0 20px 40px rgba(0,0,0,.44)`. Tint swatches recolor the stage and the ambient layer. Dark stage lowers opacity from 0.30 toward 0.18 and adds `border: 1px solid rgba(255,255,255,.08)`. Copy copies the shown CSS. Small, medium, and large scales stay on the note's numbers. `prefers-reduced-motion` and `?reduce=1` snap the shadow change; `?motion=1` plays unless `?reduce=1` is also set. No libraries. No build step.
- Tender silk: https://danielwongcx.github.io/ui-kit/tender-silk.html (`tender-silk.html`) — Gallery. Nine pale mist posters from 观默 (@guanmo_ai), series UI Moments / Tender Silk: a soft four-colour field, a two-line serif name, and four frosted swatches. Previous, next, and the poster row move through the nine in the printed corner order and loop. 05/10 was not in the post. Champagne Fig was attached twice and is shown once. Click a swatch to copy its hex. `prefers-reduced-motion` and `?reduce=1` snap the move; `?motion=1` plays unless `?reduce=1` is also set. `?n=` opens a printed corner number that is present, and `?poster=` opens a plate. No libraries. No build step.
- Air Bloom: https://danielwongcx.github.io/ui-kit/air-bloom.html (`air-bloom.html`) — Gallery. Ten pale mist posters from 观默 (@guanmo_ai), series UI Moments / Air Bloom: a soft bloom on white, a two-line serif name, and four frosted swatches. Previous, next, and the poster row move through all ten and loop. Click a swatch to copy its hex. The mist breathes on a 9s ease-in-out loop of scale, drift, and softness. Pause holds the bloom. `prefers-reduced-motion` and `?reduce=1` hold the still frame and snap the move; `?motion=1` plays unless `?reduce=1` is also set. `?n=` or `?poster=` opens a plate. No libraries. No build step.
- Launch checklist: https://danielwongcx.github.io/ui-kit/launch-checklist.html (`launch-checklist.html`) — Guides. Thirty-five launch rules in seven groups, plus the lawyer-review note. Copy copies the launch-safe master prompt. Discreet credit to @breakingbreach. No build step.
- Performance checklist: https://danielwongcx.github.io/ui-kit/performance-checklist.html (`performance-checklist.html`) — Guides. Thirty-one speed rules in five groups. Copy copies the performance master prompt. Discreet credit to @breakingbreach. No build step.
- Google design skills: https://danielwongcx.github.io/ui-kit/google-design-skills.html (`google-design-skills.html`) — Guides. Eleven public Google design skills and docs: DESIGN.md spec, Atmospheric Glass, gemini-frontend-design, extract-design-md, enhance-prompt, modern-web-guidance, a11y-debugging, the Nano Banana image guide, the Veo 3.1 video guide, the AI-era visual identity, and Learn Responsive Design. Copy copies the eleven names, one-line notes, and URLs. Discreet credit to @0xCodila. No build step.
- Design rules: https://danielwongcx.github.io/ui-kit/design-rules.html (`design-rules.html`) — Guides. Daniel's locked rules in one handbook, Version 1.1, 7 Dec 2026 (2026-12-07, Hong Kong): 60-30-10, off-white, brand ≠ primary, the spacing ladder, concentric radius, typography, CSS units, responsive techniques, including fluid limits where min() sets a maximum, max() sets a minimum, and clamp() sets both (study after @devmonirul12), motion, 齊大分留, and craft. v1.1 adds a dinggao (定稿) comparison; those notes are not locks. Copy copies the rule names, short statements, the version, and the date. `prefers-reduced-motion` and `?reduce=1` hold motion; `?motion=1` plays unless `?reduce=1` is also set. No libraries. No build step.
- Plain prompts: https://danielwongcx.github.io/ui-kit/plain-prompts.html (`plain-prompts.html`) — Guides. Twelve copyable Chinese prompt templates arranged by @SUOHA_AI from Lauren (@poteto)'s public posts, with English When and Don't lines and eight short habit plates. Not an official poteto recommendation. Copy copies one prompt, or the twelve names, bodies, and the source URL. `prefers-reduced-motion` and `?reduce=1` hold motion; `?motion=1` plays unless `?reduce=1` is also set. No libraries. No build step.
- Search bar: https://danielwongcx.github.io/ui-kit/search-bar-design.html (`search-bar-design.html`) — Guides. Handbook of the search-bar-design skill: a default search fails as a tiny box, with no suggestions, and a Go button. Pick one of ten patterns (Spotlight, Filter Chips, Expanding, Voice Search, AI Answer, Recent + Trending, Pill Search, Command Bar, Glass UI, Results Panel). Input min height 48px, debounce 150-300ms, five states, highlighted matches, and no-results alternatives. `prefers-reduced-motion` and `?reduce=1` snap motion; `?motion=1` plays unless `?reduce=1` is also set. No libraries. No build step.
- Digest: https://danielwongcx.github.io/ui-kit/digest.html
- Taste: https://danielwongcx.github.io/ui-kit/taste.html (`taste.html`) — motion / app-data / buttons+ / states / forms / cards+ patterns from taste-skill study
- Refactor UI: https://danielwongcx.github.io/ui-kit/refactor-ui.html (`refactor-ui.html`) — Guides. Interactive handbook of the Refactoring UI framework: nine parts, short original lessons, and live before/after demos. Inspired by Adam Wathan and Steve Schoger; not the book.
- Frontend: https://danielwongcx.github.io/ui-kit/frontend.html (`frontend.html`) — Guides. Interactive handbook of the frontend design/spacing/motion engine with live before/after and kinetic demos. Law 4 includes the border and the hold and own-radius phases. `FRONTEND.md` is the source guide and is downloadable from the page.
- Motion vocab: https://danielwongcx.github.io/ui-kit/motion-vocab.html (`motion-vocab.html`) — Guides. awe0’s motion prompt lexicon: nine casual phrases mapped to Count Up, Marquee, Typewriter, Stagger, Hover Lift, Morph, Easing, Ripple, and Flip Card, each with a live demo. The stock bar copies the English prompt. `prefers-reduced-motion` and `?reduce=1` hold demos at rest. No build step.
- Transition styles: https://danielwongcx.github.io/ui-kit/transition-styles.html (`transition-styles.html`) — Guides. Live handbook of eight mobile page transitions, slide, fade, zoom, shared element, modal sheet, flip, circle reveal, and card stack, each in a tappable phone frame, with reduced motion and `?reduce=1` falling back to fade, `?reduce=1` winning over `?motion=1`, and no build step.
- Four rules: https://danielwongcx.github.io/ui-kit/four-rules.html (`four-rules.html`) — Guides. Live before/after of 齊大分留 (SOROE / OOKIKU / WAKERU / AKERU): align, enlarge, separate, leave space, on one November totals plate. Study after NHK E-TV Design Ah「ならべた」. `prefers-reduced-motion` and `?reduce=1` skip the swap; `?motion=1` plays unless `?reduce=1` is also set. No build step.
- Pill padding: https://danielwongcx.github.io/ui-kit/pill-padding.html (`pill-padding.html`) — Guides. Live wrong/fixed study of Haz (@diegohaz, @ariakitjs)’s pill-button optical padding: the icon centers in the cap with 8 all around, a π strip restores the padding the curve cuts, and the same edge covers a right icon, text, and an icon alone. A /check-pill audit reads the live plate. Copy copies this page’s CSS. `prefers-reduced-motion` and `?reduce=1` snap the plate; `?motion=1` eases the change unless `?reduce=1` is also set. No build step.
- Readability: https://danielwongcx.github.io/ui-kit/typography-readability.html (`typography-readability.html`) — Guides. Six typography readability rules: body lines of 45–75 characters (sweet spot 65), cap the text not the page, long lines at line-height 1.6, align left, 16px side padding under 600px, and no orphan word alone on the last line (`text-wrap: balance` on short headings, `text-wrap: pretty` on body). The plate measures characters per line. Copy copies the canonical CSS. `prefers-reduced-motion` and `?reduce=1` snap the plate; `?motion=1` eases the change unless `?reduce=1` is also set. No build step.
- F-pattern: https://danielwongcx.github.io/ui-kit/f-pattern-ux-audit.html (`f-pattern-ux-audit.html`) — Guides. F-pattern scan audit for desktop, left-to-right, text-heavy pages: Nielsen 2006 and 2010 evidence, five FAIL/PASS rules, a review output format that is not a layout rule, and the limit that mobile, RTL, search, feeds, galleries, and dashboards scan differently. Not part of Design rules. Copy copies the audit checklist. `prefers-reduced-motion` and `?reduce=1` snap the plate; `?motion=1` eases the change unless `?reduce=1` is also set. No libraries. No build step.
- Product fonts: https://danielwongcx.github.io/ui-kit/product-fonts.html (`product-fonts.html`) — Guides. Live specimens of Instrument Serif, General Sans, Geist, Satoshi, Cal Sans, and Inter, with Fontshare ITF FFL called out for General Sans and Satoshi and Cal Sans kept to SemiBold.
- 60-30-10: https://danielwongcx.github.io/ui-kit/color-60-30-10.html (`color-60-30-10.html`) — Guides. The 60-30-10 color rule: 60% main, 30% second, 10% loud, on three product plates (FOTARO F1 Camera, TAKTO K75 Keyboard, VANTRO X1 PC Case). Boring drops the accent; loud used as a background measures over 15% and warns. The plate counts the three hexes. Copy copies the canonical CSS. `prefers-reduced-motion` and `?reduce=1` snap the plate; `?motion=1` eases the change unless `?reduce=1` is also set. Inspired by @quanovaai. No build step.
- Color by impression: https://danielwongcx.github.io/ui-kit/color-by-impression.html (`color-by-impression.html`) — Guides. Pick the impression first, then a two-color pairing. Six impressions recolor the same Harbour class plate: Trustworthy, Beginner-friendly, Intellectual, Curiosity, Erudite, and Joy of learning. Ratio 70 / 20 / 10. Compare shows three plates, with pickers when all six do not fit. Joy of learning is the only multicolor case. Related to 60-30-10, which keeps its own shares. Copy copies the skill. `prefers-reduced-motion` and `?reduce=1` snap the plate; `?motion=1` plays unless `?reduce=1` is also set. No libraries. No build step.
- Continuity: https://danielwongcx.github.io/ui-kit/continuity-ui.html (`continuity-ui.html`) — Guides. Accordion forms: nonlinear height, new rows blur in or enter with a small top-to-bottom offset, and a hierarchy change keeps the title at its start and end instead of sliding the full path. The plate is a desk-hold study with a linear comparison held at 110ms. `prefers-reduced-motion` and `?reduce=1` snap height with no blur and no offset; `?motion=1` plays unless `?reduce=1` is also set. Lines from @Kubai087. No build step.
- `DESIGN.md` (repo root) is the agent rulebook for those principles and is downloadable from the Refactor UI page.
- Learn Piano 101: https://danielwongcx.github.io/ui-kit/learn-piano-101.html (`learn-piano-101.html`) — full-viewport beginner piano film; click starts the visual GSAP timeline. GSAP and the motion runtime live in `vendor/` (no CDN, no soundtrack).
- ASCII: https://danielwongcx.github.io/ui-kit/ascii-sharks.html (`ascii-sharks.html`) — full-viewport scenes. A corner control switches **Sharks** (stackedlol ocean), **Train** (ASCII Magic viaduct steam train, halftone dots on black), and **HRTD** (original “made with 💕 by HRTD” line). Only the active scene runs. The last scene is stored in `localStorage` (`ascii-scene`); `?scene=sharks`, `?scene=train`, or `?scene=hrtd` overrides it for that visit. `?scene=ferry` and `?scene=mtr` redirect to their own pages. Sharks keep the Light / Dark palette (`ascii-sharks-theme`, `?theme=light`). The theme control hides on Train and HRTD. Engines: `vendor/ascii-sharks/ocean.js` (port of [stackedlol/ascii-sharks](https://github.com/stackedlol/ascii-sharks)), `vendor/ascii-magic/` ([ascii-magic-art](https://github.com/kailashsr38/ascii-magic-art) v1.0.2, MIT; no CDN), and `vendor/ascii-hrtd/made.js`. Optional `?sharks=thresher,hammerhead,mako,nurse`.
- Ferry: https://danielwongcx.github.io/ui-kit/ferry.html (`ferry.html`) — one full-viewport page. Original night harbour crossing on the same 192×108 halftone-dots grid and 15fps stage as the viaduct train (`vendor/ascii-ferry/harbour.js`). The vessel is Star Ferry Celestial Star: red hull, green promenade, cream cabin. Night only, no theme toggle.
- MTR: https://danielwongcx.github.io/ui-kit/mtr.html (`mtr.html`) — one full-viewport page. Original night metro on that same stage (`vendor/ascii-mtr/metro.js`): a KCR first-generation EMU, yellow cab and silver body with a thin red stripe, crosses an elevated guideway above the harbour. Night only, no theme toggle.
- Transition: https://danielwongcx.github.io/ui-kit/transition.html (`transition.html`) — Motion playground. Gallery of the 35 free transitions.dev motion recipes by Jakub Antalik, including number subtle change, to-do reorder, and magnetic slider. Light chrome (`#fdfdfd`, white cards, Inter), inline CSS/JS, a Copy control on each card. All / Essential / Text / Effects / AI filters, and the study-board timing and easing on each overlapping card. To-do reorder and magnetic slider print the official recipe timing. `prefers-reduced-motion` and `?reduce=1` hold the motion; `?motion=1` brings it back unless `?reduce=1` is also set. `transitions.html` stays in the repo and is not in the header. No build step.
- View Transitions: https://danielwongcx.github.io/ui-kit/view-transitions.html (`view-transitions.html`) — Motion playground. Driftwood, a dark travel-guide study of the CSS View Transitions API: card to page, snapshot morph, per-row names, theme wipe, share modal, and real multi-page loads (`view-transitions-lisbon.html`, `view-transitions-trips.html`). `prefers-reduced-motion` and `?reduce=1` skip the animation. No build step.
- Feels right: https://danielwongcx.github.io/ui-kit/feels-right.html (`feels-right.html`) — Motion playground. Six A/B micro-interaction rounds: spring switch, like burst, menu origin, password shake, sliding tab pill, and a delete that does not jump. `prefers-reduced-motion` and `?reduce=1` keep the quiz and skip the motion. No build step.
- Motion hierarchy: https://danielwongcx.github.io/ui-kit/motion-hierarchy.html (`motion-hierarchy.html`) — Motion playground. A fictional bank card opens as Good UI (one fade) or Great UI (blur, tab bar out, card scale, then staggered controls and transactions). `prefers-reduced-motion` and `?reduce=1` open the detail immediately. No build step.
- Atelier: https://danielwongcx.github.io/ui-kit/atelier.html (`atelier.html`) — interaction study in the locked Motion Atelier style: warm bone, dusty pastels, five bands, specimen grid. `atelier/DESIGN.md` is that style’s bible and is the file the page downloads. The repo-root `DESIGN.md` stays the Refactor UI rulebook.
- Gemini Sparkles: https://danielwongcx.github.io/ui-kit/gemini-sparkles.html (`gemini-sparkles.html`) — one full-viewport page. A single div draws three parallax sparkle layers with CSS radial gradients and a slow `background-position` loop, plus a soft blue glow. Night stage, no build step.
- Loading: https://danielwongcx.github.io/ui-kit/loading-icons.html (`loading-icons.html`) — Motion playground. Study of the 36 monochrome loaders in Ramin Nasibov’s film “still loading”: Bars, Squares, Orbit, Progress, Type, Objects. CSS and inline SVG on a dark stage. `prefers-reduced-motion` and `?reduce=1` hold a static pose. No build step.
- Collapsing header: https://danielwongcx.github.io/ui-kit/collapsing-header.html (`collapsing-header.html`) — Motion playground. A sticky inbox bar inside a demo scroller collapses on a named scroll timeline (`--page`, `animation: collapse linear both`, `animation-range: 0 6.25rem`). No scroll listeners. `@supports not (animation-timeline: scroll())` keeps the expanded bar. `prefers-reduced-motion` and `?reduce=1` snap the two heights. No build step.
- Microinteractions: https://danielwongcx.github.io/ui-kit/microinteractions.html (`microinteractions.html`) — Motion playground. Thirteen original vanilla studies after Juan Di Nella’s microinteractions.dev (MIT): text swap, hold to confirm, chevron morph, plucked underline, gooey radio, edge-aware tooltip, drag to select, resize handle, tab indicator, worm dots, drag to reorder, FAQ panel, and tick rail. Each study shows its timing. `prefers-reduced-motion` and `?reduce=1` keep the information and drop the travel; `?motion=1` brings motion back unless `?reduce=1` is also set. No build step.
- 13 microinteractions: https://danielwongcx.github.io/ui-kit/microinteractions-13.html (`microinteractions-13.html`) — Motion playground. Thirteen operable without/with comparisons after @shiv.remastered: button press, tab indicator, number counter, expanding cards, magnetic buttons, mouse spotlight, icon morph, expanding buttons, slide direction, animated sorting, drag and drop, interruptible animation, and animated undo. Locked-style differences are noted on the page. `prefers-reduced-motion` and `?reduce=1` skip travel; `?motion=1` plays unless `?reduce=1` is also set. No libraries. No build step.
- Moving UI: https://danielwongcx.github.io/ui-kit/moving-ui.html (`moving-ui.html`) — Motion playground. Six live studies from one montage: a day-to-night capsule diorama with a glass lens, a printing hours receipt under a shifting sky, a dithered comet past a headline, a five-channel mixer, morphing profile cards, and a guestbook of colored spines. Pointer, drag, and keyboard drive the interactions. `prefers-reduced-motion` and `?reduce=1` hold the cycles, skip the morph and the comet, and show a static pose. `?motion=1` restores motion unless `?reduce=1` is also set. No build step.
- Mesh gradients: https://danielwongcx.github.io/ui-kit/mesh-gradients.html (`mesh-gradients.html`) — Motion playground. Four original studies after @x6sense: a 5s lavender field morph ({acream motion}), three editorial posters whose meshes drift for 14s, a 27s iridescent glass form, and a 15s squircle tile row. `prefers-reduced-motion` and `?reduce=1` hold the last pose; `?motion=1` plays unless `?reduce=1` is also set. No build step.
- Motion craft: https://danielwongcx.github.io/ui-kit/motion-craft.html (`motion-craft.html`) — Motion playground. Three craft studies: a rule-of-three hero whose title blurs in per character, then the subtitle, then a product panel; a scroll-snap font-pairing reel; and a glassy pill navbar with a sliding indicator. `prefers-reduced-motion` and `?reduce=1` hold the stagger and the navbar demo; `?motion=1` plays unless `?reduce=1` is also set. No build step.
- Dolomites Flora: https://danielwongcx.github.io/ui-kit/dolomites-flora.html (`dolomites-flora.html`) — Motion playground. Long-form field essay on alpine wildflowers of the Dolomites: sticky elevation nav, montane through nival bands, original botanical plates, and a filterable specimen index. `prefers-reduced-motion` and `?reduce=1` hold motion; `?motion=1` plays unless `?reduce=1` is also set. No build step.
- Magazine layout: https://danielwongcx.github.io/ui-kit/magazine-layout.html (`magazine-layout.html`) — Motion playground. A resizable editorial wireframe with device presets, a width slider, a drag handle, and a live `magazine.css` panel for the active `grid-template-areas`. Study after David Mráz. `prefers-reduced-motion` and `?reduce=1` skip the region glide; `?motion=1` brings it back unless `?reduce=1` is also set. No build step.
- Style rules: https://danielwongcx.github.io/ui-kit/style-rules.html (`style-rules.html`) — Motion playground. Before/after study of a fictional API monitor, Relay: same product and prompt, agent-default indigo against locked type, palette, spacing, and components. Study after Orange AI’s StyleSeed comparison. `prefers-reduced-motion` and `?reduce=1` skip the view crossfade; `?motion=1` plays unless `?reduce=1` is also set. No build step.
- Linear vs spring: https://danielwongcx.github.io/ui-kit/linear-vs-spring.html (`linear-vs-spring.html`) — Motion playground. ZERO100 lab of the same switch, button, and sheet under a 220ms linear move and a spring: switch stiffness 600, damping 14, mass 1, knob squash from velocity; button stiffness 500, damping 12, mass 1, area conservation `Sx·Sy = 1`, then six particles; sheet stiffness 350, damping 22, mass 1.2 after a 0.09s delay. `prefers-reduced-motion` and `?reduce=1` skip overshoot, squash, particles, and the delay; `?motion=1` plays unless `?reduce=1` is also set. No build step.
- Smooth interactions: https://danielwongcx.github.io/ui-kit/smooth-interactions.html (`smooth-interactions.html`) — Motion playground. Sixteen interactive vanilla studies inspired by @dev_ya (Yanis Lebzar) and shared by @Feljoy_ix: onboarding checklist, email OTP shake & autofill, SDK code tabs, soft delete & Undo pill, commute switcher, 3D holographic checkout card, project cover import, weather curve scrubber, blur-reveal FAQ accordion, subscription pause picker, browser tab grouping, folder breadcrumb drill-in, AI streaming shimmer, API key reveal & copy, frosted-glass desk folder drag-and-drop, and keyed word-level AI rewrite. Critically damped springs, translate-only FLIP reflow, optical blur swaps, and rolling tabular numbers. `prefers-reduced-motion` and `?reduce=1` disable travel, tilt, and blur; `?motion=1` plays unless `?reduce=1` is also set. No libraries. No build step.
- Smooth interactions v2: https://danielwongcx.github.io/ui-kit/smooth-interactions-v2.html (`smooth-interactions-v2.html`) — Motion playground. Rebuild of Smooth interactions applying the six Google design skills installed in `.agents/skills/` (`gemini-frontend-design`, `design-md`, `extract-design-md`, `enhance-prompt`, `modern-web-guidance`, `a11y-debugging`): Cool Porcelain & Midnight Sapphire Atmospheric Glass palette (`.stitch/DESIGN.md`), monumental full-bleed hero with live glass weather scrubber above the fold, CSS `scroll()` progress hairline and `view()` reveals, `linear()` spring easing, native `<details>` / `::details-content` accordions with `interpolate-size: allow-keywords`, `@starting-style`, `:has()` selection, View Transitions API folder drill-in, and WCAG AA accessibility, plus a Before vs after comparison with v1. `prefers-reduced-motion` and `?reduce=1` hold motion; `?motion=1` plays unless `?reduce=1` is also set. No libraries. No build step.
- One prompt: https://danielwongcx.github.io/ui-kit/one-prompt.html (`one-prompt.html`) — Guides. Plain-language page on seeco’s (@seeconvm) X article about viral “one-prompt” Opus motion videos. Spring-timed hero, a prompt-vs-setup chart, an eight-piece studio diagram, and the piece / without it / fix table. Numbers are the article’s. No build step.
- Motion studio: https://danielwongcx.github.io/ui-kit/motion-studio.html (`motion-studio.html`) — Guides. Plain-language page on Movez’s (@0xMovez) X article, a 12-step course for turning a one-line motion prompt into a studio. Light seek(t) hero, a prompt-vs-harness chart, a four-part step diagram, and a without-it / fix table. Numbers are the article’s. No build step.
- UI aesthetic: https://danielwongcx.github.io/ui-kit/ui-aesthetic.html (`ui-aesthetic.html`) — Guides. Plain-language page on Xian’s (@Xian0063) X article, eight working principles and five AI design skills, with the article’s 15 images. Numbers and install commands are the article’s. No build step.
- Fix your life: https://danielwongcx.github.io/ui-kit/fix-life.html (`fix-life.html`) — Guides. Plain-language page on Dan Koe’s (@thedankoe) X article about changing identity in a day: first-order change, the identity loop, nine mind stages, a cybernetic steer, the flip, a one-day protocol, and a six-ring game. No build step.
- Introvert brand: https://danielwongcx.github.io/ui-kit/introvert-brand.html (`introvert-brand.html`) — Guides. Traditional Chinese diagram notes on Dan Koe’s (@thedankoe) X article How to build a personal brand as an introvert: ten sections covering the fear of falling behind, why a brand is worth doing, writing instead of becoming an influencer, brand as the door, intellectual signature, 5–10 big ideas and a topic tree, seven angles, the five yeses, and a three-step writing habit. No libraries. No build step.
- Design with AI: https://danielwongcx.github.io/ui-kit/design-with-ai.html (`design-with-ai.html`) — Guides. Plain-language page on Matt Dailey’s (@reactiverobot) two X articles about de-slopping AI design: a constraint loop, six craft moves on one surface, and a six-step loop for features that cross many screens. No build step.
- Grok Bot reel: https://danielwongcx.github.io/ui-kit/grok-bot-showreel.html (`grok-bot-showreel.html`) — Motion. Full-viewport 15s motion showreel for Grok Bot, desktop assistant: cold open, identity spark, wordmark, six easings, morph, Truchet, depth, kinetic type, and fin. One GSAP master timeline (`vendor/gsap.min.js`). `prefers-reduced-motion` holds the fin plate. No build step.
- Dub promo: https://danielwongcx.github.io/ui-kit/dub-promo-showreel.html (`dub-promo-showreel.html`) — Motion. Full-viewport 15s looping motion study of a Dub short-link promo: long URL, short pill, live clicks, analytics, partners, feature slides, and a fin CTA. One GSAP master timeline (`vendor/gsap.min.js`). `prefers-reduced-motion` holds the fin plate. No build step.
- Wave grid: https://danielwongcx.github.io/ui-kit/wave-card-grid.html (`wave-card-grid.html`) — Motion. Responsive SaaS card grid that fades, rises, and scales in as a staggered wave. Delay follows the diagonal (row + column), the row, or the column. Replay restarts the wave. `prefers-reduced-motion` shows every card at rest. GSAP (`vendor/gsap.min.js`). No build step.
- Motion prompt: https://danielwongcx.github.io/ui-kit/kinetic-typography.html (`kinetic-typography.html`) — Motion. All 264 effects from Shohei Ohtaki’s Motion Prompt gallery (MIT), vendored in `vendor/motion-prompt/` (runtime, eleven packs, `catalog-slim.json`, `codes.json`, art-style images, LICENSE). Pack chips filter the looping canvas cards. Each card’s Copy button copies that effect’s official English code text. `#008` and `#kinetic-typography` scroll to kinetic typography. `prefers-reduced-motion` and `?reduce=1` hold every card at `u = cycle * 0.35`, and `?reduce=1` wins over `?motion=1`. Packs declare no web fonts. The art-style pack draws vendored images. No build step.
- HK middle spend: https://danielwongcx.github.io/ui-kit/hk-middle-household-income-spend.html (`hk-middle-household-income-spend.html`) — Motion. Full-viewport ~16s data film on what “middle” Hong Kong households earn and spend. Censtatd proxy: median monthly income Q4 2025 (HK$30,000 all domestic; HK$40,000 economically active) and 2024/25 household expenditure (average HK$32,472; median HK$26,000). No official middle-class line. Motion Prompt effects #183, #007, #002, #005, #144, #004, #027, #071, #006, and #187, with beat cuts #017, #018, #137, #020, and #044, and a #080 highlighter on the landed figures (`vendor/motion-prompt/`). English and written Cantonese subtitles sit on every beat. Seek with `?t=`. `prefers-reduced-motion` and `?reduce=1` show static cards with those lines. No build step.
- Mebius charts: https://danielwongcx.github.io/ui-kit/mebius-free-charts.html (`mebius-free-charts.html`) — Guides. Gallery of the 62 free Mebius finance chart cards, redrawn in HTML, CSS, and SVG from each chart’s sample data. Sticky search and type filters. `prefers-reduced-motion` holds entrance motion. No build step.
- Design sites: https://danielwongcx.github.io/ui-kit/design-sites.html (`design-sites.html`) — Guides. 106 curated design-reference sites in nine categories, plus four use practices. microinteractions.dev sits in Frontend & interaction. Five Frontend & interaction entries (Snapblocks, Scroll Shaders, audiocn, Animata, Scrolltide) are React or prompt references. `#design-sites`. No build step.
- Dashboards: https://danielwongcx.github.io/ui-kit/dashboards.html (`dashboards.html`) — Guides. Two separate interactive product studies: a catalog overview with an assistant Fix-all sequence, and Settle invoices with aging, filters, and agent progress. Studies after Divan Raj and Daniel / Axion, not official products. `prefers-reduced-motion` and `?reduce=1` hold motion on the final state. No build step.
- Chart cards: https://danielwongcx.github.io/ui-kit/chart-cards.html (`chart-cards.html`) — Guides. Before / after study of a dashboard chart card: hierarchy, comparison, a two-series line, time ranges, and point selection. Not an official product. `prefers-reduced-motion` and `?reduce=1` skip the draw-in. No build step.
- Addictive story: https://danielwongcx.github.io/ui-kit/addictive-story.html (`addictive-story.html`) — Guides. Handbook of Tuan Le’s five steps — Stop, Stay, Feel, Finish, Send — with a vanilla checklist that runs one video through them.
- Asymmetry: https://danielwongcx.github.io/ui-kit/asymmetry.html (`asymmetry.html`) — Guides. Seven slides from @jamal_fu_’s Threads carousel, in the original Traditional Chinese: the opening question and answer, Game A versus Game B (90% / 10%, +1,000 / +100,000, −5,000 / −1,000, +400 / +9,100, 40,000 / 910,000, and 22.75×), eight domains of capped loss and open upside, the at-least-one-success chart for 1, 10, 30, 50, 100, 200, 300, and 500 tries, the four conditions, and the closing line. Caveats stay on the page: 99% is not a statistic, the independence assumption, correlated tries, surviving repeated failure, and risk of ruin. `prefers-reduced-motion` and `?reduce=1` show every chart at rest; `?motion=1` plays unless `?reduce=1` is also set. No libraries. No build step.
- Premium feel: https://danielwongcx.github.io/ui-kit/premium-feel.html (`premium-feel.html`) — Guides. Why premium apps feel smooth: six physics studies (button spring, pull resistance, rolling digits, drag lift, ease-out expand, drawn check). Each card opens a 1/4-speed breakdown with a graph, a With / Without comparison, and a prompt and code you can copy. `prefers-reduced-motion` and `?reduce=1` hold the motion. No build step.
- Agent system: https://danielwongcx.github.io/ui-kit/agent-design-system.html (`agent-design-system.html`) — Guides. rico’s (@_heyrico) five-layer design system an agent can follow: primitives, semantic tokens, components, blocks, and rules plus a review-screen skill. `prefers-reduced-motion` and `?reduce=1` hold motion. No build step.
- Underlay DS: https://danielwongcx.github.io/ui-kit/underlay-design-system.html (`underlay-design-system.html`) — Guides. Marcel’s (@marcelkargul) Underlay design system: violet foundations, theme, semantic tokens, elevation and state, an Inter type scale with Trim, and four rules. `prefers-reduced-motion` and `?reduce=1` hold motion. No build step.
- Onboarding: https://danielwongcx.github.io/ui-kit/onboarding.html (`onboarding.html`) — Motion. Playable motion study of a Letterly-style onboarding: pinned chrome, ink ripples, spring-born letter tiles, a curved role wheel, checklist wake, peek carousel, draft expansion, permission sheet, nudge-to-paywall crossfade, and two confetti bursts. `prefers-reduced-motion` and `?reduce=1` skip springs, punch-in, Ken Burns, and confetti. No build step.
- Prompt Spec: https://danielwongcx.github.io/ui-kit/prompt-spec.html (`prompt-spec.html`) — Guides. Reference page for copying a rules block and a system prompt that lock spacing, radius, type, and color, then name five interruptible real-UI motion primitives. Not a motion demo. No build step.
- Atelier Orb: https://danielwongcx.github.io/ui-kit/atelier-orb.html (`atelier-orb.html`) — Motion. Identity and motion study of a Canvas 2D orb: 120 Fibonacci dots, Static / Thinking / Working / Resting / Stuck, Dark and Light, six palettes plus a custom color, and a Neon toggle. `prefers-reduced-motion` freezes the orbit, snaps the morph, and stops the neon pulse. Look persists in `localStorage` (`atelier-orb-look`). Separate from the Motion Atelier page. No build step.
- Thinking loop: https://danielwongcx.github.io/ui-kit/thinking-loop.html (`thinking-loop.html`) — Motion playground. Recreates the top-left panel of a @stopslopai motion post: a 14.4s dotted loop on an off-white card. Thinking is a tilted meridian sphere. Searching is a full faint globe with a dark band sweeping across it. Reading is nine left-aligned dotted rows and a traveling cursor. Working is a folded dotted sheet with visible thickness. Writing is a continuous handwritten scribble. Done is a check built from a dotted grid about three dots thick. The check then breaks apart and the opening sphere reforms. `prefers-reduced-motion` and `?reduce=1` hold a still sphere; `?motion=1` plays unless `?reduce=1` is also set. `?t=` freezes the loop. No libraries. No build step.

No build step. Plain HTML / CSS / JS.

## Shared site header (REQUIRED on every page)

Every HTML page **MUST**:

1. Load `shared/site-header.css` in `<head>`
2. Set `<body data-page="…">` to the page id (`gallery`, `digest`, `taste`, or a new id you register)
3. Load `shared/site-header.js` with `defer` before `</body>`

Page links live **ONLY** in `shared/site-header.js` → `PAGE_LINKS`.

`PAGE_LINKS` is the top-level nav, in order. Each item is either a page `{ id, label, href }` or a category `{ id, label, children }`. Children use `{ id, label, href, group? }`. A page is listed once: top-level **or** under a category, never both.

Top-level, in order: Gallery, Taste, Digest, Guides, Motion, Stages.

**Gallery** (desktop dropdown, mobile group):

- All studies → `index.html`
- Material You → `material-you-slider.html`
- Floating input → `floating-input.html`
- Eight words → `eight-words.html`
- 16 words → `ux-words-16.html`
- Continuous transition → `continuous-transition.html`
- Kid learning → `kid-learning.html`
- Kid learning (libraries) → `kid-learning-libs.html`
- Liquid glass → `liquid-glass.html`
- DESIGN.md → `design-md.html`
- Soft delete → `soft-delete.html`
- Morph pill → `morph-pill-cta.html`
- Orbitals → `orbital-elements.html`
- Corner check → `corner-check.html`
- Lunahibi → `lunahibi.html`
- 2.5D parallax → `parallax-25d.html`
- Never lose the question → `never-lose-the-question.html`
- Scroll highlight → `apple-scroll-highlight.html`
- Dark horizon → `dark-horizon.html`
- 3-layer shadow → `3-layer-shadow.html`
- Tender silk → `tender-silk.html`
- Air Bloom → `air-bloom.html`

**Guides** (desktop two-column flyout, mobile group). `group` splits the children:

Handbooks:

- Refactor UI → `refactor-ui.html`
- Frontend → `frontend.html`
- Prompt Spec → `prompt-spec.html`
- Design with AI → `design-with-ai.html`
- UI aesthetic → `ui-aesthetic.html`
- Agent system → `agent-design-system.html`
- Underlay DS → `underlay-design-system.html`
- Premium feel → `premium-feel.html`
- Motion vocab → `motion-vocab.html`
- Transition styles → `transition-styles.html`
- Four rules → `four-rules.html`
- Pill padding → `pill-padding.html`
- Readability → `typography-readability.html`
- F-pattern → `f-pattern-ux-audit.html`
- Product fonts → `product-fonts.html`
- 60-30-10 → `color-60-30-10.html`
- Color by impression → `color-by-impression.html`
- Continuity → `continuity-ui.html`
- Launch checklist → `launch-checklist.html`
- Performance checklist → `performance-checklist.html`
- Google design skills → `google-design-skills.html`
- Design rules → `design-rules.html`
- Plain prompts → `plain-prompts.html`
- Search bar → `search-bar-design.html`

Notes:

- One prompt → `one-prompt.html`
- Motion studio → `motion-studio.html`
- Fix your life → `fix-life.html`
- Introvert brand → `introvert-brand.html`
- Mebius charts → `mebius-free-charts.html`
- Design sites → `design-sites.html`
- Dashboards → `dashboards.html`
- Chart cards → `chart-cards.html`
- Addictive story → `addictive-story.html`
- Asymmetry → `asymmetry.html`

**Motion** (desktop two-column flyout, mobile group):

Playgrounds:

- Motion prompt → `kinetic-typography.html`
- Wave grid → `wave-card-grid.html`
- Transition → `transition.html`
- View Transitions → `view-transitions.html`
- Feels right → `feels-right.html`
- Motion hierarchy → `motion-hierarchy.html`
- Atelier → `atelier.html`
- Atelier Orb → `atelier-orb.html`
- Sparkles → `gemini-sparkles.html`
- Loading → `loading-icons.html`
- Collapsing header → `collapsing-header.html`
- Microinteractions → `microinteractions.html`
- 13 microinteractions → `microinteractions-13.html`
- Moving UI → `moving-ui.html`
- Mesh gradients → `mesh-gradients.html`
- Motion craft → `motion-craft.html`
- Dolomites Flora → `dolomites-flora.html`
- Magazine layout → `magazine-layout.html`
- Style rules → `style-rules.html`
- Linear vs spring → `linear-vs-spring.html`
- Smooth interactions → `smooth-interactions.html`
- Smooth interactions v2 → `smooth-interactions-v2.html`
- Thinking loop → `thinking-loop.html`

Films:

- Onboarding → `onboarding.html`
- Grok Bot reel → `grok-bot-showreel.html`
- Dub promo → `dub-promo-showreel.html`
- Piano → `learn-piano-101.html`
- HK middle spend → `hk-middle-household-income-spend.html`

**Stages** (desktop dropdown, mobile group):

- ASCII → `ascii-sharks.html`
- Ferry → `ferry.html`
- MTR → `mtr.html`

When you add a new page:

1. Create the HTML file
2. Append a top-level item, or append a child to the category it belongs to (relative hrefs only: `name.html`). Set `group` when that category uses labeled columns.
3. Wire the shared CSS/JS + `data-page` as above
4. If `site-header.js` or `site-header.css` changed, bump the `?v=` query on every page that loads them

Category behavior, owned by the shared header:

- Desktop: the category is a button (`aria-expanded`, `aria-controls`). Click, hover on a fine pointer, or Arrow Down / Arrow Up opens the links. Escape closes and returns focus to the button. Arrow keys, Home, and End move inside the list. The current page sets `aria-current="page"` on the child and `aria-current="true"` plus `.is-active` on the category button. A category with more than 8 children that set `group` opens a two-column flyout with those group labels, not one long scrolling list.
- Mobile panel: the category is a label with its child links listed under it, and the same group labels when the flyout uses them. The category label and the current child both take the active style.
- Do not list a Guides, Motion, or Stages page again as a top-level link.

**Never** invent a one-off top nav, hardcode `https://danielwongcx.github.io/ui-kit/…` for internal page links, or duplicate header markup in each file. The JS injects the sticky header. The header also includes Copy AI prompt (`shared/copy-ai-prompt.js`, loaded by the header script), which copies a skill for the current page and is not a nav item.

## Section FAB (gallery + taste)

`shared/section-fab.css` + `shared/section-fab.js` load on the gallery (`index.html` / `ui-combo.html`) and Taste (`taste.html`).

- Sections use `.sec` with a stable `id`
- Bodies are wrapped in `.sec-body` (script does this); chevron toggles collapse
- Floating speed-dial picks `GALLERY_SECTION_LINKS` or `TASTE_SECTION_LINKS` from `data-page`

When you add a section on either page:

1. Use `<section class="sec" id="your-id">` with a `.sec-head`
2. Register it in the matching map inside `section-fab.js`
3. Keep demos self-contained; do not break digit / glow-button / palette scripts on the gallery

In-page `.lib-nav` is for **section anchors only**. Cross-page links belong in the site header.

## Identical gallery copies

`index.html` and `ui-combo.html` are byte-identical, including Color combos (`#color-combos`). After gallery edits, copy `index.html` over `ui-combo.html`.

## CSS units

New CSS follows this hierarchy. Do not mass-convert existing studies that teach named pixel values (for example iPhone polish).

1. Text, spacing, and text-tied icons → `rem`. Assume a 16px root; do not set `html { font-size: 16px }`. Spacing stays on the 4px ladder as `0.25rem` steps: `0.25 0.5 0.75 1 1.5 2 3 4 6 8`. `line-height` is unitless, or `rem` when it must match an icon box. Icon size equals line-height; icon-to-label gap is `0.5rem`.
2. Layout structure → `%`, `fr`, flex, grid, plus `max-width` in `rem`. Do not use a raw `px` width on a layout container (`width: 560px` → `width: 100%; max-width: 35rem`).
3. `clamp()` only when type or width must track the viewport.
4. Full-bleed height → `100dvh`. Never bare `100vw` for width; use `100%` or a checked `100dvw`.
5. Hairlines, borders, shadows, and small radii → `px`. Pill or growing radii → `rem` or `%`. Breakpoints and canvas/SVG strokes may stay in `px`.
6. Do not use nested `em` for `font-size`. `em` is only for padding that should scale with the local font-size.

Do not use a 100px cutoff as a ban. Small chrome (avatars, icon buttons) is not a layout container.

## UI copy

Avoid unnecessary secondary labels and descriptions. Let the layout do the explaining.

## Bug fixes

Fix a bug at its cause, reasoning from first principles and established best practice. Do not patch over the symptom.

## Do not

- Remove Digits / Buttons / Cards demos when adding themes
- Retheme those demos via page-shell palettes (palettes change `--page` / `--brand` shell only)
- Push secrets, add a bundler, or leave the shared header off a new page
