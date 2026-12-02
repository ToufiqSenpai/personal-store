# SR12 Page — Modernization Review

- **Date:** 2026-12-01
- **Scope:** `src/app/_frontend/sr12.tsx` and its supporting files (`sr12/-styles.ts`, `sr12/-theme.tsx`, `sr12/-faq.tsx`, `sr12/sr12.css`, `sr12/-content.ts`)
- **References:** Modern Web Guidance — `optimize-image-priority`, `form-factor-adaptation`, `accessibility`, `search-hidden-content`, `respect-os-text-scale`, `color`
- **Status:** P1 items were fixed on 2026-12-02 and removed from this review. Remaining: P2, P3.

## Summary

The page is already modern in many areas: correct heading hierarchy and landmarks, a skip link, touch targets ≥ 44px, explicit `:focus-visible` styles, `prefers-reduced-motion` handling, intrinsic image dimensions (no CLS), escaped JSON-LD, safe-area padding on the sticky CTA, and layered CSS.

The remaining gaps are ordered below by impact: P2 (typography/OS scaling, metadata), P3 (nitpicks). The P1 items (mobile viewport, focus, semantics) were fixed and removed.

Contrast was measured and passes WCAG AA: brand/cream 9.1:1, muted/cream 6.5:1, cream/CTA 10.4:1, and even the `.75` opacity hover state is 5.1:1. No color fixes required.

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

1. **P2 refactor** — `rem` typography + `text-scale` meta, richer JSON-LD, OG dimensions, font format hint.
