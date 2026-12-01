/**
 * Meta Pixel dataset "addnexo".
 * Base code loads on every page. Lead fires only with a confirmed conversion.
 * https://developers.facebook.com/docs/meta-pixel/get-started
 * https://developers.facebook.com/docs/meta-pixel/implementation/conversion-tracking
 */

export const META_PIXEL_ID = "1085469227848736"

export function trackMetaLead(eventId: string) {
  if (typeof window === "undefined" || typeof window.fbq !== "function") return
  window.fbq("track", "Lead", {}, { eventID: eventId })
}

export function trackMetaPageView() {
  if (typeof window === "undefined" || typeof window.fbq !== "function") return
  window.fbq("track", "PageView")
}
