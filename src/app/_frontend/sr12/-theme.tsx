import * as stylex from '@stylexjs/stylex'
import type { ReactNode } from 'react'
import { tokens } from './-tokens.stylex'

const primitives = {
  brand: '#891B02',
  cream: '#FFFAF3',
  ink: '#20140F',
  maroon: '#7A1220',
  heading: "'Fraunces Variable', Georgia, serif",
  body: 'system-ui, sans-serif',
  space: ['4px', '8px', '12px', '16px', '24px', '32px', '48px', '64px'],
  radius: ['0px', '8px', '16px', '9999px'],
  shadow: ['0 4px 24px #20140F08', '0 8px 32px #20140F14'],
}

const theme = stylex.createTheme(tokens, {
  '--sr12-color-brand': primitives.brand,
  '--sr12-color-surface': primitives.cream,
  '--sr12-color-ink': primitives.ink,
  '--sr12-color-cta-bg': primitives.maroon,
  '--sr12-color-muted': '#6F564A',
  '--sr12-color-border': '#DDCFC1',
  '--sr12-color-card': '#FFFFFF',
  '--sr12-color-tint': '#F4E9DC',
  '--sr12-color-trust-bg': '#F4E9DC',
  '--sr12-color-trust-border': '#DDCFC1',
  '--sr12-text-heading': primitives.heading,
  '--sr12-text-body': primitives.body,
  '--sr12-space-inline': primitives.space[1],
  '--sr12-space-control': primitives.space[3],
  '--sr12-space-card': primitives.space[4],
  '--sr12-space-section': primitives.space[6],
  '--sr12-radius-card': primitives.radius[2],
  '--sr12-radius-control': primitives.radius[1],
  '--sr12-shadow-card': primitives.shadow[0],
})

const styles = stylex.create({
  root: {
    backgroundColor: tokens['--sr12-color-surface'],
    color: tokens['--sr12-color-ink'],
    fontFamily: tokens['--sr12-text-body'],
    fontSize: 16,
    lineHeight: 1.65,
    minHeight: '100dvh',
    paddingTop: 'env(safe-area-inset-top, 0px)',
    paddingBottom: {
      default: 'calc(88px + env(safe-area-inset-bottom))',
      '@media (min-width: 768px)': 0,
    },
    colorScheme: 'light',
  },
})

export function SR12Theme({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <div lang="id" {...stylex.props(theme, styles.root)}>
      {children}
    </div>
  )
}
