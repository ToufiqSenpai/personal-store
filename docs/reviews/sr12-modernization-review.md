# SR12 Page — Modernization Review

- **Date:** 2026-12-01
- **Scope:** `src/app/_frontend/sr12.tsx` and its supporting files (`sr12/-styles.ts`, `sr12/-theme.tsx`, `sr12/-faq.tsx`, `sr12/sr12.css`, `sr12/-content.ts`)
- **References:** Modern Web Guidance — `optimize-image-priority`, `form-factor-adaptation`, `accessibility`, `search-hidden-content`, `respect-os-text-scale`, `color`
- **Status:** Review only. No code changes applied.

## Summary

The page is already modern in many areas: correct heading hierarchy and landmarks, a skip link, touch targets ≥ 44px, explicit `:focus-visible` styles, `prefers-reduced-motion` handling, intrinsic image dimensions (no CLS), escaped JSON-LD, safe-area padding on the sticky CTA, and layered CSS.

The remaining gaps are ordered below by impact: P0 (performance/LCP), P1 (mobile viewport, focus, semantics), P2 (typography/OS scaling, metadata), P3 (nitpicks).

Contrast was measured and passes WCAG AA: brand/cream 9.1:1, muted/cream 6.5:1, cream/CTA 10.4:1, and even the `.75` opacity hover state is 5.1:1. No color fixes required.

---

## P0 — Performance (LCP and asset weight)

### 1. The 1.5 MB hero PNG is the LCP but has no `fetchpriority` or responsive variants

`sr12.tsx:146`, asset `public/sr12-assets/hero-products.png` (1,497,899 bytes).

`optimize-image-priority` requires `fetchpriority="high"` on the LCP candidate. Today the browser guesses, and a 1.5 MB PNG delays LCP directly. Also add a preload entry to `sr12Head.links`.

```tsx
<img
  src="/sr12-assets/hero-products.png"
  srcSet="/sr12-assets/hero-products-640.avif 640w, /sr12-assets/hero-products-960.avif 960w, /sr12-assets/hero-products-1372.avif 1372w"
  sizes="(min-width: 768px) 40vw, 100vw"
  fetchPriority="high"
  decoding="async"
  alt="Rangkaian produk SR12"
  width={1372}
  height={970}
  {...stylex.props(styles.heroImage)}
/>
```

```ts
links: [
  // ...
  {
    rel: 'preload',
    as: 'image',
    href: '/sr12-assets/hero-products-1372.avif',
    fetchpriority: 'high',
  },
]
```

### 2. All assets are single large PNGs

| Asset | Size |
| --- | --- |
| `facial-wash-green-tea.png` | 506 KB |
| `acne-cream.png` | 519 KB |
| `gomilku.png` | 158 KB |
| `logo.png` | 177 KB |
| `hero-products.png` | 1.5 MB |

Product cards render at roughly one third of the container width on desktop, but the browser still downloads 1200×1200 files.

- Generate AVIF/WebP variants and use `srcSet`/`sizes`.
- Add `decoding="async"` everywhere.
- Add `loading="lazy"` to the trust logos (`sr12.tsx:170`); that section is below the fold but currently loads eagerly.

```tsx
srcSet={`${product.image}?w=480 480w, ${product.image}?w=800 800w, ${product.image}?w=1200 1200w`}
sizes="(min-width: 768px) 33vw, 100vw"
decoding="async"
```

---

## P1 — Mobile viewport and focus

### 3. `viewport-fit=cover` is missing although safe-area insets are used

`sr12.tsx:29`, `-styles.ts:364`.

Without `viewport-fit=cover`, `env(safe-area-inset-*)` resolves to `0` on iOS, so the safe-area padding is dead code and the sticky CTA can sit on the home indicator.

```ts
{ name: 'viewport', content: 'width=device-width, initial-scale=1, viewport-fit=cover' }
```

### 4. The sticky CTA can obscure a focused element (WCAG 2.4.11)

`form-factor-adaptation` requires `scroll-padding-bottom` on the scroll container equal to the bar height. Add to `sr12.layers.css`:

```css
@media (max-width: 767px) {
  html { scroll-padding-bottom: calc(88px + env(safe-area-inset-bottom, 0px)); }
}
```

### 5. `height: 100vh` on the desktop hero

`-styles.ts:17`. A fixed height prevents the hero from growing at 200% zoom or with enlarged text, so content can overlap the next section.

```ts
height: { default: 'auto', '@media (min-width: 768px)': '100dvh' },
// safer:
minHeight: { default: 'auto', '@media (min-width: 768px)': '100dvh' },
```

---

## P1 — Accessibility and semantics

### 6. Closed FAQ panels cannot be revealed by Find in Page

`-faq.tsx:26`. `keepMounted` panels are collapsed only with `height: 0`, so in-page search cannot reveal the answer text. `search-hidden-content` recommends `hidden="until-found"`. `@ui-sdk/react` already exposes the prop (`node_modules/@ui-sdk/react/dist/accordion.d.ts:14`):

```tsx
<Accordion multiple keepMounted hiddenUntilFound aria-label="FAQ SR12" ...>
```

Verify no manual `display: none` is applied to `faqPanel` (currently none, so this is safe).

### 7. `<ol>` with `listStyle: none` loses list semantics in Safari

`-styles.ts:224`. Per `accessibility`, add `role="list"` to the steps `<ol>`.

### 8. Trust logo `alt` duplicates the visible label

`sr12.tsx:170-177`. With `alt={item.label}` plus `<p>{item.label}</p>`, screen readers announce the label twice. The image is decorative relative to the adjacent text:

```tsx
alt=""
```

### 9. Nav name repeats the role name

`sr12.tsx:111`. `aria-label="Navigasi SR12"` is announced as "Navigasi SR12, navigation". Use `aria-label="SR12"` or drop the label (there is only one `nav`).

### 10. Every `<section>` is given `aria-labelledby`

`sr12.tsx:98,159,190,227,267,278`. Each labeled section becomes a `region` landmark, and the guidance treats `region` as a last resort. Keep labels only for sections that are in-page navigation targets; rely on headings elsewhere.

### 11. CTA `aria-label` duplicates the visible text

`sr12.tsx:135,290,301`. The arrow icon is already `aria-hidden="true"`, so the accessible name is already correct. Remove the redundant `aria-label`.

### 17. `<header>` is nested inside `<main>` and `<section>`, and sticky CTA sits outside any landmark

`sr12.tsx:96-122`, `299-306`.

- Placing `<header>` inside `<main>` and `<section>` strips its top-level `banner` landmark role. Move `<header>` before `<main>` as a sibling so `banner` and `main` landmarks are distinct.
- `<div {...stylex.props(styles.sticky)}>` renders outside `<main>` without a landmark wrapper (`<aside>` or `<footer>`); `accessibility` recommends placing all page content inside landmarks.

### 18. Navigation, trust items, and product cards lack `<ul>`/`<li>` list markup

`sr12.tsx:111-121`, `167-184`, `201-223`.

Only `#cara-order` uses `<ol>`. Wrapping repeated navigation links, trust items, and product cards in `<ul>`/`<li>` (with `role="list"` if `list-style: none` or `display: flex`/`grid` is used, to preserve Safari list semantics) lets screen readers announce item counts and skip lists.

---

## P2 — OS text scale and typography

### 12. All font sizes are `px`, plus `fontSize: 16` on the root

`-theme.tsx:44`, `-styles.ts:35-97`. This blocks OS text scaling. To adopt `respect-os-text-scale`:

1. Add `{ name: 'text-scale', content: 'scale' }` to `meta`.
2. Convert font sizes to `rem` (16 → `1rem`, 18 → `1.125rem`, 36 → `2.25rem`, 50 → `3.125rem`, etc.).
3. Do not set `fontSize` on the root or `html`.

Fallback is safe: Chrome/Edge 146+ applies the scale; Firefox/Safari ignore it and keep manual zoom.

### 13. `textWrap: 'pretty'` only applies to FAQ questions

`-styles.ts:295`. Add it to `paragraph`, `trustText`, and `faqAnswer`; add `balance` to `h3`/`cardTitle` so card titles do not leave a single orphaned word.

### 19. Discrete breakpoint font sizes instead of fluid `clamp()` on headings

`-styles.ts:76,85`. `h1` (`36` → `42` → `50`) and `h2` (`30` → `34`) step at fixed media queries. Once converted to `rem`, consider fluid `clamp()` (with `max <= 2.5 * min` so browser zoom still reaches 200% per WCAG 1.4.4).

---

## P2 — Metadata and SEO

### 14. `twitter:url` is not a valid card property

`sr12.tsx:39`. `og:url` already covers it. Add the missing OG dimension tags (the asset is 1200×630):

```ts
{ property: 'og:image:width', content: '1200' },
{ property: 'og:image:height', content: '630' },
{ property: 'og:image:type', content: 'image/png' },
```

### 15. The `Product` JSON-LD is too thin

`sr12.tsx:56-61`. `identifier` is not a standard Product property (valid: `sku`, `gtin`, `mpn`), and `image`, `description`, and `url` are missing. Google's Product rich result also requires `offers` or `review`. Minimum:

```ts
{
  '@type': 'Product',
  name: product.name,
  image: `${canonical}${product.image}`,
  description: product.summary,
  url: `${canonical}/#produk`,
  brand: { '@type': 'Brand', name: 'SR12' },
}
```

If prices are not published, consider dropping `Product` entirely rather than shipping markup that cannot qualify.

### 16. Deprecated font format hint

`sr12.css:6`. `format('woff2-variations')` is legacy. Use `format('woff2')` (supported by all modern browsers; `tech(variations)` optional). `font-display: swap` is already correct. Consider `<link rel="preload" as="font" type="font/woff2" crossOrigin="anonymous">` because Fraunces renders the H1 (text LCP candidate).

---

## P3 — Nitpicks

- `lang="id"` on the wrapper (`-theme.tsx:57`) is redundant; `__root.tsx:10` already sets `lang="id"` on `<html>`.
- The skip link targets `<main>`; the guidance suggests the first heading (`h1 tabindex="-1"`) so screen magnifiers follow focus.
- The three WhatsApp CTAs use three different accessible names ("Konsultasi…", "Tanyakan…", "Chat kami…"). Contextual, but the guidance recommends consistent naming for the same destination.
- No `<footer>` landmark; the contact band could be a `<footer>` if that content is site-level.
- `<figure>` without `<figcaption>` (`sr12.tsx:145-153`, `208-217`): `html` guidance advises against wrapping images in `<figure>` when no caption or self-contained reference is needed (especially product card images with `alt=""`).
- Physical property on `.skip` (`-styles.ts:373`): uses `left: 24` instead of `insetInlineStart: 24`, inconsistent with logical properties used elsewhere.
- Forced Colors Mode (`-styles.ts:56-60,139-142,221,257,287-290`): `box-shadow` on `.card` and `.faqItem` is stripped and custom `outlineColor` is overridden under `@media (forced-colors: active)`; ensure borders and focus indicators remain visible with system colors.
- FAQ chevron placement (`-styles.ts:263`): `justifyContent: 'space-between'` pushes the chevron to the far inline-end edge; keeping the indicator closer to the question text helps association on wide viewports and under screen magnification.

---

## Suggested execution order

1. **P0** — image pipeline (AVIF/WebP variants, `srcSet`/`sizes`, `fetchPriority="high"` + preload for the hero, lazy trust logos).
2. **P1 quick wins** — `viewport-fit=cover`, `scroll-padding-bottom`, `hiddenUntilFound`, `role="list"`, trust `alt=""`, nav label, drop redundant CTA labels.
3. **P1/P2 layout** — `100dvh` min-height for the hero.
4. **P2 refactor** — `rem` typography + `text-scale` meta, richer JSON-LD, OG dimensions, font format hint.
