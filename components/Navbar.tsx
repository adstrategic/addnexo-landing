"use client"

import Image from "next/image"
import { useEffect, useRef, useState } from "react"
import { ChevronDown } from "lucide-react"
import { useLocale, useTranslations } from "next-intl"

import { LandingButton } from "@/components/landing-button"
import { Link, usePathname, useRouter } from "@/i18n/navigation"
import { sectionHref } from "@/lib/sections"
import { cn } from "@/lib/utils"

function getNavLinks(t: ReturnType<typeof useTranslations>) {
  return [
    { label: t("navbar.flow"), href: sectionHref("flow") },
    { label: t("navbar.modules"), href: sectionHref("modules") },
    { label: t("navbar.innovation"), href: sectionHref("innovation") },
    { label: t("navbar.industries"), href: sectionHref("industries") },
    { label: t("navbar.story"), href: sectionHref("story") },
    { label: t("navbar.faq"), href: sectionHref("faq") },
  ]
}

export default function Navbar() {
  const t = useTranslations()
  const locale = useLocale()
  const router = useRouter()
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [landingsOpen, setLandingsOpen] = useState(false)
  const [mobileLandingsOpen, setMobileLandingsOpen] = useState(false)
  const desktopDropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [menuOpen])

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        desktopDropdownRef.current &&
        !desktopDropdownRef.current.contains(event.target as Node)
      ) {
        setLandingsOpen(false)
      }
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setLandingsOpen(false)
        setMenuOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    document.addEventListener("keydown", handleKeyDown)
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
      document.removeEventListener("keydown", handleKeyDown)
    }
  }, [])

  const handleNavClick = () => {
    setMenuOpen(false)
    setLandingsOpen(false)
    setMobileLandingsOpen(false)
  }

  const toggleLanguage = () => {
    router.replace(pathname, { locale: locale === "es" ? "en" : "es" })
  }

  const navLinks = getNavLinks(t)

  return (
    <>
      <header
        className={cn(
          "fixed top-0 right-0 left-0 z-[1000] h-[var(--nav-h)] bg-brand-dark transition-[box-shadow,background] duration-300",
          (scrolled || menuOpen) &&
            "bg-brand-dark/92 shadow-[0_2px_20px_rgba(0,0,0,0.28)] backdrop-blur-xl"
        )}
      >
        <div className="mx-auto flex h-full max-w-[1280px] items-center justify-between gap-3 px-4 sm:px-6 lg:gap-4 xl:px-8">
          <Link
            href="/"
            className="shrink-0"
            aria-label="ADDNEXO"
            onClick={handleNavClick}
          >
            <Image
              src="/addnexo.png"
              alt="ADDNEXO — Operating and Financial System for Distribution"
              width={160}
              height={48}
              className="h-9 w-auto object-contain sm:h-10 xl:h-12"
              priority
            />
          </Link>

          {/* Desktop Navigation (lg and above) */}
          <nav
            className="hidden items-center lg:ml-auto lg:flex lg:gap-4 xl:gap-7"
            aria-label="Main navigation"
          >
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="whitespace-nowrap text-[0.84rem] text-white/80 transition-colors hover:text-white xl:text-[0.9rem]"
                onClick={handleNavClick}
              >
                {link.label}
              </Link>
            ))}

            {/* Desktop Landings Dropdown */}
            <div className="relative" ref={desktopDropdownRef}>
              <button
                type="button"
                className="flex items-center gap-1.5 whitespace-nowrap text-[0.84rem] text-white/80 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-brand-cyan xl:text-[0.9rem]"
                onClick={() => setLandingsOpen((prev) => !prev)}
                aria-expanded={landingsOpen}
                aria-haspopup="true"
              >
                <span>{t("navbar.landings")}</span>
                <ChevronDown
                  className={cn(
                    "size-3.5 text-white/60 transition-transform duration-200",
                    landingsOpen && "rotate-180 text-brand-cyan"
                  )}
                  aria-hidden
                />
              </button>

              {landingsOpen && (
                <div className="absolute top-[calc(100%+14px)] right-0 w-72 rounded-xl border border-white/12 bg-[#0c1528]/95 p-2 shadow-[0_20px_40px_rgba(0,0,0,0.55)] backdrop-blur-xl">
                  <div className="px-3 py-1.5 text-[0.72rem] font-bold tracking-[0.08em] text-brand-cyan uppercase">
                    {t("navbar.landingsDropdown.title")}
                  </div>
                  <div className="mt-1 flex flex-col gap-1">
                    <Link
                      href="/produce"
                      onClick={handleNavClick}
                      className="flex flex-col rounded-lg px-3 py-2 text-left transition-colors hover:bg-white/8"
                    >
                      <span className="text-[0.88rem] font-bold text-white">
                        {t("navbar.landingsDropdown.produce")}
                      </span>
                      <span className="text-[0.75rem] text-white/60">
                        {t("navbar.landingsDropdown.produceDesc")}
                      </span>
                    </Link>

                    <div className="my-1 border-t border-white/8" />

                    <Link
                      href="/produce?v=cost"
                      onClick={handleNavClick}
                      className="rounded-lg px-3 py-2 text-[0.84rem] text-white/85 transition-colors hover:bg-white/8 hover:text-white"
                    >
                      {t("navbar.landingsDropdown.variantCost")}
                    </Link>

                    <Link
                      href="/produce?v=excel"
                      onClick={handleNavClick}
                      className="rounded-lg px-3 py-2 text-[0.84rem] text-white/85 transition-colors hover:bg-white/8 hover:text-white"
                    >
                      {t("navbar.landingsDropdown.variantExcel")}
                    </Link>

                    <Link
                      href="/produce?v=erp"
                      onClick={handleNavClick}
                      className="rounded-lg px-3 py-2 text-[0.84rem] text-white/85 transition-colors hover:bg-white/8 hover:text-white"
                    >
                      {t("navbar.landingsDropdown.variantErp")}
                    </Link>

                    <Link
                      href="/produce?v=voice"
                      onClick={handleNavClick}
                      className="rounded-lg px-3 py-2 text-[0.84rem] font-semibold text-brand-cyan transition-colors hover:bg-white/8 hover:text-white"
                    >
                      {t("navbar.landingsDropdown.variantVoice")}
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </nav>

          {/* Right Controls */}
          <div className="ml-auto flex shrink-0 items-center gap-3 lg:ml-4 xl:ml-6 xl:gap-4">
            <button
              type="button"
              className="rounded-md border border-white/20 px-2.5 py-1.5 text-[0.85rem] font-bold text-white/90 transition-colors hover:border-brand-cyan/50 hover:text-white active:scale-[0.97] xl:py-2 xl:text-[0.9rem]"
              onClick={toggleLanguage}
            >
              {locale === "es" ? "EN" : "ES"}
            </button>
            <LandingButton
              asChild
              variant="navCta"
              className="whitespace-nowrap max-lg:hidden lg:px-4 lg:py-2 lg:text-[0.82rem] xl:px-5 xl:py-2.5 xl:text-[0.9rem]"
            >
              <Link href="/contact">{t("navbar.requestDemo")}</Link>
            </LandingButton>
            <button
              type="button"
              className={cn(
                "flex h-9 w-9 flex-col items-center justify-center gap-1.5 rounded-lg border border-white/15 bg-white/5 p-1.5 transition-colors hover:bg-white/10 lg:hidden",
                menuOpen &&
                  "[&>span:nth-child(1)]:translate-y-[8px] [&>span:nth-child(1)]:rotate-45 [&>span:nth-child(2)]:opacity-0 [&>span:nth-child(3)]:-translate-y-[8px] [&>span:nth-child(3)]:-rotate-45"
              )}
              onClick={() => setMenuOpen((open) => !open)}
              aria-label="Menu"
              aria-expanded={menuOpen}
            >
              <span className="block h-0.5 w-5 origin-center rounded-sm bg-white transition-[transform,opacity] duration-300" />
              <span className="block h-0.5 w-5 origin-center rounded-sm bg-white transition-[transform,opacity] duration-300" />
              <span className="block h-0.5 w-5 origin-center rounded-sm bg-white transition-[transform,opacity] duration-300" />
            </button>
          </div>
        </div>
      </header>

      {/* Full-Viewport Translucent Glass Mobile/Tablet Menu (Rendered Outside Header so backdrop-blur never traps fixed positioning) */}
      <div
        className={cn(
          "fixed inset-x-0 top-[var(--nav-h)] bottom-0 z-[999] overflow-y-auto bg-[#060b19]/78 backdrop-blur-2xl transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] lg:hidden",
          menuOpen
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-3 opacity-0"
        )}
        aria-hidden={!menuOpen}
      >
        <nav
          aria-label="Mobile navigation"
          className="mx-auto flex min-h-full w-full max-w-md flex-col justify-center px-6 py-8"
        >
          <div className="flex flex-col gap-1.5 rounded-2xl border border-white/12 bg-[#0b1326]/75 p-4 shadow-[0_24px_60px_rgba(0,0,0,0.55)] backdrop-blur-xl">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={handleNavClick}
                className="rounded-xl px-4 py-3 text-base font-semibold text-white transition-colors hover:bg-white/10 hover:text-brand-cyan"
              >
                {link.label}
              </Link>
            ))}

            {/* Mobile Landings Accordion */}
            <div className="border-t border-white/10 pt-1.5">
              <button
                type="button"
                onClick={() => setMobileLandingsOpen((prev) => !prev)}
                aria-expanded={mobileLandingsOpen}
                className="flex w-full items-center justify-between rounded-xl px-4 py-3 text-base font-semibold text-brand-cyan transition-colors hover:bg-white/10"
              >
                <span>{t("navbar.landings")}</span>
                <ChevronDown
                  className={cn(
                    "size-4 transition-transform duration-200",
                    mobileLandingsOpen && "rotate-180"
                  )}
                  aria-hidden
                />
              </button>

              {mobileLandingsOpen && (
                <div className="mt-1 flex flex-col gap-1 rounded-xl border border-white/10 bg-[#060c1b]/80 p-2">
                  <Link
                    href="/produce"
                    onClick={handleNavClick}
                    className="flex flex-col rounded-lg px-3 py-2 text-left transition-colors hover:bg-white/10"
                  >
                    <span className="text-sm font-bold text-white">
                      {t("navbar.landingsDropdown.produce")}
                    </span>
                    <span className="text-xs text-slate-300">
                      {t("navbar.landingsDropdown.produceDesc")}
                    </span>
                  </Link>
                  <div className="my-0.5 border-t border-white/10" />
                  <Link
                    href="/produce?v=cost"
                    onClick={handleNavClick}
                    className="rounded-lg px-3 py-2 text-sm font-medium text-slate-200 transition-colors hover:bg-white/10 hover:text-white"
                  >
                    {t("navbar.landingsDropdown.variantCost")}
                  </Link>
                  <Link
                    href="/produce?v=excel"
                    onClick={handleNavClick}
                    className="rounded-lg px-3 py-2 text-sm font-medium text-slate-200 transition-colors hover:bg-white/10 hover:text-white"
                  >
                    {t("navbar.landingsDropdown.variantExcel")}
                  </Link>
                  <Link
                    href="/produce?v=erp"
                    onClick={handleNavClick}
                    className="rounded-lg px-3 py-2 text-sm font-medium text-slate-200 transition-colors hover:bg-white/10 hover:text-white"
                  >
                    {t("navbar.landingsDropdown.variantErp")}
                  </Link>
                  <Link
                    href="/produce?v=voice"
                    onClick={handleNavClick}
                    className="rounded-lg px-3 py-2 text-sm font-semibold text-brand-cyan transition-colors hover:bg-white/10 hover:text-white"
                  >
                    {t("navbar.landingsDropdown.variantVoice")}
                  </Link>
                </div>
              )}
            </div>

            <div className="mt-3 border-t border-white/10 pt-4">
              <LandingButton
                asChild
                variant="navCta"
                className="w-full justify-center py-3 text-base font-bold"
              >
                <Link href="/contact" onClick={handleNavClick}>
                  {t("navbar.requestDemo")}
                </Link>
              </LandingButton>
            </div>
          </div>
        </nav>
      </div>
    </>
  )
}
