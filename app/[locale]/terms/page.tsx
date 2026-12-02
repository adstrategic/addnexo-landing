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
  const path = `/${locale}/terms`

  return {
    title: t("termsTitle"),
    description: t("termsDesc"),
    alternates: {
      canonical: `${siteUrl}${path}`,
      languages: {
        en: `${siteUrl}/en/terms`,
        es: `${siteUrl}/es/terms`,
        "x-default": `${siteUrl}/es/terms`,
      },
    },
    openGraph: {
      title: t("termsTitle"),
      description: t("termsDesc"),
      url: `${siteUrl}${path}`,
      siteName: "ADDNEXO",
      locale: locale === "es" ? "es_ES" : "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: t("termsTitle"),
      description: t("termsDesc"),
    },
  }
}

export default async function TermsRoute({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale)

  const lang = locale === "en" ? "en" : "es"
  const doc = LEGAL_CONTENT[lang].terms

  return (
    <div id="page-wrapper">
      <Navbar />
      <LegalDocumentPage doc={doc} />
      <Footer />
    </div>
  )
}
