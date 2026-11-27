"use client"

import { usePathname, useSearchParams } from "next/navigation"
import { useEffect, useRef } from "react"

import { GOOGLE_ADS_ID, googleAdsConfig } from "@/lib/google-ads"

/**
 * The first pageview is sent by gtag('config'). Later client navigations
 * in the App Router do not reload the document, so we send a new config
 * hit for remarketing and attribution.
 */
export function GoogleAdsPageViews() {
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const query = searchParams.toString()
  const isFirst = useRef(true)

  useEffect(() => {
    if (isFirst.current) {
      isFirst.current = false
      return
    }

    if (typeof window.gtag !== "function") return

    const pagePath = query ? `${pathname}?${query}` : pathname

    window.gtag(
      "config",
      GOOGLE_ADS_ID,
      googleAdsConfig({
        page_path: pagePath,
        page_location: window.location.href,
      })
    )
  }, [pathname, query])

  return null
}
