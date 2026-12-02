import { Button } from '@ui-sdk/react/button'
import * as stylex from '@stylexjs/stylex'
import { createFileRoute } from '@tanstack/react-router'
import {
  description,
  faqs,
  products,
  title,
  trust,
  whatsappUrl,
} from './sr12/-content'
import { DevStyleX } from './sr12/-dev-stylex'
import { SR12FAQ } from './sr12/-faq'
import fontStyles from './sr12/sr12.css?url'
import layerStyles from './sr12/sr12.layers.css?url'
import { styles } from './sr12/-styles'
import { SR12Theme } from './sr12/-theme'

const siteUrl = new URL(import.meta.env.SR12_SITE_URL || 'https://sr12.mhmtaufiq.my.id')
if (!['http:', 'https:'].includes(siteUrl.protocol))
  throw new Error('SR12_SITE_URL must use HTTP or HTTPS')
const canonical = siteUrl.origin
const socialImage = `${canonical}/og/sr12.png`

export const sr12Head = () => ({
    meta: [
      { title },
      { name: 'description', content: description },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { property: 'og:type', content: 'website' },
      { property: 'og:locale', content: 'id_ID' },
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { property: 'og:url', content: canonical },
      { property: 'og:image', content: socialImage },
      { property: 'og:image:alt', content: 'SR12 — Skincare Herbal untuk Perawatan Kulit' },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: title },
      { name: 'twitter:description', content: description },
      { name: 'twitter:url', content: canonical },
      { name: 'twitter:image', content: socialImage },
      { name: 'twitter:image:alt', content: 'SR12 — Skincare Herbal untuk Perawatan Kulit' },
    ],
    links: [
      { rel: 'canonical', href: canonical },
      {
        rel: 'preload',
        as: 'image',
        href: '/sr12-assets/hero-products-1372.avif',
        imageSrcSet:
          '/sr12-assets/hero-products-640.avif 640w, /sr12-assets/hero-products-960.avif 960w, /sr12-assets/hero-products-1372.avif 1372w',
        imageSizes: '(min-width: 768px) 40vw, 100vw',
        fetchPriority: 'high' as const,
      },
      { rel: 'stylesheet', href: layerStyles },
      { rel: 'stylesheet', href: fontStyles },
      ...(import.meta.env.DEV ? [{ rel: 'stylesheet', href: '/virtual:stylex.css' }] : []),
    ],
    scripts: [
      {
        type: 'application/ld+json',
        children: JSON.stringify({
          '@context': 'https://schema.org',
          '@graph': [
            ...products.map((product) => ({
              '@type': 'Product',
              name: product.name,
              brand: { '@type': 'Brand', name: 'SR12' },
              identifier: product.permit ?? undefined,
            })),
            {
              '@type': 'FAQPage',
              mainEntity: faqs.map((faq) => ({
                '@type': 'Question',
                name: faq.question,
                acceptedAnswer: { '@type': 'Answer', text: faq.answer },
              })),
            },
          ],
        }).replaceAll('<', String.raw`\u003c`),
      },
    ],
})

export const Route = createFileRoute('/_frontend/sr12')({
  component: SR12Page,
  head: sr12Head,
})

function Arrow() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  )
}

export function SR12Page() {
  return (
    <SR12Theme>
      <DevStyleX />
      <a href="#sr12-main" {...stylex.props(styles.link, styles.skip)}>
        Langsung ke konten
      </a>
      <main id="sr12-main" tabIndex={-1}>
        <section
          aria-labelledby="sr12-title"
          {...stylex.props(styles.container, styles.heroSection)}
        >
          <header {...stylex.props(styles.header)}>
            <div {...stylex.props(styles.brandLockup)}>
              <img
                src="/sr12-assets/logo.avif"
                alt="SR12"
                width={96}
                height={39}
                decoding="async"
                {...stylex.props(styles.logo)}
              />
            </div>
            <nav aria-label="Navigasi SR12" {...stylex.props(styles.navigation)}>
              <a href="#produk" {...stylex.props(styles.link, styles.navLink)}>
                Produk
              </a>
              <a href="#legalitas" {...stylex.props(styles.link, styles.navLink)}>
                Legalitas
              </a>
              <a href="#cara-order" {...stylex.props(styles.link, styles.navLink)}>
                Cara order
              </a>
            </nav>
          </header>
          <div {...stylex.props(styles.hero)}>
            <div>
              <p {...stylex.props(styles.eyebrow)}>MITRA RESMI SR12</p>
              <h1 id="sr12-title" {...stylex.props(styles.h1)}>
                Skincare &amp; Herbal untuk Kesehatan dan Kecantikan
              </h1>
              <p {...stylex.props(styles.paragraph, styles.subhead)}>
                Solusi perawatan wajah, tubuh, dan kesehatan keluarga berbahan dasar alami. Sudah
                terdaftar BPOM dan bersertifikat Halal untuk pemakaian harian yang aman.
              </p>
              <div {...stylex.props(styles.actions)}>
                <Button
                  render={<a href={whatsappUrl} aria-label="Konsultasi via WhatsApp" />}
                  {...stylex.props(styles.button)}
                >
                  Konsultasi via WhatsApp <Arrow />
                </Button>
                <a href="#produk" {...stylex.props(styles.link)}>
                  Lihat produk
                </a>
              </div>
            </div>
            <figure {...stylex.props(styles.heroArt)}>
              <img
                src="/sr12-assets/hero-products-1372.avif"
                srcSet="/sr12-assets/hero-products-640.avif 640w, /sr12-assets/hero-products-960.avif 960w, /sr12-assets/hero-products-1372.avif 1372w"
                sizes="(min-width: 768px) 40vw, 100vw"
                fetchPriority="high"
                decoding="async"
                alt="Rangkaian produk SR12"
                width={1372}
                height={970}
                {...stylex.props(styles.heroImage)}
              />
            </figure>
          </div>
        </section>

        <section
          id="legalitas"
          aria-labelledby="legalitas-title"
          {...stylex.props(styles.trustBand)}
        >
          <div {...stylex.props(styles.container, styles.section)}>
            <p {...stylex.props(styles.eyebrow)}>Legalitas &amp; transparansi</p>
            <h2 id="legalitas-title" {...stylex.props(styles.h2)}>
              Terdaftar Resmi, Aman Digunakan Setiap Hari
            </h2>
            <div {...stylex.props(styles.trustGrid)}>
              {trust.map((item) => (
                <article key={item.label} {...stylex.props(styles.trustItem)}>
                  <img
                    src={item.image}
                    alt={item.label}
                    width={64}
                    height={64}
                    loading="lazy"
                    decoding="async"
                    {...stylex.props(styles.trustLogo)}
                  />
                  <p {...stylex.props(styles.trustLabel)}>{item.label}</p>
                  <p {...stylex.props(styles.trustText)}>{item.text}</p>
                  <a href={item.url} {...stylex.props(styles.link, styles.source)}>
                    {item.source} <Arrow />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          id="produk"
          aria-labelledby="produk-title"
          {...stylex.props(styles.container, styles.section)}
        >
          <div {...stylex.props(styles.sectionHeading)}>
            <div>
              <p {...stylex.props(styles.eyebrow)}>Tiga pilihan untuk dikenali</p>
              <h2 id="produk-title" {...stylex.props(styles.h2)}>
                Pilihan produk SR12
              </h2>
            </div>
          </div>
          <div {...stylex.props(styles.grid)}>
            {products.map((product) => (
              <article
                key={product.id}
                aria-labelledby={`${product.id}-title`}
                {...stylex.props(styles.card)}
              >
                <figure {...stylex.props(styles.cardArt)}>
                  <img
                    src={product.image}
                    srcSet={product.imageSrcSet}
                    sizes={product.imageSrcSet ? '(min-width: 768px) 33vw, 100vw' : undefined}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    width={product.imageWidth}
                    height={product.imageHeight}
                    {...stylex.props(styles.cardImage)}
                  />
                </figure>
                <h3 id={`${product.id}-title`} {...stylex.props(styles.h3, styles.cardTitle)}>
                  {product.name}
                </h3>
              </article>
            ))}
          </div>
        </section>

        <section
          id="cara-order"
          aria-labelledby="order-title"
          {...stylex.props(styles.container, styles.section, styles.rule)}
        >
          <p {...stylex.props(styles.eyebrow)}>Satu percakapan, tiga langkah</p>
          <h2 id="order-title" {...stylex.props(styles.h2)}>
            Cara order SR12
          </h2>
          <ol {...stylex.props(styles.grid, styles.steps)}>
            <li {...stylex.props(styles.step)}>
              <span {...stylex.props(styles.stepNumber)}>1</span>
              <div>
                <strong>Pilih produk</strong>
                <p {...stylex.props(styles.paragraph)}>
                  Catat nama produk SR12 yang ingin ditanyakan.
                </p>
              </div>
            </li>
            <li {...stylex.props(styles.step)}>
              <span {...stylex.props(styles.stepNumber)}>2</span>
              <div>
                <strong>Chat kami</strong>
                <p {...stylex.props(styles.paragraph)}>
                  Gunakan pesan awal di bawah untuk bertanya harga dan cara order.
                </p>
              </div>
            </li>
            <li {...stylex.props(styles.step)}>
              <span {...stylex.props(styles.stepNumber)}>3</span>
              <div>
                <strong>Konfirmasi sebelum pesan</strong>
                <p {...stylex.props(styles.paragraph)}>
                  Kami sebagai reseller membantu memberi info produk dan pemesanan.
                </p>
              </div>
            </li>
          </ol>
        </section>

        <section
          id="faq"
          aria-labelledby="faq-title"
          {...stylex.props(styles.container, styles.section, styles.rule)}
        >
          <p {...stylex.props(styles.eyebrow)}>Sebelum memutuskan</p>
          <h2 id="faq-title" {...stylex.props(styles.h2)}>
            Pertanyaan yang sering ditanyakan
          </h2>
          <SR12FAQ />
        </section>

        <section id="kontak" aria-labelledby="contact-title" {...stylex.props(styles.contactBand)}>
          <div {...stylex.props(styles.container, styles.section)}>
            <div {...stylex.props(styles.contactInner)}>
              <div>
                <h2 id="contact-title" {...stylex.props(styles.h2, styles.contactHeading)}>
                  Chat kami via WhatsApp
                </h2>
                <p {...stylex.props(styles.paragraph)}>
                  Ada yang ingin ditanyakan? Chat kami untuk info harga dan memesan.
                </p>
              </div>
              <Button
                render={<a href={whatsappUrl} aria-label="Tanyakan produk SR12" />}
                {...stylex.props(styles.button, styles.contactButton)}
              >
                Tanyakan produk SR12 <Arrow />
              </Button>
            </div>
          </div>
        </section>
      </main>
      <div {...stylex.props(styles.sticky)}>
        <Button
          render={<a href={whatsappUrl} aria-label="Chat kami via WhatsApp" />}
          {...stylex.props(styles.button, styles.fullWidth)}
        >
          Chat kami via WhatsApp <Arrow />
        </Button>
      </div>
    </SR12Theme>
  )
}
