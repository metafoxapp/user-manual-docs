'use client'

import { useEffect } from 'react'
import TagManager from 'react-gtm-module'

export function GoogleTagManager() {
  useEffect(() => {
    TagManager.initialize({ gtmId: 'GTM-NHRD5DBS' })
  }, [])
  return null
}
