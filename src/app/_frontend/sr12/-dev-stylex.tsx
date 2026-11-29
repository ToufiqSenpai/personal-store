'use client'

import { useEffect } from 'react'

export function DevStyleX() {
  useEffect(() => {
    if (import.meta.env.DEV) void import('virtual:stylex:runtime')
  }, [])
  return null
}
