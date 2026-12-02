import type { Metadata } from "next"
import { getTranslations, setRequestLocale } from "next-intl/server"

import Footer from "@/components/Footer"
import LegalDocumentPage from "@/components/LegalDocumentPage"
import Navbar from "@/components/Navbar"
import { getSiteUrl } from "@/lib/email-brand"
import { LEGAL_CONTENT } from "@/lib/legal-content"

type Props = {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: "seo" })
  const siteUrl = getSiteUrl()
  const path = `/${locale}/privacy`

  return {
    title: t("privacyTitle"),
    description: t("privacyDesc"),
    alternates: {
      canonical: `${siteUrl}${path}`,
      languages: {
        en: `${siteUrl}/en/privacy`,
        es: `${siteUrl}/es/privacy`,
        "x-default": `${siteUrl}/es/privacy`,
      },
    },
    openGraph: {
      title: t("privacyTitle"),
      description: t("privacyDesc"),
      url: `${siteUrl}${path}`,
      siteName: "ADDNEXO",
      locale: locale === "es" ? "es_ES" : "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: t("privacyTitle"),
      description: t("privacyDesc"),
    },
  }
}

export default async function PrivacyRoute({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale)

  const lang = locale === "en" ? "en" : "es"
  const doc = LEGAL_CONTENT[lang].privacy

  return (
    <div id="page-wrapper">
      <Navbar />
      <LegalDocumentPage doc={doc} />
      <Footer />
    </div>
  )
}
