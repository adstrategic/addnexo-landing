"use client"

import { useEffect, useState } from "react"
import {
  ChevronDown,
  ChevronRight,
  Cpu,
  ExternalLink,
  List,
  Lock,
  Mail,
  Phone,
  Scale,
  ShieldCheck,
} from "lucide-react"

import { Link } from "@/i18n/navigation"
import type { LegalDocumentData } from "@/lib/legal-content"
import { container } from "@/lib/landing-styles"
import { cn } from "@/lib/utils"

const HIGHLIGHT_ICONS = [ShieldCheck, Lock, Cpu, Scale]

export default function LegalDocumentPage({
  doc,
}: {
  doc: LegalDocumentData
}) {
  const [activeId, setActiveId] = useState<string>(
    doc.sections[0]?.id ?? ""
  )
  const [mobileTocOpen, setMobileTocOpen] = useState(false)

  useEffect(() => {
    const elements = doc.sections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => el !== null)

    if (elements.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id)
        }
      },
      {
        rootMargin: "-110px 0px -65% 0px",
        threshold: 0,
      }
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [doc.sections])

  const jumpTo = (id: string) => {
    setActiveId(id)
    setMobileTocOpen(false)
    const target = document.getElementById(id)
    if (target) {
      target.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <main className="min-h-screen bg-[#050a18] text-slate-100 selection:bg-brand-cyan/30 selection:text-white">
      {/* Header Hero Banner */}
      <section className="relative overflow-hidden border-b border-white/10 bg-[radial-gradient(ellipse_70%_50%_at_50%_0%,rgba(56,189,248,0.14)_0%,rgba(5,10,24,1)_70%)] pt-[calc(var(--nav-h)+3.5rem)] pb-14 sm:pt-[calc(var(--nav-h)+4.5rem)] sm:pb-18">
        <div className={cn(container, "max-w-[1160px]")}>
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex items-center gap-2 text-xs font-medium text-slate-400 sm:text-[13px]"
          >
            <Link href="/" className="transition-colors hover:text-white">
              {doc.breadcrumbHome}
            </Link>
            <ChevronRight className="size-3.5 text-slate-500" aria-hidden />
            <span className="text-slate-200">{doc.breadcrumbCurrent}</span>
          </nav>

          <div className="inline-flex items-center gap-2 rounded-full border border-brand-cyan/30 bg-brand-cyan/10 px-3.5 py-1.5 font-mono text-[11px] font-bold tracking-[0.06em] text-brand-cyan uppercase">
            <ShieldCheck className="size-3.5" aria-hidden />
            <span>{doc.badge}</span>
          </div>

          <h1 className="font-heading mt-4 text-[clamp(2.25rem,5vw,3.75rem)] leading-[1.06] font-black tracking-[-0.035em] text-white">
            {doc.title}
          </h1>

          <p className="mt-4 max-w-[700px] text-base leading-[1.7] text-slate-300 sm:text-lg">
            {doc.subtitle}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs font-medium text-slate-400 sm:text-sm">
            <span>{doc.effectiveDate}</span>
            <span className="text-brand-cyan/60" aria-hidden>
              ·
            </span>
            <span className="text-slate-300">{doc.lastUpdated}</span>
          </div>

          {/* 4 Protection Summary Cards */}
          <div className="mt-10">
            <h2 className="mb-4 font-mono text-xs font-bold tracking-[0.08em] text-brand-cyan uppercase">
              {doc.highlightsTitle}
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {doc.highlights.map((item, idx) => {
                const Icon = HIGHLIGHT_ICONS[idx % HIGHLIGHT_ICONS.length]
                return (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-white/12 bg-white/[0.035] p-5 backdrop-blur-md transition-colors hover:border-brand-cyan/40 hover:bg-white/[0.06]"
                  >
                    <div className="mb-3 flex size-9 items-center justify-center rounded-xl border border-brand-cyan/30 bg-brand-cyan/15 text-brand-cyan">
                      <Icon className="size-4.5" aria-hidden />
                    </div>
                    <h3 className="font-heading text-[0.98rem] font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-[1.6] text-slate-300 sm:text-[0.83rem]">
                      {item.desc}
                    </p>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Main Content + Table of Contents */}
      <section className="py-14 sm:py-20">
        <div
          className={cn(
            container,
            "max-w-[1160px] lg:grid lg:grid-cols-[270px_1fr] lg:items-start lg:gap-14 xl:grid-cols-[290px_1fr] xl:gap-16"
          )}
        >
          {/* Desktop Sticky Sidebar TOC */}
          <aside
            aria-label="Table of contents"
            className="sticky top-[96px] hidden max-h-[calc(100vh-120px)] flex-col gap-5 overflow-y-auto pr-2 lg:flex"
          >
            <div className="space-y-0.5 border-l border-white/10">
              {doc.sections.map((sec) => {
                const isActive = activeId === sec.id
                return (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() => jumpTo(sec.id)}
                    className={cn(
                      "-ml-px block w-full border-l-2 py-2 pl-4 text-left text-[13px] leading-snug transition-colors",
                      isActive
                        ? "border-brand-cyan font-bold text-brand-cyan"
                        : "border-transparent text-slate-400 hover:border-white/25 hover:text-white"
                    )}
                  >
                    {sec.number}. {sec.title}
                  </button>
                )
              })}
            </div>

            <div className="rounded-2xl border border-white/12 bg-[#0a1326] p-4">
              <p className="font-mono text-[11px] font-bold tracking-[0.06em] text-slate-400 uppercase">
                {doc.switchDocLabel}
              </p>
              <Link
                href={doc.switchDocHref}
                className="mt-1.5 inline-block text-sm font-bold text-brand-cyan transition-opacity hover:opacity-85"
              >
                {doc.switchDocTitle}
              </Link>
            </div>
          </aside>

          {/* Mobile Collapsible Jump-to-Section */}
          <div className="mb-10 lg:hidden">
            <button
              type="button"
              onClick={() => setMobileTocOpen((prev) => !prev)}
              aria-expanded={mobileTocOpen}
              className="flex w-full items-center justify-between rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3.5 text-sm font-bold text-white"
            >
              <span className="flex items-center gap-2.5">
                <List className="size-4 text-brand-cyan" aria-hidden />
                <span>{doc.jumpToSection}</span>
              </span>
              <ChevronDown
                className={cn(
                  "size-4 text-slate-300 transition-transform duration-200",
                  mobileTocOpen && "rotate-180 text-brand-cyan"
                )}
                aria-hidden
              />
            </button>

            {mobileTocOpen && (
              <div className="mt-2 rounded-xl border border-white/15 bg-[#0a1326] p-3 shadow-xl">
                <div className="flex flex-col gap-1">
                  {doc.sections.map((sec) => (
                    <button
                      key={sec.id}
                      type="button"
                      onClick={() => jumpTo(sec.id)}
                      className={cn(
                        "rounded-lg px-3 py-2 text-left text-xs font-medium transition-colors sm:text-sm",
                        activeId === sec.id
                          ? "bg-brand-cyan/15 font-bold text-brand-cyan"
                          : "text-slate-300 hover:bg-white/8 hover:text-white"
                      )}
                    >
                      {sec.number}. {sec.title}
                    </button>
                  ))}
                </div>
                <div className="mt-2 border-t border-white/10 pt-2.5 px-3">
                  <Link
                    href={doc.switchDocHref}
                    className="text-xs font-bold text-brand-cyan sm:text-sm"
                  >
                    {doc.switchDocTitle}
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* Legal Document Prose */}
          <article className="max-w-[760px]">
            <div className="space-y-4 rounded-2xl border border-white/10 bg-white/[0.025] p-6 text-[0.98rem] leading-[1.75] text-slate-200 sm:p-8">
              {doc.intro.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            <div className="mt-12 divide-y divide-white/10">
              {doc.sections.map((sec) => (
                <section
                  key={sec.id}
                  id={sec.id}
                  className="scroll-mt-28 py-10 first:pt-0"
                >
                  <div className="mb-5 flex items-baseline gap-3">
                    <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-lg border border-brand-cyan/35 bg-brand-cyan/15 font-mono text-xs font-bold text-brand-cyan">
                      {sec.number}
                    </span>
                    <h2 className="font-heading text-xl leading-snug font-extrabold tracking-[-0.02em] text-white sm:text-2xl">
                      {sec.title}
                    </h2>
                  </div>

                  <div className="space-y-4 text-[0.97rem] leading-[1.75] text-slate-300">
                    {sec.paragraphs.map((p, idx) => (
                      <p key={idx}>{p}</p>
                    ))}
                  </div>

                  {sec.bullets && sec.bullets.length > 0 && (
                    <ul className="mt-5 space-y-3">
                      {sec.bullets.map((bullet, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-3 text-[0.95rem] leading-[1.7] text-slate-200"
                        >
                          <span
                            className="mt-2.5 size-1.5 shrink-0 rounded-full bg-brand-cyan"
                            aria-hidden
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {sec.callout && (
                    <div className="mt-6 rounded-2xl border border-brand-cyan/35 bg-brand-cyan/10 p-5 text-sm leading-[1.7] font-medium text-white">
                      {sec.callout}
                    </div>
                  )}
                </section>
              ))}
            </div>

            {/* Official Corporate Contact Box */}
            <div className="mt-8 rounded-3xl border border-brand-cyan/30 bg-[#091326] p-6 shadow-[0_24px_50px_rgba(0,0,0,0.45)] sm:p-9">
              <p className="font-mono text-xs font-bold tracking-[0.08em] text-brand-cyan uppercase">
                {doc.contactCard.entity}
              </p>
              <h2 className="font-heading mt-2 text-2xl font-bold text-white">
                {doc.contactCard.heading}
              </h2>
              <p className="mt-2.5 text-sm leading-[1.7] text-slate-300 sm:text-base">
                {doc.contactCard.description}
              </p>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                  <span className="block font-mono text-[11px] font-semibold text-slate-400 uppercase">
                    {doc.contactCard.emailLegalLabel}
                  </span>
                  <a
                    href="mailto:admin@addstrategic.com"
                    className="mt-1 inline-flex items-center gap-2 text-sm font-bold text-brand-cyan hover:underline"
                  >
                    <Mail className="size-4 shrink-0" aria-hidden />
                    admin@addstrategic.com
                  </a>
                </div>

                <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                  <span className="block font-mono text-[11px] font-semibold text-slate-400 uppercase">
                    {doc.contactCard.emailGeneralLabel}
                  </span>
                  <a
                    href="mailto:adstrategicbusiness@gmail.com"
                    className="mt-1 inline-flex items-center gap-2 text-sm font-bold text-brand-cyan hover:underline"
                  >
                    <Mail className="size-4 shrink-0" aria-hidden />
                    adstrategicbusiness@gmail.com
                  </a>
                </div>

                <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                  <span className="block font-mono text-[11px] font-semibold text-slate-400 uppercase">
                    {doc.contactCard.phoneLabel}
                  </span>
                  <a
                    href="https://wa.me/17542549069"
                    target="_blank"
                    rel="noreferrer"
                    className="mt-1 inline-flex items-center gap-2 text-sm font-bold text-white hover:text-brand-cyan"
                  >
                    <Phone className="size-4 shrink-0 text-brand-cyan" aria-hidden />
                    +1 (754) 254-9069
                  </a>
                </div>

                <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                  <span className="block font-mono text-[11px] font-semibold text-slate-400 uppercase">
                    {doc.contactCard.webLabel}
                  </span>
                  <div className="mt-1 flex flex-wrap items-center gap-3 text-sm font-bold">
                    <Link
                      href="/"
                      className="text-white transition-colors hover:text-brand-cyan"
                    >
                      addnexo.com
                    </Link>
                    <span className="text-slate-500">·</span>
                    <a
                      href="https://www.addstrategic.com"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-brand-cyan hover:underline"
                    >
                      addstrategic.com
                      <ExternalLink className="size-3.5" aria-hidden />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </article>
        </div>
      </section>
    </main>
  )
}
