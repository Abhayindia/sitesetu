# SiteSetu design rules

These rules apply to every site we ship: sitesetu.pages.dev, the sample sites in `public/work`, and every client site built by `pipeline/lib/build.mjs`.
They come from these sources:
- the getlayers.ai and lumette.ai/kits references
- the Taste skill
- the ThreeUI guide
- the "Build 3D websites" guide
- the vibe-coding SaaS playbook

## 1. Taste: what makes a site look expensive
- **One wow moment per page.** Put it in the hero: a shader, a 3D object, or a bold image. Every section after it stays calm.
- **Typography:**
  - Use one display face and one text face. Never mix more than two families.
  - Headlines are big, tight and short. They wrap to at most 3 lines on desktop.
  - Body text is 16–18px, with lines no longer than about 70 characters.
- **Color:**
  - Use one brand accent on warm or cool neutrals. Two or three materials at most (for example matte, glass and grain).
  - No rainbow gradients. No pure #000 on #fff.
- **Layout:**
  - Leave generous whitespace, with section padding of at least 96px on desktop and 64px on mobile.
  - Use asymmetric grids and gapless bento grids. Don't nest cards inside cards.
- **Motion:**
  - Motion should feel weighted: ease-out, 300–700ms, small distances.
  - Reveal content on scroll once. Nothing loops forever except an ambient background.
  - Never trap or hijack scroll on mobile.
- **Copy:**
  - Write specific claims, not "elevate your business".
  - Each section gets one CTA verb. Show prices.
- **Banned AI defaults:**
  - purple-to-blue gradients
  - generic emoji icons
  - three identical feature cards
  - centered text in every section
  - lorem ipsum
  - a stock photo of a handshake

## 2. 3D and WebGL performance contract
- **Poster first.** The hero renders a static image or CSS gradient right away. 3D loads after the page has loaded and the browser is idle. It never blocks Largest Contentful Paint (LCP).
- **Lazy-load the 3D.** Use dynamic `import()` so three.js stays out of the main bundle.
- **Skip the 3D:**
  - on screens narrower than 768px
  - when `navigator.deviceMemory` is below 4
  - when `prefers-reduced-motion` is on
  - when `saveData` is on
  - when WebGL is unavailable
  - inside iframes

  In each case, keep the poster.
- **Cap the device pixel ratio at 1–1.5.** Pause rendering when the scene is off-screen (IntersectionObserver) or the tab is hidden.
- **Light with an HDRI environment and ACES tone mapping.** Use 2–3 materials. Compress models (Draco or meshopt) and keep each under 1 MB.
- **No live iframes above the fold.** Show sample sites as WebP screenshots that link to the live page.
- **Hero text is in the first HTML and never starts at opacity 0.**
  - Prerender React pages with `scripts/prerender.mjs`.
  - Animate hero copy with a transform-only CSS entrance (`.hero-rise`), not SplitText or opacity fades.
  - Anything that starts invisible delays LCP until JavaScript runs.
- **Fonts:**
  - Generated client sites use a small blocking Google Fonts stylesheet with `display=optional`. That gives no late swap and no layout shift.
  - The React sites preload the font CSS. Keep text blocks top-aligned on phones so a swap doesn't move them.
- **No full-screen SVG `feTurbulence` or big `filter: blur()` layers.** Use radial-gradient blobs that animate with transform only.
- **Measure on PageSpeed, not localhost.** Local Lighthouse on this machine is too noisy to trust: identical pages swing by thousands of ms of TBT. Deploy a Cloudflare preview branch (`wrangler pages deploy dist --branch perf-test`) and run the PageSpeed API. Preview branches send `noindex`, so their SEO score reads low.

## 3. Quality bar (the playbook)
- **Handle every UI state:** loading, empty, error and success.
- **Accessibility:**
  - Use semantic landmarks and one `h1`.
  - Give every image alt text.
  - Show visible focus rings.
  - Keep text contrast at 4.5:1 or better.
  - Make tap targets at least 44px.
- **SEO:**
  - Every page gets a title, a meta description, Open Graph tags and a canonical URL.
  - Add JSON-LD (`LocalBusiness` for client sites).
  - Ship a sitemap.
- **Secrets:** never put a secret in frontend code. Keys live only in `pipeline/.env`.
- **Plan before coding.** Verify before saying something is done, with a PageSpeed run plus a screenshot at 390px and at 1440px.

## 4. Targets (PageSpeed, mobile)
| Metric | Target |
|---|---|
| Performance | ≥ 85 (client sites ≥ 95) |
| Accessibility / Best practices / SEO | ≥ 95 |
| LCP | < 2.5 s |
| CLS | < 0.05 |
| Total blocking time | < 200 ms |

Run the audit with the PageSpeed API, using `PAGESPEED_API_KEY` from `pipeline/.env`.
