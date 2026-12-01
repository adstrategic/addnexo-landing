import Script from "next/script"
import { Suspense } from "react"

import { GoogleAdsPageViews } from "@/components/GoogleAdsPageViews"
import { MetaPixelPageViews } from "@/components/MetaPixelPageViews"
import { GOOGLE_ADS_ID } from "@/lib/google-ads"

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <>
      <Script id="google-ads-gtag" strategy="beforeInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          window.gtag = window.gtag || gtag;
          gtag('js', new Date());
          gtag('config', '${GOOGLE_ADS_ID}', {'allow_enhanced_conversions': true});
        `}
      </Script>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ADS_ID}`}
        strategy="beforeInteractive"
      />
      <Suspense fallback={null}>
        <GoogleAdsPageViews />
        <MetaPixelPageViews />
      </Suspense>
      {children}
    </>
  )
}
