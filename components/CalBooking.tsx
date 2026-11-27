"use client"

import { useEffect, useRef } from "react"

import { createLeadTransactionId, trackLeadConversion } from "@/lib/google-ads"
import { CAL_LINK } from "@/lib/site"

const CAL_ORIGIN = "https://cal.com"
const CAL_NAMESPACE = "addnexo"
const CAL_SCRIPT_SRC = "https://app.cal.com/embed/embed.js"

type CalTheme = "light" | "dark"

type CalBookingEvent = {
  detail?: {
    data?: {
      uid?: string
      email?: string
      attendees?: Array<{ email?: string }>
      booking?: {
        email?: string
        attendees?: Array<{ email?: string }>
      }
    }
  }
}

type CalCommand = {
  (...args: unknown[]): void
  q?: unknown[]
  loaded?: boolean
  ns?: Record<string, CalCommand>
}

declare global {
  interface Window {
    Cal?: CalCommand
  }
}

const CAL_SNIPPET = `(function (C, A, L) {
  var p = function (a, ar) { a.q.push(ar); };
  var d = C.document;
  C.Cal = C.Cal || function () {
    var cal = C.Cal;
    var ar = arguments;
    if (!cal.loaded) {
      cal.ns = {};
      cal.q = cal.q || [];
      var s = d.createElement("script");
      s.src = A;
      s.async = true;
      d.head.appendChild(s);
      cal.loaded = true;
    }
    if (ar[0] === L) {
      var api = function () { p(api, arguments); };
      var namespace = ar[1];
      api.q = api.q || [];
      if (typeof namespace === "string") {
        cal.ns[namespace] = cal.ns[namespace] || api;
        p(cal.ns[namespace], ar);
        p(cal, ["initNamespace", namespace]);
      } else p(cal, ar);
      return;
    }
    p(cal, ar);
  };
})(window, "${CAL_SCRIPT_SRC}", "init");`

let snippetInstalled = false
let bookingListenerReady = false

function bookingTransactionId(uid?: string): string {
  if (!uid) return createLeadTransactionId()
  const cleaned = `cal-${uid}`.replace(/[^\w:\- ]/g, "").slice(0, 64)
  return cleaned.length >= 4 ? cleaned : createLeadTransactionId()
}

function bookingEmail(event: CalBookingEvent): string | undefined {
  const data = event.detail?.data
  return (
    data?.email ||
    data?.attendees?.find((attendee) => attendee.email)?.email ||
    data?.booking?.email ||
    data?.booking?.attendees?.find((attendee) => attendee.email)?.email
  )
}

function onBookingSuccessful(event: CalBookingEvent) {
  const email = bookingEmail(event)
  void trackLeadConversion(
    bookingTransactionId(event.detail?.data?.uid),
    email ? { email } : undefined
  )
}

function ensureCal() {
  if (!snippetInstalled && !window.Cal) {
    const script = document.createElement("script")
    script.text = CAL_SNIPPET
    document.head.appendChild(script)
  }
  snippetInstalled = true

  const cal = window.Cal
  if (!cal) return null

  cal("init", CAL_NAMESPACE, { origin: CAL_ORIGIN })
  const ns = cal.ns?.[CAL_NAMESPACE]
  if (!ns) return null

  if (!bookingListenerReady) {
    bookingListenerReady = true
    ns("on", {
      action: "bookingSuccessfulV2",
      callback: onBookingSuccessful,
    })
  }

  return ns
}

export function openCalModal(theme: CalTheme = "light") {
  const ns = ensureCal()
  ns?.("modal", {
    calLink: CAL_LINK,
    config: { layout: "month_view", theme },
  })
}

function mountCalInline(element: HTMLElement, theme: CalTheme) {
  const ns = ensureCal()
  element.replaceChildren()
  ns?.("inline", {
    elementOrSelector: element,
    calLink: CAL_LINK,
    config: { layout: "month_view", theme },
  })
  ns?.("ui", {
    hideEventTypeDetails: false,
    layout: "month_view",
    theme,
  })
}

export function CalInline({
  className,
  theme = "light",
}: {
  className?: string
  theme?: CalTheme
}) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    mountCalInline(element, theme)

    return () => {
      element.replaceChildren()
    }
  }, [theme])

  return <div ref={ref} className={className} />
}
