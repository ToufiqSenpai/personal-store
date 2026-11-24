# SR12 implementation notes

Implements [#9](https://github.com/ToufiqSenpai/personal-store/issues/9) on `integration/sr12-landing`. No implementation tickets or separate worktrees were created, as requested.

## Source and verification

Copy uses the locked fact-sheet numbers and product names from #3/#9. No ingredients, prices, stock, product photos, or medical claims were invented. Missing photos are explicitly labelled; Product JSON-LD omits `image`, `offers`, and availability.

Primary database checks on 24 November 2026:

| Product                  | BPOM                                                | BPJPH                                      |
| ------------------------ | --------------------------------------------------- | ------------------------------------------ |
| SR12 MASSAGE OIL BULUS   | `NA18200103982`: no result                          | `00150077530616`: no result                |
| SR12 GOMILKU             | All three locked MD numbers returned active records | `DIY-12040001620722`: no result            |
| SR12 SKINCARE Acne Cream | `NA18220112083`: active record                      | Product name matched `ID32110004846360223` |

BPOM checks used the search form's read-only POST endpoint `/produk-dt/all`; BPJPH used `/cari/sertifikat?no_regis=…&produk=…`. “No result” is not proof of invalidity or absence of certification. The page and FAQ distinguish supplied fact-sheet numbers from records confirmed by these checks. Confirm unresolved numbers with the primary databases before publishing.

Historical network and factory information is qualified and attributed to the dated JPNN and Kontan sources from #4. Source links are rendered beside the relevant statements.

## Assets and styling

- Official logo: `https://sr12herbalskincare.co.id/logoSR12-192.png`, downloaded to `public/sr12-assets/logo.png` without recolouring.
- Playfair Display Latin variable WOFF2: Fontsource 5.3.0, self-hosted under `public/sr12-assets/`; SIL OFL is included.
- `public/og/sr12.png`: 1200×630 composition using the official logo and locked palette, not a product photo.
- StyleX 0.19.2 and UI SDK 0.1.0-beta.16 are pinned. SR12 helper filenames use TanStack Router's existing `-` ignore prefix; the route remains flat at `/sr12`.
- Semantic variables have `initial` defaults; brand values are bound only by the SR12 wrapper. Private primitives live with that binding to avoid publishing global brand defaults.
- The route owns metadata and the development StyleX stylesheet/runtime. Production StyleX CSS targets the SR12 stylesheet, not the homepage or Payload styles.
- The locked CSS Modules/namespaced-property fallback was not needed. If a future adapter upgrade fails dev HMR or production emission, retain UI SDK and use that fallback within this route only.
- Section height targets are content-driven, not fixed: proof lines and pending-verification notes must remain readable without clipping.

## Verification

- Final `bunx tsc --noEmit` and `bun run build` pass (exit 0). An initial Windows RSC temporary-directory rename failed with `EPERM`; a retry passed without deleting caches or changing the toolchain.
- Lint scoped to changed source files passes (exit 0). `bun run lint` reports two pre-existing server unsafe-assertion errors (exit 1); no server code was changed.
- Earlier temporary pre-flight checks passed for StyleX Vite 8 HMR, CSS emission/isolation, route metadata, visible FAQ/JSON-LD parity, keyboard interaction, the UI SDK agent bridge, WhatsApp prefill, and widths 1280/768/390/375px at a 900px viewport height. No persistent automated test suite was added.
- Review found the hero CTA partly covered at 375×667. Mobile spacing was reduced; the FAQ chevron now uses `data-open`, and `@layer ui-sdk` is declared in a separate route-only stylesheet. Shared styles and the font-face-only stylesheet remain unchanged.
- StyleX requires `defineMarker()` in a `.stylex.ts` module. Moving it from `-styles.ts` to `-tokens.stylex.ts` resolves the compiler error; the final production build passes.
- Final smoke checks were stopped at the user's request. Earlier checks passed before the review fixes; the final mobile spacing and chevron changes have not been rechecked in the browser.
- The Reseller's manual visual and copy review is still required. Nothing has been pushed or deployed.
