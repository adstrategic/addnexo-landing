"use client"

import { usePathname, useSearchParams } from "next/navigation"
import { useEffect, useRef } from "react"

import { trackMetaPageView } from "@/lib/meta-pixel"

/**
 * The base pixel already sends the first PageView. Client navigations in the
 * App Router do not reload the document, so later routes send their own.
 */
export function MetaPixelPageViews() {
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const query = searchParams.toString()
  const isFirst = useRef(true)

  useEffect(() => {
    if (isFirst.current) {
      isFirst.current = false
      return
    }

    trackMetaPageView()
  }, [pathname, query])

  return null
}
