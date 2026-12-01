/**
 * Google Ads tag AW-18558699709.
 * Conversion action: "Envío de formulario para clientes potenciales".
 *
 * The sitewide tag is loaded from the root layout. This helper sends the
 * conversion event only after a lead actually happens.
 * https://support.google.com/google-ads/answer/7548399
 * https://support.google.com/google-ads/answer/6386790
 * https://developers.google.com/tag-platform/gtagjs/reference/parameters
 */

import { trackMetaLead } from "@/lib/meta-pixel"

export const GOOGLE_ADS_ID = "AW-18558699709"

export const GOOGLE_ADS_LEAD_SEND_TO =
  "AW-18558699709/9D7tCOfd7rIdEL2RvZFF"

const CONVERSION_VALUE = 1.0
const CONVERSION_CURRENCY = "COP"
const EVENT_TIMEOUT_MS = 2000
const DEDUPE_STORAGE_KEY = "addnexo_ads_lead_ids"

/**
 * Required for enhanced conversions with the Google tag.
 * https://support.google.com/google-ads/answer/13258081
 */
export function googleAdsConfig(
  extra?: Record<string, unknown>
): Record<string, unknown> {
  return {
    allow_enhanced_conversions: true,
    ...extra,
  }
}

export type LeadUserData = {
  email?: string
  phone?: string
}

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
    fbq?: (...args: unknown[]) => void
  }
}

export function createLeadTransactionId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID()
  }

  return `lead-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`
}

function toTransactionId(raw: string): string {
  return raw.replace(/[^\w:\- ]/g, "").slice(0, 64)
}

function rememberTransaction(transactionId: string): boolean {
  try {
    const raw = sessionStorage.getItem(DEDUPE_STORAGE_KEY)
    const ids: string[] = raw ? (JSON.parse(raw) as string[]) : []
    if (ids.includes(transactionId)) return false
    ids.push(transactionId)
    sessionStorage.setItem(DEDUPE_STORAGE_KEY, JSON.stringify(ids.slice(-30)))
    return true
  } catch {
    return true
  }
}

function installGtagStub() {
  window.dataLayer = window.dataLayer || []
  if (typeof window.gtag === "function") return

  function gtag(...args: unknown[]) {
    window.dataLayer?.push(args)
  }

  const send: NonNullable<Window["gtag"]> = gtag
  window.gtag = send
  send?.("js", new Date())
  send?.("config", GOOGLE_ADS_ID, googleAdsConfig())
}

function normalizeEmail(value?: string): string | undefined {
  const email = value?.trim().toLowerCase()
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return undefined
  return email
}

/**
 * Google expects E.164 (+country code). Numbers without a country code
 * are omitted instead of guessing one.
 */
function normalizePhone(value?: string): string | undefined {
  if (!value) return undefined
  const trimmed = value.trim()
  const digits = trimmed.replace(/\D/g, "")
  if (digits.length < 8 || digits.length > 15) return undefined
  if (trimmed.startsWith("+") || digits.length >= 11) return `+${digits}`
  return undefined
}

function buildUserData(user?: LeadUserData): Record<string, string> | undefined {
  if (!user) return undefined
  const email = normalizeEmail(user.email)
  const phone = normalizePhone(user.phone)
  const data: Record<string, string> = {}
  if (email) data.email = email
  if (phone) data.phone_number = phone
  return Object.keys(data).length > 0 ? data : undefined
}

/**
 * Reports one lead conversion and resolves after Google accepts the hit,
 * or after 2s so a following navigation is not blocked.
 * https://developers.google.com/tag-platform/devguides/gtag-integration
 */
export function trackLeadConversion(
  transactionId: string,
  user?: LeadUserData
): Promise<void> {
  if (typeof window === "undefined") return Promise.resolve()

  const id = toTransactionId(transactionId)
  if (!id) return Promise.resolve()
  if (!rememberTransaction(id)) return Promise.resolve()

  installGtagStub()

  return new Promise((resolve) => {
    let settled = false
    const finish = () => {
      if (settled) return
      settled = true
      resolve()
    }

    window.setTimeout(finish, EVENT_TIMEOUT_MS)

    const userData = buildUserData(user)
    if (userData) {
      window.gtag?.("set", "user_data", userData)
    }

    trackMetaLead(id)

    window.gtag?.("event", "conversion", {
      send_to: GOOGLE_ADS_LEAD_SEND_TO,
      value: CONVERSION_VALUE,
      currency: CONVERSION_CURRENCY,
      transaction_id: id,
      event_callback: finish,
      event_timeout: EVENT_TIMEOUT_MS,
    })
  })
}
