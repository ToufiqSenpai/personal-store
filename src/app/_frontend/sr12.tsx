import * as stylex from '@stylexjs/stylex'
import { createFileRoute } from '@tanstack/react-router'
import {
  description,
  faqs,
  products,
  registrationNote,
  title,
  trust,
  whatsappMessage,
  whatsappUrl,
} from './sr12/-content'
import { DevStyleX } from './sr12/-dev-stylex'
import { SR12FAQ } from './sr12/-faq'
import fontStyles from './sr12/sr12.css?url'
import layerStyles from './sr12/sr12.layers.css?url'
import { styles } from './sr12/-styles'
import { SR12Theme } from './sr12/-theme'

const siteUrl = new URL(import.meta.env.SR12_SITE_URL || 'https://sr12.mhmtaufiq.com')
if (!['http:', 'https:'].includes(siteUrl.protocol))
  throw new Error('SR12_SITE_URL must use HTTP or HTTPS')
const canonical = siteUrl.origin
const socialImage = `${canonical}/og/sr12.png`

export const Route = createFileRoute('/_frontend/sr12')({
  component: SR12Page,
  head: () => ({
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
      { property: 'og:image:alt', content: 'SR12 — Skincare Herbal dari Pesisir Selatan' },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: title },
      { name: 'twitter:description', content: description },
      { name: 'twitter:url', content: canonical },
      { name: 'twitter:image', content: socialImage },
      { name: 'twitter:image:alt', content: 'SR12 — Skincare Herbal dari Pesisir Selatan' },
    ],
    links: [
      { rel: 'canonical', href: canonical },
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
              identifier: product.permit,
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
        }).replace(/</g, '\\u003c'),
      },
    ],
  }),
})

function Arrow() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  )
}

function SR12Page() {
  return (
    <SR12Theme>
      <DevStyleX />
      <a href="#sr12-main" {...stylex.props(styles.link, styles.skip)}>
        Langsung ke konten
      </a>
      <main id="sr12-main" tabIndex={-1}>
        <section aria-labelledby="sr12-title" {...stylex.props(styles.container)}>
          <header {...stylex.props(styles.header)}>
            <div {...stylex.props(styles.brandLockup)}>
              <img
                src="/sr12-assets/logo.png"
                alt="SR12 Skin Care"
                width={72}
                height={72}
                {...stylex.props(styles.logo)}
              />
              <span {...stylex.props(styles.eyebrow)}>Kenali. Pilih. Tanyakan.</span>
            </div>
            <nav aria-label="Navigasi SR12" {...stylex.props(styles.navigation)}>
              <a href="#produk" {...stylex.props(styles.link)}>
                Produk
              </a>
              <a href="#legalitas" {...stylex.props(styles.link)}>
                Legalitas
              </a>
              <a href="#cara-order" {...stylex.props(styles.link)}>
                Cara order
              </a>
            </nav>
          </header>
          <div {...stylex.props(styles.hero)}>
            <div>
              <p {...stylex.props(styles.eyebrow)}>Mengenal skincare herbal SR12</p>
              <h1 id="sr12-title" {...stylex.props(styles.h1)}>
                SR12 — Skincare Herbal dari Pesisir Selatan
              </h1>
              <p {...stylex.props(styles.paragraph, styles.subhead)}>
                SR12 itu apa? Brand skincare herbal yang didirikan perantau dari Pesisir Selatan.
                Kenali pilihan produk dan info legalitasnya sebelum memesan.
              </p>
              <div {...stylex.props(styles.actions)}>
                <a href={whatsappUrl} {...stylex.props(styles.button)}>
                  Chat via WhatsApp <Arrow />
                </a>
                <a href="#produk" {...stylex.props(styles.link)}>
                  Lihat produk
                </a>
              </div>
            </div>
            <figure {...stylex.props(styles.heroArt)}>
              <img
                src="/sr12-assets/logo.png"
                alt="Logo SR12"
                width={144}
                height={144}
                {...stylex.props(styles.heroLogo)}
              />
              <figcaption {...stylex.props(styles.artCaption)}>
                Kenali pilihannya.
                <br />
                Mulai percakapan.
              </figcaption>
            </figure>
          </div>
        </section>

        <section
          id="legalitas"
          aria-labelledby="legalitas-title"
          {...stylex.props(styles.trustBand)}
        >
          <div {...stylex.props(styles.container, styles.section)}>
            <p {...stylex.props(styles.eyebrow)}>Baca sumbernya, kenali konteksnya</p>
            <h2 id="legalitas-title" {...stylex.props(styles.h2)}>
              Legalitas dan kepercayaan SR12
            </h2>
            <div {...stylex.props(styles.trustGrid)}>
              {trust.map((item) => (
                <div key={item.label}>
                  <p {...stylex.props(styles.trustLabel)}>{item.label}</p>
                  <p {...stylex.props(styles.note)}>{item.text}</p>
                  <a href={item.url} {...stylex.props(styles.link, styles.source)}>
                    {item.source} <Arrow />
                  </a>
                </div>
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
            <p {...stylex.props(styles.note)}>
              Harga SR12? Tanyakan melalui WhatsApp.
              <br />
              Info per produk, tanpa menebak harga atau stok.
            </p>
          </div>
          <div {...stylex.props(styles.grid)}>
            {products.map((product) => (
              <article
                key={product.id}
                aria-labelledby={`${product.id}-title`}
                {...stylex.props(styles.card)}
              >
                <figure {...stylex.props(styles.productArt)}>
                  <img
                    src="/sr12-assets/logo.png"
                    alt=""
                    loading="lazy"
                    width={64}
                    height={64}
                    {...stylex.props(styles.productLogo)}
                  />
                  <figcaption {...stylex.props(styles.productCaption)}>
                    Logo SR12
                    <br />
                    Foto produk belum tersedia
                  </figcaption>
                </figure>
                <p {...stylex.props(styles.eyebrow)}>{product.category}</p>
                <h3 id={`${product.id}-title`} {...stylex.props(styles.h3)}>
                  {product.name}
                </h3>
                <p {...stylex.props(styles.paragraph)}>{product.summary}</p>
                <p {...stylex.props(styles.benefitsTitle)}>Perawatan &amp; manfaat</p>
                <ul {...stylex.props(styles.benefits)}>
                  {product.benefits.map((benefit) => (
                    <li key={benefit}>{benefit}</li>
                  ))}
                </ul>
                <p {...stylex.props(styles.note)}>Hasil dapat berbeda pada setiap orang.</p>
                <p {...stylex.props(styles.proof)}>
                  Nomor izin edar: {product.permit} · Sertifikat halal: {product.halal}
                </p>
                <p {...stylex.props(styles.note)}>{registrationNote}</p>
                <p {...stylex.props(styles.note)}>{product.verification}</p>
                <p {...stylex.props(styles.note)}>{product.halalVerification}</p>
                <a href={product.source} {...stylex.props(styles.link, styles.source)}>
                  Sumber: lembar fakta produk <Arrow />
                </a>
                <div {...stylex.props(styles.cardAction)}>
                  <a
                    href={whatsappUrl}
                    aria-label={`Tanyakan ${product.name} via WhatsApp`}
                    {...stylex.props(styles.link)}
                  >
                    Tanyakan via WhatsApp <Arrow />
                  </a>
                </div>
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
                  Kami sebagai Reseller membantu memberi info produk dan pemesanan.
                </p>
              </div>
            </li>
          </ol>
          <blockquote {...stylex.props(styles.message)}>{whatsappMessage}</blockquote>
          <div {...stylex.props(styles.actions)}>
            <a href={whatsappUrl} {...stylex.props(styles.link)}>
              Mulai chat dengan pesan ini <Arrow />
            </a>
          </div>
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
              <a href={whatsappUrl} {...stylex.props(styles.button, styles.contactButton)}>
                Tanyakan produk SR12 <Arrow />
              </a>
            </div>
            <p {...stylex.props(styles.contactNote)}>
              Halaman ini dikelola oleh Reseller individu, bukan situs milik brand SR12. Nomor
              produk mengacu pada lembar fakta; cocokkan kembali dengan database resmi sebelum
              memesan.
            </p>
          </div>
        </section>
      </main>
      <div {...stylex.props(styles.sticky)}>
        <a href={whatsappUrl} {...stylex.props(styles.button, styles.fullWidth)}>
          Chat kami via WhatsApp <Arrow />
        </a>
      </div>
    </SR12Theme>
  )
}
