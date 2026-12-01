/**
 * Meta Pixel dataset "addnexo".
 * Base code loads on every page. Lead fires only with a confirmed conversion.
 * https://developers.facebook.com/docs/meta-pixel/get-started
 * https://developers.facebook.com/docs/meta-pixel/implementation/conversion-tracking
 */

export const META_PIXEL_ID = "1085469227848736"

/** Official base code, pasted in <head> on every page. */
export const META_PIXEL_SCRIPT = `!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '${META_PIXEL_ID}');
fbq('track', 'PageView');`

export function trackMetaLead(eventId: string) {
  if (typeof window === "undefined" || typeof window.fbq !== "function") return
  window.fbq("track", "Lead", {}, { eventID: eventId })
}

export function trackMetaPageView() {
  if (typeof window === "undefined" || typeof window.fbq !== "function") return
  window.fbq("track", "PageView")
}
