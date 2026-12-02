export type LegalHighlight = {
  title: string
  desc: string
}

export type LegalSection = {
  id: string
  number: string
  title: string
  paragraphs: string[]
  bullets?: string[]
  callout?: string
}

export type LegalDocumentData = {
  breadcrumbHome: string
  breadcrumbCurrent: string
  badge: string
  title: string
  subtitle: string
  effectiveDate: string
  lastUpdated: string
  jumpToSection: string
  switchDocLabel: string
  switchDocTitle: string
  switchDocHref: "/privacy" | "/terms"
  highlightsTitle: string
  highlights: LegalHighlight[]
  intro: string[]
  sections: LegalSection[]
  contactCard: {
    heading: string
    entity: string
    description: string
    emailGeneralLabel: string
    emailLegalLabel: string
    phoneLabel: string
    webLabel: string
  }
}

export const LEGAL_CONTENT: Record<
  "en" | "es",
  { privacy: LegalDocumentData; terms: LegalDocumentData }
> = {
  en: {
    privacy: {
      breadcrumbHome: "Home",
      breadcrumbCurrent: "Privacy Policy",
      badge: "ADDSTRATEGIC LLC · DATA PROTECTION & PRIVACY",
      title: "Privacy Policy",
      subtitle:
        "How ADDSTRATEGIC LLC collects, protects, isolates, and processes operational, financial, voice, and commercial information across ADDNEXO.",
      effectiveDate: "Effective Date: March 19, 2026",
      lastUpdated: "Last Updated: December 1, 2026",
      jumpToSection: "Jump to section",
      switchDocLabel: "Related Legal Document",
      switchDocTitle: "Read Terms of Service →",
      switchDocHref: "/terms",
      highlightsTitle: "How Your Business & Data Are Protected",
      highlights: [
        {
          title: "100% Your Business Data",
          desc: "Your suppliers, grower invoices, lot landed costs, customer lists, and margins remain strictly your company's property.",
        },
        {
          title: "Zero Sale of Trade Secrets",
          desc: "ADDSTRATEGIC LLC never sells, rents, or shares your supplier sources, buyer lists, or pricing with third parties or competitors.",
        },
        {
          title: "Private Voice & AI Processing",
          desc: "Your voice commands, assistant queries, and dock quality photos are never used to train public or shared AI models.",
        },
        {
          title: "Encrypted & Role-Isolated",
          desc: "Protected with TLS/HTTPS encryption in transit, hashed credentials, role-based access controls, and workspace isolation.",
        },
      ],
      intro: [
        'ADDSTRATEGIC LLC ("AddStrategic", "ADDNEXO", "we", "us", or "our") is committed to protecting your privacy and the commercial confidentiality of your distribution operation. This Privacy Policy explains what personal and business information we collect, how we use and safeguard it, with whom we share it, and the rights available to you.',
        'This Privacy Policy applies to the ADDNEXO marketing website (addnexo.com), campaign landing pages, diagnostic and demo scheduling forms, web and mobile SaaS applications, voice-operated modules, conversational AI assistant, AI quality reporting tools, and related services operated by ADDSTRATEGIC LLC (collectively, the "Service"). By accessing or using the Service, you acknowledge the practices described in this Privacy Policy.',
      ],
      sections: [
        {
          id: "information-we-collect",
          number: "1",
          title: "Information We Collect",
          paragraphs: [
            "We collect only the information reasonably necessary to onboard your team, operate your distribution workflows, deliver support, and maintain platform security:",
          ],
          bullets: [
            "Account & Registration Information: Full name, business email address, phone number, company name, industry segment, user role, and password (stored strictly in cryptographically hashed form).",
            "Operational & Financial ERP Records: Purchase orders, supplier and grower records, inbound lots, associated landed-cost bills (freight, customs, brokerage, cold storage, insurance, handling, shrink), inventory movements, customer orders, dispatches, invoices, and accounts receivable/payable records entered by your team.",
            "Voice Commands, AI Queries & Quality Photos: Audio or speech transcripts submitted when creating records by voice, operational questions asked to the ADDNEXO Conversational Assistant, and timestamped merchandise photos uploaded to generate receiving or shipping AI quality reports.",
            "Diagnostic & Demo Request Information: Name, company name, email or phone number, industry, and operational challenges submitted via our contact forms (/api/email) or scheduled directly via Cal.com.",
            "Billing & Payment Data: Subscription billing details processed directly by PCI-DSS compliant payment processors (such as Stripe or PayPal). ADDSTRATEGIC LLC does not store full credit or debit card numbers on its servers.",
            "Technical & Usage Data: IP address, browser type, device/operating system, session logs, pages visited, campaign attribution parameters (such as URL variant or UTM tags), and security audit events.",
          ],
        },
        {
          id: "how-we-use-information",
          number: "2",
          title: "How We Use Your Information",
          paragraphs: [
            "ADDSTRATEGIC LLC processes collected information strictly for legitimate business and operational purposes:",
          ],
          bullets: [
            "To provision, operate, and maintain your organization's ADDNEXO workspace across purchasing, lot inventory, dispatch, billing, collections, and financial dashboards.",
            "To calculate real-time landed costs, shrink impact, and lot-level gross margins based on the records your team inputs.",
            "To convert voice commands into structured ERP documents, answer your authorized users' questions via the AI Assistant, and assemble downloadable/sendable AI quality inspection documents.",
            "To schedule and conduct requested product demonstrations and 15-to-30-minute operational diagnostic calls, and send transactional confirmations.",
            "To process subscription payments, send billing receipts, authenticate users, detect unauthorized access, prevent abuse, and comply with applicable U.S. tax and legal obligations.",
          ],
        },
        {
          id: "confidentiality-and-ai",
          number: "3",
          title: "Commercial Confidentiality, Voice & AI Data Protection",
          paragraphs: [
            "We understand that in wholesale distribution, produce importing, and inventory-intensive industries, your supplier relationships, landed costs, shrink rates, and customer pricing are sensitive trade secrets.",
            "Voice inputs, dock inspection photographs, and conversational prompts submitted by your authorized users are processed solely to return results within your own ADDNEXO account.",
          ],
          callout:
            "Strict Isolation Guarantee: ADDSTRATEGIC LLC never sells your personal or operational data, never exposes your suppliers, costs, or customer lists to other ADDNEXO customers, and never uses your proprietary ERP records, voice commands, or photos to train public AI models.",
        },
        {
          id: "buyer-outreach-data",
          number: "4",
          title: "Automated Buyer Outreach & Commercial Communications",
          paragraphs: [
            "When you activate ADDNEXO's Buyer Outreach module, the platform helps filter business-to-business industry buyer records and dispatches company presentations, daily price lists, and product availability updates according to the cadence and lists configured by your company.",
            "Recipient contact preferences, unsubscribes, and delivery logs are recorded so your commercial team can honor opt-out requests and maintain compliant B2B communication practices.",
          ],
        },
        {
          id: "how-we-share-information",
          number: "5",
          title: "How We Share Information & Trusted Sub-Processors",
          paragraphs: [
            "ADDSTRATEGIC LLC does not sell, rent, or trade your personal information. We share data only with vetted infrastructure and service providers strictly necessary to deliver the Service, bound by confidentiality and security obligations:",
          ],
          bullets: [
            "Cloud Hosting & Database Infrastructure: Secure U.S.-based cloud servers and database storage providers hosting the platform and encrypted backups.",
            "Payment Processors: Stripe and/or PayPal for subscription billing and payment card processing.",
            "Transactional Email & Scheduling Providers: Resend (for transactional notifications, demo confirmations, and configured business emails) and Cal.com (when you choose to book a calendar slot directly).",
            "AI & Speech Infrastructure: Enterprise API providers used strictly to transcribe voice commands, generate quality summaries, and run grounded assistant queries without retaining data for model training.",
            "Legal Compliance & Business Protection: When required by subpoena, court order, or applicable law, or when strictly necessary to protect the rights, safety, and security of ADDSTRATEGIC LLC, our customers, or the public.",
          ],
        },
        {
          id: "data-security",
          number: "6",
          title: "Data Security & Organizational Safeguards",
          paragraphs: [
            "We implement technical and organizational safeguards designed to protect your personal and operational records against unauthorized access, alteration, disclosure, or destruction. These measures include:",
          ],
          bullets: [
            "Encryption of all data in transit using industry-standard TLS/HTTPS protocols.",
            "Cryptographic password hashing and session authentication controls.",
            "Role-based access controls (RBAC) allowing administrators to restrict warehouse, sales, purchasing, and accounting permissions by user seat.",
            "Logical tenant isolation separating each customer organization's operational and financial records.",
          ],
          callout:
            "While we maintain rigorous industry-standard safeguards, no internet transmission or cloud storage system can be guaranteed 100% immune from sophisticated cyber threats. Customers are responsible for safeguarding their user credentials and immediately reporting any suspected unauthorized access.",
        },
        {
          id: "data-retention",
          number: "7",
          title: "Data Retention & Account Deletion",
          paragraphs: [
            "We retain your account profile and operational ERP records for as long as your organization maintains an active ADDNEXO account, enabling continuous lot traceability and historical margin comparison.",
            "If you submit a diagnostic or demo inquiry without becoming a subscriber, we retain your contact inquiry only as long as reasonably needed to follow up on your request and maintain commercial correspondence records.",
            "Upon account termination or verified written request from your account administrator, we will delete or de-identify your workspace data within a reasonable operational timeframe, except for billing, invoice, and transaction records which are retained for at least seven (7) years to comply with tax, accounting, and legal obligations.",
          ],
        },
        {
          id: "cookies-and-tracking",
          number: "8",
          title: "Cookies, Campaign Attribution & Analytics",
          paragraphs: [
            "We use essential cookies and similar browser technologies to keep your session authenticated, remember language preferences (/en and /es), protect forms from abuse, and measure marketing performance (including Google Ads / Analytics conversion events when you submit a diagnostic request).",
            "Embedded third-party media or widgets (such as Cal.com booking embeds or Loom/YouTube product walkthroughs) may set their own functional cookies when you interact with them. You may disable non-essential cookies in your browser settings, though core authentication features require essential cookies to operate.",
          ],
        },
        {
          id: "your-rights",
          number: "9",
          title: "Your Privacy Rights & Choices",
          paragraphs: [
            "Depending on your jurisdiction (including applicable U.S. state privacy laws and international data protection frameworks), you may have the right to:",
          ],
          bullets: [
            "Request access to and a copy of the personal and business data associated with your account.",
            "Correct inaccurate or incomplete registration or profile information.",
            "Export your operational records (such as customers, suppliers, lots, and invoices) in standard structured formats.",
            "Request deletion of your personal data or closure of your account, subject to mandatory legal retention requirements.",
            "Opt out of non-essential marketing communications at any time while continuing to receive critical transactional or security notices.",
          ],
          callout:
            "To exercise any of these privacy rights, email us at admin@addstrategic.com or adstrategicbusiness@gmail.com. We verify requester authority before fulfilling account-level data requests to protect your company against unauthorized disclosure.",
        },
        {
          id: "childrens-privacy",
          number: "10",
          title: "Children's Privacy",
          paragraphs: [
            "ADDNEXO is a business-to-business (B2B) commercial platform intended exclusively for adults aged eighteen (18) and older. We do not knowingly collect personal information from minors under 18. If we learn that information from a minor has been submitted, we will delete it promptly.",
          ],
        },
        {
          id: "international-transfers",
          number: "11",
          title: "International Data Transfers",
          paragraphs: [
            "ADDSTRATEGIC LLC is headquartered and operates in the United States. If you access ADDNEXO from Latin America (including Colombia, Mexico, Peru, Chile, or Central America) or any other region outside the United States, your information will be transferred to, stored, and processed in the United States.",
            "By using the Service, you understand that your data is transferred to our U.S. infrastructure, where we apply consistent contractual and technical security protections in accordance with applicable law.",
          ],
        },
        {
          id: "changes-and-contact",
          number: "12",
          title: "Changes to This Policy & Contact Us",
          paragraphs: [
            "We may update this Privacy Policy periodically to reflect new product capabilities, security enhancements, or regulatory requirements. If we make material changes, we will notify active customers by email or prominent notice within the Service at least fourteen (14) days before the changes take effect.",
          ],
        },
      ],
      contactCard: {
        heading: "Privacy & Data Protection Contact",
        entity: "ADDSTRATEGIC LLC — ADDNEXO",
        description:
          "For privacy requests, data exports, security disclosures, or questions regarding how ADDNEXO protects your operational records:",
        emailGeneralLabel: "Commercial & Support",
        emailLegalLabel: "Privacy & Legal Inquiries",
        phoneLabel: "Direct Phone & WhatsApp",
        webLabel: "Corporate Websites",
      },
    },
    terms: {
      breadcrumbHome: "Home",
      breadcrumbCurrent: "Terms of Service",
      badge: "ADDSTRATEGIC LLC · COMMERCIAL SAAS AGREEMENT",
      title: "Terms of Service",
      subtitle:
        "Clear rules governing access to ADDNEXO, safeguarding your company's operational data while establishing fair commercial, AI, and liability boundaries.",
      effectiveDate: "Effective Date: March 19, 2026",
      lastUpdated: "Last Updated: December 1, 2026",
      jumpToSection: "Jump to section",
      switchDocLabel: "Related Legal Document",
      switchDocTitle: "Read Privacy Policy →",
      switchDocHref: "/privacy",
      highlightsTitle: "Key Commitments & Mutual Protections",
      highlights: [
        {
          title: "You Own Your Records",
          desc: "Your company retains 100% ownership of all lots, supplier invoices, customer records, and financial data stored in ADDNEXO.",
        },
        {
          title: "Transparent Licensing",
          desc: "Predictable per-user subscriptions with no hidden implementation fees under active offers and 30 days' notice before price changes.",
        },
        {
          title: "Human-in-the-Loop AI",
          desc: "Voice commands, AI assistant insights, and quality reports accelerate operations while keeping final commercial verification with your team.",
        },
        {
          title: "Clear U.S. Legal Framework",
          desc: "Operated by ADDSTRATEGIC LLC under the laws of the State of Delaware with clear operational and liability protections.",
        },
      ],
      intro: [
        'Please read these Terms of Service ("Terms", "Agreement") carefully before accessing or using the ADDNEXO website (addnexo.com), campaign landing pages, diagnostic consultations, web application, mobile interfaces, voice-operated tools, or related services (collectively, the "Service") operated by ADDSTRATEGIC LLC ("AddStrategic", "ADDNEXO", "we", "us", or "our").',
        'By registering an account, requesting a diagnostic or demo, or using any part of the Service, you confirm that you are at least eighteen (18) years old, have read and understood these Terms, and agree to be bound by them. If you access or use ADDNEXO on behalf of a distributor, wholesaler, importer, exporter, or other legal entity ("Customer"), you represent and warrant that you have full legal authority to bind that entity to this Agreement.',
        "If you do not agree to these Terms, you must not access or use the Service.",
      ],
      sections: [
        {
          id: "description-of-service",
          number: "1",
          title: "Description of Service",
          paragraphs: [
            "ADDNEXO is a cloud-based business-to-business Software as a Service (SaaS) operating and financial platform engineered for wholesale produce distributors, food distributors, importers/exporters, and inventory-intensive businesses. Depending on your active plan and configuration, the Service includes:",
          ],
          bullets: [
            "Core ERP & Traceability Modules: Procurement, purchase orders, lot-level perishable and general inventory, warehouse movements, customer orders, guided dispatch, invoicing, accounts receivable, accounts payable, and executive dashboards.",
            "Landed Cost & Lot Economics Engine: Allocation of purchase invoices alongside freight, customs, brokerage, insurance, cold storage, handling, and shrink/spoilage to calculate unit costs and margins.",
            "Voice-Assisted Operations & Conversational AI Assistant: Speech-driven creation of operational records and plain-language business analytics grounded in your workspace data.",
            "AI Receiving & Shipping Quality Reports: Photo-assisted condition documentation formatted into downloadable or sendable inspection reports.",
            "Automated Buyer Outreach: Scored industry buyer list filtering, automated company presentation emails, and daily price/availability broadcasts.",
          ],
        },
        {
          id: "accounts-and-security",
          number: "2",
          title: "Eligibility, Accounts & Seat Security",
          paragraphs: [
            "2.1 Accurate Registration. To access the production platform, Customer must establish an organization account and provision authorized user seats. You agree to provide accurate, current, and complete corporate and contact information and keep it updated.",
            "2.2 Credential Confidentiality. Customer and each authorized user are solely responsible for maintaining the confidentiality of login credentials and restricting access to authorized devices. User seats are assigned to specific named individuals and may not be shared simultaneously across multiple individuals without authorization.",
            "2.3 Account Activity & Breach Notification. Customer accepts full responsibility for all operational entries, purchase orders, dispatches, invoices, voice commands, and emails executed under its user accounts. You must notify ADDSTRATEGIC LLC immediately at admin@addstrategic.com upon suspecting any unauthorized access or security incident.",
          ],
        },
        {
          id: "subscriptions-and-billing",
          number: "3",
          title: "Subscription Plans, Seat Licensing & Billing",
          paragraphs: [
            "3.1 Per-User Subscription Model. Access to the ADDNEXO production platform is licensed on a per-user subscription basis (for example, published per-user monthly rates on applicable commercial or campaign offers, or custom enterprise agreements signed in writing with ADDSTRATEGIC LLC).",
            "3.2 Advance Billing & Automatic Renewal. Subscription fees are billed in advance on a monthly or annual cycle. Unless canceled prior to the end of the current billing period, subscriptions automatically renew for successive periods of equal length at the then-applicable rate, and you authorize our payment processors to charge your designated payment method.",
            "3.3 Payment Processing & Taxes. Payments are processed through PCI-compliant third-party providers (such as Stripe or PayPal). Fees are exclusive of applicable federal, state, local, or foreign sales, use, or value-added taxes, which remain Customer's responsibility.",
            "3.4 Failed Payments & Price Updates. If a scheduled charge fails, we will notify you and attempt collection; accounts remaining past due may be restricted or suspended until settled (without deleting your underlying records during temporary suspension). ADDSTRATEGIC LLC reserves the right to adjust subscription pricing upon at least thirty (30) days' advance notice prior to your next renewal cycle.",
          ],
        },
        {
          id: "demos-implementation-custom",
          number: "4",
          title: "Demos, Diagnostic Calls, Onboarding & Custom Development",
          paragraphs: [
            "4.1 Free Demonstrations & Diagnostic Calls. Product demonstrations and 15-to-30-minute operational diagnostic sessions are provided free of charge to evaluate operational fit and identify potential landed-cost or workflow gaps.",
            "4.2 Standard Implementation. Under ADDNEXO's current commercial offer, standard onboarding and configuration (importing active catalog items, suppliers, customers, and configuring standard cost categories) are included with no separate implementation fee unless explicitly stated otherwise in a written order.",
            "4.3 Custom Software Extensions. As a software engineering company, ADDSTRATEGIC LLC may design and develop custom workflows, specialized reports, or third-party integrations requested by Customer. Unless expressly agreed otherwise in a separate signed contract, all underlying code, architecture, and platform enhancements developed by ADDSTRATEGIC LLC remain the exclusive intellectual property of ADDSTRATEGIC LLC, licensed to Customer as part of its active ADDNEXO subscription.",
          ],
        },
        {
          id: "customer-data-ownership",
          number: "5",
          title: "Customer Content & Data Ownership",
          paragraphs: [
            "5.1 Full Ownership Retained by Customer. You retain 100% ownership of all business records, supplier lists, grower invoices, lot numbers, landed-cost entries, customer accounts, pricing, photographs, and financial data uploaded or created in your ADDNEXO workspace (\"Customer Data\"). ADDSTRATEGIC LLC claims no ownership rights over your Customer Data.",
            "5.2 Limited License to Operate the Service. You grant ADDSTRATEGIC LLC a limited, non-exclusive, worldwide, royalty-free license to host, store, back up, transmit, and process Customer Data strictly as necessary to provide, secure, support, and maintain the Service for your organization.",
            "5.3 Customer Responsibility for Data Legality. Customer represents and warrants that it has all necessary rights and consents to input personal, supplier, and buyer contact information into ADDNEXO.",
          ],
        },
        {
          id: "voice-ai-and-quality-tools",
          number: "6",
          title: "Voice Operation, Conversational AI & Quality Reports",
          paragraphs: [
            "6.1 Assistive Operational Nature. ADDNEXO includes voice-driven document creation, a conversational AI business assistant, and AI-generated receiving/shipping quality summaries. While engineered for high operational accuracy, speech recognition and AI outputs are probabilistic and can be affected by ambient warehouse/cooler noise, pronunciation, image clarity, or incomplete underlying records.",
            "6.2 Mandatory Human Review. Customer and its authorized personnel remain solely responsible for reviewing and confirming the accuracy of voice-created purchase orders, dispatches, unit prices, customer invoices, assistant recommendations, and quality inspection reports before transmitting them to suppliers, carriers, buyers, insurers, or regulatory authorities.",
          ],
        },
        {
          id: "buyer-outreach-compliance",
          number: "7",
          title: "Automated Buyer Outreach & Commercial Email Rules",
          paragraphs: [
            "When using ADDNEXO's Buyer Outreach features to send company presentations, daily pricing, or product availability updates, Customer acts as the sender/initiator of its commercial offerings and agrees to:",
          ],
          bullets: [
            "Ensure all product descriptions, origins, grades, and daily prices sent through the platform are truthful and not misleading.",
            "Comply with all applicable commercial email and telemarketing laws, including the U.S. CAN-SPAM Act, promptly honoring recipient unsubscribe or opt-out requests.",
            "Never upload scraped illicit consumer lists, send deceptive or abusive unsolicited bulk spam, or use outreach tools in a manner that harms email deliverability infrastructure.",
          ],
        },
        {
          id: "no-professional-advice",
          number: "8",
          title: "No Accounting, Tax, Legal, Customs, or USDA/PACA Advice",
          paragraphs: [
            "ADDNEXO is an operational and financial software platform—not a certified public accounting firm, law firm, licensed customs brokerage, PACA trust consultancy, or government inspection agency.",
          ],
          callout:
            "Important Operational Boundary: All landed-cost calculations, lot margin figures, accounts receivable/payable balances, AI assistant guidance, and quality report templates depend directly on the data entered by your team and are provided for operational management only. Customer is solely responsible for verifying tax filings, customs declarations, grower liquidations, food safety records, and PACA/commercial claim compliance with qualified professionals.",
        },
        {
          id: "acceptable-use",
          number: "9",
          title: "Acceptable Use Policy",
          paragraphs: [
            "You agree not to misuse the Service or permit any user or third party to:",
          ],
          bullets: [
            "Use ADDNEXO to generate fraudulent invoices, falsified bills of lading, deceptive inspection reports, or unlawful commercial records.",
            "Upload malware, viruses, or malicious scripts, or attempt to probe, scan, or bypass platform authentication, tenant isolation, or rate limits.",
            "Copy, frame, scrape, decompile, disassemble, or reverse engineer any part of ADDNEXO's source code, database schemas, cost-allocation workflows, or AI prompts.",
            "Sublicense, rent, lease, or resell access to the Service or build a competing distribution ERP product using access to ADDNEXO.",
          ],
        },
        {
          id: "intellectual-property",
          number: "10",
          title: "Intellectual Property Rights",
          paragraphs: [
            "The Service—including all software code, user interfaces, CIMA and SICOM-derived operational architecture, visual designs, documentation, logos, and the ADDNEXO and ADDSTRATEGIC trademarks—is and remains the exclusive property of ADDSTRATEGIC LLC and its licensors, protected by United States and international intellectual property laws.",
            "If you voluntarily submit product suggestions or operational feedback, ADDSTRATEGIC LLC may incorporate such improvements into the platform without restriction or royalty obligation, without ever disclosing your confidential Customer Data.",
          ],
        },
        {
          id: "third-party-services",
          number: "11",
          title: "Third-Party Integrations & Services",
          paragraphs: [
            "The Service interoperates with third-party platforms (such as Stripe, PayPal, Cal.com, Resend, Loom, YouTube, and cloud/AI infrastructure). Your interaction with third-party services is governed by their respective terms and privacy policies, and ADDSTRATEGIC LLC is not liable for downtime or policy changes caused solely by independent third-party providers.",
          ],
        },
        {
          id: "cancellation-and-termination",
          number: "12",
          title: "Cancellation, Suspension & Termination",
          paragraphs: [
            "12.1 Cancellation by Customer. You may cancel your subscription at any time by notifying support or through your account billing controls. Cancellation takes effect at the end of your current paid billing period, during which you retain full access to export your Customer Data.",
            "12.2 Suspension or Termination for Cause. ADDSTRATEGIC LLC may suspend or terminate access immediately if Customer materially breaches these Terms, engages in fraudulent or illegal activity, creates a security threat to the platform, or fails to cure overdue fees after notice.",
          ],
        },
        {
          id: "refund-policy",
          number: "13",
          title: "Refund Policy",
          paragraphs: [
            "Subscription fees are billed in advance and are generally non-refundable once a billing cycle has commenced, including for partial months or unused user seats. Refund requests submitted in good faith within seven (7) calendar days of an initial subscription charge may be evaluated on a case-by-case basis by ADDSTRATEGIC LLC.",
          ],
        },
        {
          id: "disclaimer-of-warranties",
          number: "14",
          title: "Disclaimer of Warranties",
          paragraphs: [
            'TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, THE SERVICE IS PROVIDED ON AN "AS IS" AND "AS AVAILABLE" BASIS. ADDSTRATEGIC LLC EXPRESSLY DISCLAIMS ALL WARRANTIES OF ANY KIND, WHETHER EXPRESS, IMPLIED, OR STATUTORY, INCLUDING IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, TITLE, AND NON-INFRINGEMENT.',
            "ADDSTRATEGIC LLC DOES NOT WARRANT THAT THE SERVICE WILL BE UNINTERRUPTED, COMPLETELY ERROR-FREE, OR IMMUNE FROM EXTERNAL NETWORK INTERRUPTIONS, NOR DOES IT GUARANTEE SPECIFIC PROFIT MARGINS, BUYER RESPONSES, OR COMMERCIAL OUTCOMES.",
          ],
        },
        {
          id: "limitation-of-liability",
          number: "15",
          title: "Limitation of Liability",
          paragraphs: [
            "TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, IN NO EVENT SHALL ADDSTRATEGIC LLC, ITS MEMBERS, OFFICERS, EMPLOYEES, OR CONTRACTORS BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, EXEMPLARY, OR PUNITIVE DAMAGES—INCLUDING LOST PROFITS, LOST REVENUE, PERISHABLE PRODUCE SPOILAGE OR SHRINKAGE, MISPRICED LOADS, CARRIER OR CUSTOMS DELAYS, GROWER OR BUYER DISPUTES, OR LOSS OF GOODWILL—ARISING OUT OF OR RELATED TO YOUR USE OF OR INABILITY TO USE THE SERVICE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGES.",
            "IN ALL CASES, ADDSTRATEGIC LLC'S TOTAL AGGREGATE LIABILITY FOR ALL CLAIMS ARISING UNDER OR RELATED TO THESE TERMS OR THE SERVICE SHALL NOT EXCEED THE TOTAL SUBSCRIPTION FEES ACTUALLY PAID BY CUSTOMER TO ADDSTRATEGIC LLC IN THE TWELVE (12) MONTHS IMMEDIATELY PRECEDING THE EVENT GIVING RISE TO THE CLAIM, OR ONE HUNDRED U.S. DOLLARS ($100.00), WHICHEVER IS GREATER.",
          ],
        },
        {
          id: "indemnification",
          number: "16",
          title: "Indemnification",
          paragraphs: [
            "You agree to defend, indemnify, and hold harmless ADDSTRATEGIC LLC and its officers, directors, employees, and agents from and against any third-party claims, liabilities, damages, losses, and reasonable legal fees arising out of: (a) your Customer Data; (b) commercial transactions, quality claims, invoices, or buyer outreach communications between your company and your suppliers, carriers, or customers; (c) your violation of applicable laws (including tax, customs, food safety, PACA, or anti-spam regulations); or (d) your breach of these Terms.",
          ],
        },
        {
          id: "governing-law-arbitration",
          number: "17",
          title: "Governing Law & Binding Individual Arbitration",
          paragraphs: [
            "17.1 Governing Law. These Terms and any dispute arising out of or relating to the Service shall be governed by and construed in accordance with the laws of the State of Delaware, United States of America, without regard to conflict-of-law principles.",
            "17.2 Informal Resolution First. Before initiating formal proceedings, both parties agree to attempt in good faith to resolve any dispute informally by sending written notice describing the claim to admin@addstrategic.com and allowing thirty (30) days to reach a resolution.",
            "17.3 Binding Individual Arbitration & Class Waiver. Any dispute not resolved informally shall be finally resolved by binding individual arbitration in English or Spanish as mutually agreed, rather than in court, except that either party may seek injunctive relief in court to protect intellectual property or confidential information. YOU AND ADDSTRATEGIC LLC AGREE THAT EACH MAY BRING CLAIMS AGAINST THE OTHER ONLY IN AN INDIVIDUAL CAPACITY AND NOT AS A PLAINTIFF OR CLASS MEMBER IN ANY PURPORTED CLASS OR REPRESENTATIVE PROCEEDING.",
          ],
        },
        {
          id: "changes-and-general",
          number: "18",
          title: "Changes to Terms, General Provisions & Contact",
          paragraphs: [
            "18.1 Modifications. We may revise these Terms from time to time. For material changes affecting active subscribers, we will provide at least thirty (30) days' prior notice via email or in-app notification. Continued use of ADDNEXO after the effective date constitutes acceptance of the updated Terms.",
            "18.2 Entire Agreement, Severability & Force Majeure. These Terms together with our Privacy Policy (and any signed enterprise order) constitute the entire agreement between you and ADDSTRATEGIC LLC regarding ADDNEXO. If any provision is held unenforceable, the remaining provisions remain in full force. Neither party is liable for delays caused by events beyond reasonable control (excluding payment obligations).",
          ],
        },
      ],
      contactCard: {
        heading: "Legal & Commercial Notices",
        entity: "ADDSTRATEGIC LLC — ADDNEXO",
        description:
          "For contractual questions, enterprise licensing, security reports, or formal legal notices:",
        emailGeneralLabel: "Commercial & Support",
        emailLegalLabel: "Legal & Administrative Notices",
        phoneLabel: "Direct Phone & WhatsApp",
        webLabel: "Corporate Websites",
      },
    },
  },
  es: {
    privacy: {
      breadcrumbHome: "Inicio",
      breadcrumbCurrent: "Política de Privacidad",
      badge: "ADDSTRATEGIC LLC · PROTECCIÓN DE DATOS Y PRIVACIDAD",
      title: "Política de Privacidad",
      subtitle:
        "Cómo ADDSTRATEGIC LLC recopila, protege, aísla y procesa la información operativa, financiera, comercial y de voz dentro de ADDNEXO.",
      effectiveDate: "Fecha de entrada en vigor: 19 de marzo de 2026",
      lastUpdated: "Última actualización: 1 de diciembre de 2026",
      jumpToSection: "Ir a la sección",
      switchDocLabel: "Documento Legal Relacionado",
      switchDocTitle: "Leer Términos de Uso →",
      switchDocHref: "/terms",
      highlightsTitle: "Cómo Protegemos a Tu Empresa y Tus Datos",
      highlights: [
        {
          title: "100% Propiedad de Tus Datos",
          desc: "Tus proveedores, facturas de compra, costos reales por lote, cartera de clientes y márgenes son propiedad exclusiva de tu empresa.",
        },
        {
          title: "Cero Venta de Secretos Comerciales",
          desc: "ADDSTRATEGIC LLC jamás vende, alquila ni comparte tus proveedores, listas de compradores o precios con terceros ni competidores.",
        },
        {
          title: "Voz e IA 100% Privadas",
          desc: "Tus comandos de voz, consultas al asistente y fotos de calidad en rampa nunca se usan para entrenar modelos públicos de IA.",
        },
        {
          title: "Cifrado y Control por Rol",
          desc: "Protección con cifrado TLS/HTTPS en tránsito, contraseñas con hash, permisos por rol de usuario y aislamiento lógico por empresa.",
        },
      ],
      intro: [
        'ADDSTRATEGIC LLC ("AddStrategic", "ADDNEXO", "nosotros" o "nuestro") está comprometida con la protección de tu privacidad y el secreto comercial de tu operación de distribución. Esta Política de Privacidad describe qué datos personales y empresariales recopilamos, cómo los utilizamos y resguardamos, con quién los compartimos y cuáles son tus derechos.',
        'Esta Política aplica al sitio web de ADDNEXO (addnexo.com), sus páginas de campaña (landings), formularios de diagnóstico y demostración, aplicaciones web y móviles SaaS, módulos operados por voz, asistente conversacional con IA, reportes de calidad con IA y servicios relacionados operados por ADDSTRATEGIC LLC (en conjunto, el "Servicio"). Al acceder o utilizar el Servicio, aceptas las prácticas descritas en esta Política.',
      ],
      sections: [
        {
          id: "information-we-collect",
          number: "1",
          title: "Información que Recopilamos",
          paragraphs: [
            "Recopilamos únicamente la información necesaria para configurar tu cuenta, operar los flujos de tu distribuidora, brindar soporte técnico y resguardar la seguridad de la plataforma:",
          ],
          bullets: [
            "Datos de Cuenta y Registro: Nombre completo, correo corporativo, teléfono, nombre de la empresa, industria, rol del usuario y contraseña (almacenada exclusivamente mediante hash criptográfico).",
            "Registros Operativos y Financieros del ERP: Órdenes de compra, proveedores/productores, lotes de inventario, costos asociados de importación y logística (fletes, aduana, bróker, cuarto frío, seguro, manejo y merma), pedidos de clientes, despachos, facturas y cuentas por cobrar/pagar registrados por tu equipo.",
            "Comandos de Voz, Consultas de IA y Fotos de Calidad: Audio o transcripciones generadas al crear documentos por voz, preguntas operativas realizadas al Asistente Conversacional de ADDNEXO y fotografías de mercancía tomadas en recepción o despacho para generar reportes de calidad.",
            "Solicitudes de Demo y Diagnóstico: Nombre, empresa, teléfono o correo, sector y desafío operativo enviados en nuestros formularios (/api/email) o agendados directamente en Cal.com.",
            "Datos de Pago y Facturación: Información de pago procesada directamente por pasarelas certificadas PCI-DSS (como Stripe o PayPal). ADDSTRATEGIC LLC nunca almacena números completos de tarjetas de crédito o débito en sus servidores.",
            "Datos Técnicos y de Uso: Dirección IP, tipo de navegador, sistema operativo, registros de sesión, páginas visitadas, parámetros de atribución de campañas (como variante de URL o etiquetas UTM) y eventos de seguridad.",
          ],
        },
        {
          id: "how-we-use-information",
          number: "2",
          title: "Cómo Utilizamos tu Información",
          paragraphs: [
            "ADDSTRATEGIC LLC utiliza la información recopilada exclusivamente para fines operativos, comerciales legítimos y de seguridad:",
          ],
          bullets: [
            "Aprovisionar, operar y mantener el entorno de trabajo de tu empresa en ADDNEXO (compras, inventario por lote, despacho, facturación, cobranza y dashboards).",
            "Calcular costos reales (landed cost), impacto de merma y márgenes brutos por lote en tiempo real con base en los registros cargados por tu equipo.",
            "Ejecutar la creación de órdenes, despachos y facturas por voz, responder consultas de tus usuarios autorizados mediante el Asistente IA y estructurar los documentos PDF de calidad.",
            "Coordinar llamadas de diagnóstico de 15 a 30 minutos y demostraciones solicitadas, así como enviar confirmaciones transaccionales.",
            "Procesar pagos de suscripción, autenticar sesiones, prevenir accesos no autorizados o fraudes y cumplir obligaciones fiscales y legales aplicables.",
          ],
        },
        {
          id: "confidentiality-and-ai",
          number: "3",
          title: "Secreto Comercial y Protección de Datos en Voz e IA",
          paragraphs: [
            "Sabemos que en la distribución mayorista de produce fresco, alimentos e importación, tus orígenes de compra, facturas de productores, costos de flete, porcentajes de merma y listas de clientes constituyen el activo más sensible de tu negocio.",
            "Los comandos de voz, fotografías en rampa y preguntas al asistente enviados por tus usuarios se procesan únicamente para ejecutar acciones y devolver respuestas dentro del espacio privado de tu propia empresa.",
          ],
          callout:
            "Garantía Estricta de Confidencialidad: ADDSTRATEGIC LLC jamás vende tus datos personales ni operativos, jamás revela tus proveedores, costos ni cartera de clientes a otros distribuidores, y jamás utiliza tus registros del ERP, audios ni fotografías para entrenar modelos públicos de inteligencia artificial.",
        },
        {
          id: "buyer-outreach-data",
          number: "4",
          title: "Prospección Automática de Compradores y Envíos Comerciales",
          paragraphs: [
            "Cuando activas el módulo de prospección y desarrollo comercial de ADDNEXO, el sistema filtra bases empresariales de compradores del sector por score y envía presentaciones corporativas, listas diarias de precios y disponibilidad según la frecuencia e instrucciones configuradas por tu empresa.",
            "El sistema registra las bajas o solicitudes de exclusión (opt-out) para que tu equipo comercial mantenga comunicaciones B2B transparentes y conformes a la normativa vigente.",
          ],
        },
        {
          id: "how-we-share-information",
          number: "5",
          title: "Con Quién Compartimos Información (Subprocesadores)",
          paragraphs: [
            "ADDSTRATEGIC LLC no vende, alquila ni comercializa tu información personal. Únicamente compartimos datos con proveedores tecnológicos de confianza indispensables para operar el Servicio, sujetos a obligaciones de seguridad y confidencialidad:",
          ],
          bullets: [
            "Infraestructura en la Nube y Bases de Datos: Servidores seguros ubicados en Estados Unidos para alojamiento de la aplicación y respaldos cifrados.",
            "Procesadores de Pago: Stripe y/o PayPal para la gestión segura de cobros de suscripción.",
            "Correo Transaccional y Agendamiento: Resend (para notificaciones operativas, confirmaciones de diagnóstico y envíos configurados) y Cal.com (cuando agendas directamente una cita en calendario).",
            "Servicios de Procesamiento de Voz e IA: Proveedores empresariales de API empleados estrictamente para transcribir comandos de voz, redactar resúmenes de inspección y consultar tus propios indicadores sin retención para entrenamiento público.",
            "Cumplimiento Legal: Cuando sea exigido por orden judicial o autoridad competente, o resulte indispensable para proteger los derechos legales y la seguridad de ADDSTRATEGIC LLC y sus usuarios.",
          ],
        },
        {
          id: "data-security",
          number: "6",
          title: "Seguridad de los Datos y Controles de Acceso",
          paragraphs: [
            "Aplicamos medidas técnicas y organizativas diseñadas para resguardar tu información frente a accesos no autorizados, pérdida o alteración:",
          ],
          bullets: [
            "Cifrado de todos los datos en tránsito mediante protocolos estándar TLS/HTTPS.",
            "Almacenamiento seguro de contraseñas mediante algoritmos de hash criptográfico.",
            "Control de acceso basado en roles (RBAC) para delimitar permisos entre bodega, ventas, compras, administración y gerencia.",
            "Aislamiento lógico por organización para mantener separados los registros de cada empresa cliente.",
          ],
          callout:
            "Aunque aplicamos estándares rigurosos de seguridad en la nube, ningún servicio conectado a internet puede garantizar invulnerabilidad absoluta. El Cliente es responsable de resguardar las credenciales de sus usuarios y reportar de inmediato cualquier sospecha de acceso indebido.",
        },
        {
          id: "data-retention",
          number: "7",
          title: "Retención y Eliminación de Datos",
          paragraphs: [
            "Conservamos los datos de tu cuenta y tus registros operativos mientras tu empresa mantenga una suscripción activa en ADDNEXO, permitiendo trazabilidad histórica por lote y comparativas financieras.",
            "Los datos enviados en formularios de diagnóstico o demostración se conservan durante el tiempo razonable para atender tu solicitud y dar seguimiento comercial.",
            "Al cancelar tu cuenta o previa solicitud verificada del titular autorizado de la empresa, procederemos a eliminar o anonimizar los datos operativos en un plazo razonable, salvo los registros de facturación y transacciones que deben conservarse por al menos siete (7) años por exigencias fiscales, contables y legales.",
          ],
        },
        {
          id: "cookies-and-tracking",
          number: "8",
          title: "Cookies, Atribución de Campañas y Analítica",
          paragraphs: [
            "Utilizamos cookies esenciales y tecnologías equivalentes para mantener tu sesión segura, recordar el idioma seleccionado (/es o /en), proteger formularios y medir el rendimiento de nuestras campañas publicitarias (incluyendo eventos de conversión de Google Ads / Analytics al solicitar una llamada de diagnóstico).",
            "Los componentes integrados de terceros (como el calendario de Cal.com o los videos demostrativos de Loom y YouTube) pueden emplear cookies propias al interactuar con ellos. Puedes configurar tu navegador para limitar cookies no esenciales.",
          ],
        },
        {
          id: "your-rights",
          number: "9",
          title: "Tus Derechos de Privacidad y Control",
          paragraphs: [
            "Dependiendo de tu ubicación (incluyendo leyes estatales aplicables en EE. UU. y normativas internacionales de protección de datos en América Latina y otras regiones), tienes derecho a:",
          ],
          bullets: [
            "Solicitar acceso y copia de los datos personales y empresariales asociados a tu cuenta.",
            "Rectificar o actualizar información inexacta o incompleta.",
            "Exportar tus registros operativos (clientes, proveedores, lotes, inventario y facturas) en formatos estructurados.",
            "Solicitar la eliminación de tus datos personales o el cierre definitivo de tu cuenta, sujeto a las obligaciones legales de conservación fiscal.",
            "Darte de baja de comunicaciones comerciales en cualquier momento sin afectar avisos críticos operativos o de seguridad.",
          ],
          callout:
            "Para ejercer cualquiera de estos derechos, escríbenos a admin@addstrategic.com o adstrategicbusiness@gmail.com. Verificaremos la identidad y autorización del solicitante antes de procesar cambios o exportaciones a nivel de empresa para proteger tu información.",
        },
        {
          id: "childrens-privacy",
          number: "10",
          title: "Privacidad de Menores de Edad",
          paragraphs: [
            "ADDNEXO es una plataforma empresarial (B2B) dirigida exclusivamente a personas mayores de dieciocho (18) años. No recopilamos intencionalmente información personal de menores de edad; en caso de detectar algún registro de un menor, lo eliminaremos de inmediato.",
          ],
        },
        {
          id: "international-transfers",
          number: "11",
          title: "Transferencias Internacionales de Datos",
          paragraphs: [
            "ADDSTRATEGIC LLC opera desde Estados Unidos. Si accedes a ADDNEXO desde Colombia, México, resto de América Latina o cualquier otro país fuera de EE. UU., tu información será transferida y procesada en infraestructura segura ubicada en Estados Unidos bajo las salvaguardas técnicas y contractuales descritas en esta Política.",
          ],
        },
        {
          id: "changes-and-contact",
          number: "12",
          title: "Cambios a esta Política y Contacto",
          paragraphs: [
            "Podemos actualizar esta Política de Privacidad periódicamente para reflejar mejoras del producto o requisitos normativos. Ante cambios sustanciales, notificaremos a los clientes activos por correo electrónico o mediante un aviso destacado en el Servicio con al menos catorce (14) días de anticipación.",
          ],
        },
      ],
      contactCard: {
        heading: "Contacto de Privacidad y Protección de Datos",
        entity: "ADDSTRATEGIC LLC — ADDNEXO",
        description:
          "Para ejercer tus derechos de acceso, exportación o eliminación, reportar incidentes de seguridad o resolver dudas sobre el tratamiento de datos:",
        emailGeneralLabel: "Atención Comercial y Soporte",
        emailLegalLabel: "Consultas de Privacidad y Legales",
        phoneLabel: "Teléfono Directo y WhatsApp",
        webLabel: "Sitios Oficiales",
      },
    },
    terms: {
      breadcrumbHome: "Inicio",
      breadcrumbCurrent: "Términos de Uso",
      badge: "ADDSTRATEGIC LLC · CONTRATO COMERCIAL SAAS",
      title: "Términos de Uso",
      subtitle:
        "Reglas claras que regulan el acceso a ADDNEXO, protegiendo la propiedad de los datos de tu distribuidora y estableciendo límites comerciales, operativos y de responsabilidad transparentes.",
      effectiveDate: "Fecha de entrada en vigor: 19 de marzo de 2026",
      lastUpdated: "Última actualización: 1 de diciembre de 2026",
      jumpToSection: "Ir a la sección",
      switchDocLabel: "Documento Legal Relacionado",
      switchDocTitle: "Leer Política de Privacidad →",
      switchDocHref: "/privacy",
      highlightsTitle: "Compromisos Clave y Protección Mutua",
      highlights: [
        {
          title: "Tus Registros Son Tuyos",
          desc: "Tu empresa conserva el 100% de la propiedad sobre lotes, facturas de proveedores, clientes, precios y registros financieros.",
        },
        {
          title: "Licenciamiento Transparente",
          desc: "Suscripción clara por usuario, implementación estándar incluida en ofertas vigentes y aviso mínimo de 30 días ante cambios de tarifa.",
        },
        {
          title: "IA y Voz bajo Control Humano",
          desc: "Los comandos de voz, el asistente IA y los reportes de calidad aceleran tu operación manteniendo la validación final en tu equipo.",
        },
        {
          title: "Respaldo Corporativo en EE. UU.",
          desc: "Operado por ADDSTRATEGIC LLC bajo las leyes del Estado de Delaware con reglas claras de operación y responsabilidad.",
        },
      ],
      intro: [
        'Por favor lee detenidamente estos Términos de Uso ("Términos" o "Acuerdo") antes de acceder o utilizar el sitio web de ADDNEXO (addnexo.com), sus páginas de aterrizaje (landings), sesiones de diagnóstico, aplicación web, interfaces móviles, funciones operadas por voz o servicios relacionados (en conjunto, el "Servicio") operados por ADDSTRATEGIC LLC ("AddStrategic", "ADDNEXO", "nosotros" o "nuestro").',
        'Al crear una cuenta, solicitar una demostración o llamada de diagnóstico, o utilizar cualquier parte del Servicio, confirmas que tienes al menos dieciocho (18) años de edad, que has leído y comprendido estos Términos y que aceptas quedar legalmente vinculado por ellos. Si utilizas ADDNEXO en nombre de una distribuidora, comercializadora, importadora, exportadora u otra persona jurídica (el "Cliente"), declaras y garantizas contar con facultades legales suficientes para obligar a dicha entidad.',
        "Si no estás de acuerdo con alguna disposición de estos Términos, debes abstenerte de utilizar el Servicio.",
      ],
      sections: [
        {
          id: "description-of-service",
          number: "1",
          title: "Descripción del Servicio",
          paragraphs: [
            "ADDNEXO es una plataforma empresarial en la nube (Software as a Service — SaaS) de gestión operativa y financiera diseñada para distribuidores mayoristas de produce fresco, distribuidores de alimentos, importadores/exportadores y negocios intensivos en inventario. Según el plan contratado, el Servicio comprende:",
          ],
          bullets: [
            "Módulos ERP y Trazabilidad: Compras, órdenes de compra, inventario y kardex por lote, movimientos de bodega, pedidos de clientes, despacho guiado, facturación, cuentas por cobrar, cuentas por pagar y paneles ejecutivos.",
            "Motor de Costo Real (Landed Cost) y Rentabilidad por Lote: Prorrateo y vinculación de facturas de proveedor con fletes, aduana, bróker, seguros, cuarto frío, manejo y merma para calcular el costo unitario y margen neto.",
            "Operación por Voz y Asistente Conversacional con IA: Creación de documentos hablando y consultas de inteligencia de negocio basadas en el historial operativo de tu empresa.",
            "Reportes de Calidad con IA en Recepción y Despacho: Documentación fotográfica del estado de la mercancía estructurada en reportes descargables o enviables.",
            "Prospección Automática de Compradores: Filtrado de bases de compradores del sector por score, envío automatizado de presentaciones y difusión diaria de listas de precios y disponibilidad.",
          ],
        },
        {
          id: "accounts-and-security",
          number: "2",
          title: "Elegibilidad, Cuentas y Seguridad de Usuarios",
          paragraphs: [
            "2.1 Registro Veraz. Para acceder al entorno productivo, el Cliente debe registrar una cuenta empresarial y asignar licencias a sus usuarios autorizados, comprometiéndose a suministrar información veraz, exacta y actualizada.",
            "2.2 Custodia de Credenciales. El Cliente y cada usuario autorizado son los únicos responsables de mantener la confidencialidad de sus contraseñas y accesos. Cada licencia de usuario es individual y no puede compartirse simultáneamente entre varias personas sin autorización expresa.",
            "2.3 Responsabilidad por Actividad en la Cuenta. El Cliente asume plena responsabilidad por todas las órdenes de compra, movimientos de lote, despachos, facturas, comandos de voz y correos ejecutados desde sus cuentas activas, debiendo notificar de inmediato a admin@addstrategic.com ante cualquier acceso no autorizado.",
          ],
        },
        {
          id: "subscriptions-and-billing",
          number: "3",
          title: "Planes de Suscripción, Licencias por Usuario y Facturación",
          paragraphs: [
            "3.1 Modelo por Usuario. El acceso a la plataforma productiva ADDNEXO se comercializa bajo suscripción por usuario activo (según las tarifas por usuario al mes publicadas en la oferta comercial vigente o lo pactado en una orden empresarial firmada con ADDSTRATEGIC LLC).",
            "3.2 Cobro Anticipado y Renovación Automática. Las tarifas de suscripción se facturan por adelantado en ciclos mensuales o anuales. Salvo cancelación previa a la fecha de corte, toda suscripción se renueva automáticamente por períodos iguales a la tarifa vigente, autorizando el cargo recurrente al método de pago registrado.",
            "3.3 Procesamiento de Pagos e Impuestos. Los pagos se procesan mediante proveedores externos certificados PCI-DSS (como Stripe o PayPal). Las tarifas no incluyen impuestos aplicables sobre ventas, uso, IVA o retenciones locales, los cuales corren por cuenta del Cliente.",
            "3.4 Pagos Fallidos y Cambios de Precio. Si un cobro falla, realizaremos intentos adicionales y notificaremos al Cliente; las cuentas en mora podrán restringirse o suspenderse temporalmente hasta regularizar el saldo (conservando íntegros sus datos durante ese lapso). ADDSTRATEGIC LLC notificará cualquier cambio sustancial de tarifas con al menos treinta (30) días de anticipación al siguiente ciclo de renovación.",
          ],
        },
        {
          id: "demos-implementation-custom",
          number: "4",
          title: "Demos, Llamadas de Diagnóstico, Implementación y Desarrollo a Medida",
          paragraphs: [
            "4.1 Demos y Diagnósticos Gratuitos. Las demostraciones del sistema y las llamadas de diagnóstico operativo de 15 a 30 minutos se ofrecen sin costo para analizar el flujo actual del distribuidor y confirmar si ADDNEXO se ajusta a su operación.",
            "4.2 Implementación Estándar. Bajo la oferta comercial vigente, la configuración inicial estándar (carga inicial de catálogo activo, clientes, proveedores y rubros de costo) está incluida sin cargo adicional de implementación, salvo acuerdo escrito distinto para proyectos especiales.",
            "4.3 Desarrollos Personalizados. Como empresa de desarrollo tecnológico, ADDSTRATEGIC LLC puede construir flujos adicionales, integraciones o automatizaciones específicas solicitadas por el Cliente («el otro 20%»). Salvo pacto expreso por escrito en contrario, todo código fuente, arquitectura y mejora desarrollada sobre la plataforma pertenece en exclusiva a ADDSTRATEGIC LLC y se otorga en uso al Cliente dentro de su suscripción activa.",
          ],
        },
        {
          id: "customer-data-ownership",
          number: "5",
          title: "Propiedad de los Datos del Cliente y Confidencialidad",
          paragraphs: [
            "5.1 Propiedad Exclusiva del Cliente. El Cliente conserva el 100% de la titularidad y propiedad sobre todos sus registros operativos, proveedores, facturas de compra, números de lote, costos asociados, clientes, listas de precios, fotografías e información financiera cargada o generada en ADDNEXO («Datos del Cliente»). ADDSTRATEGIC LLC no reclama propiedad alguna sobre los Datos del Cliente.",
            "5.2 Licencia Limitada de Operación. El Cliente otorga a ADDSTRATEGIC LLC una licencia limitada, no exclusiva y mundial únicamente para alojar, respaldar, transmitir y procesar los Datos del Cliente con el fin exclusivo de prestar, asegurar y dar soporte al Servicio contratado.",
            "5.3 Licitud de los Datos Ingresados. El Cliente declara contar con los derechos y autorizaciones legales necesarios para registrar datos de contacto de proveedores, transportistas y clientes dentro de su operación comercial.",
          ],
        },
        {
          id: "voice-ai-and-quality-tools",
          number: "6",
          title: "Operación por Voz, Asistente Conversacional y Reportes de Calidad con IA",
          paragraphs: [
            "6.1 Herramientas Asistivas de Productividad. ADDNEXO incorpora creación de registros por voz, un asistente financiero/operativo conversacional y generación asistida por IA de reportes fotográficos de calidad. Aunque están optimizadas para entornos reales de distribución, el reconocimiento de voz y las respuestas generadas por IA pueden verse influidos por ruido ambiente en bodega o cuarto frío, dicción, iluminación de las fotos o datos previos incompletos.",
            "6.2 Verificación Humana Obligatoria. El Cliente y sus operadores autorizados son los únicos responsables de revisar y confirmar cantidades, calibres, precios unitarios, lotes, órdenes de compra, facturas, recomendaciones del asistente y reportes de calidad antes de despachar mercancía, emitir cobros o presentar reclamos comerciales ante proveedores o clientes.",
          ],
        },
        {
          id: "buyer-outreach-compliance",
          number: "7",
          title: "Prospección Automática de Compradores y Uso de Correo Comercial",
          paragraphs: [
            "Al utilizar las funciones de búsqueda de compradores, envío automático de presentaciones y difusión diaria de precios/disponibilidad, el Cliente actúa como emisor comercial de sus ofertas y se obliga a:",
          ],
          bullets: [
            "Garantizar que las descripciones de producto, orígenes, calidades y precios enviados sean reales, exactos y no engañosos.",
            "Cumplir todas las leyes aplicables de correo comercial B2B (incluyendo la ley CAN-SPAM de EE. UU. y normativas equivalentes), respetando de inmediato cualquier solicitud de baja (unsubscribe).",
            "Abstenerse de enviar spam ilícito, listas de consumidores obtenidas ilegalmente o contenido fraudulento que afecte la reputación de entrega de la plataforma.",
          ],
        },
        {
          id: "no-professional-advice",
          number: "8",
          title: "Ausencia de Asesoría Contable, Fiscal, Aduanera, Legal o USDA/PACA",
          paragraphs: [
            "ADDNEXO es una herramienta tecnológica de gestión operativa y control financiero interno; no constituye una firma de contadores públicos (CPA), despacho jurídico, agencia aduanal autorizada, consultora de fideicomiso PACA ni entidad gubernamental de inspección sanitaria.",
          ],
          callout:
            "Límite Operativo Importante: Todos los cálculos de landed cost, mermas, márgenes por lote, saldos de cartera, análisis del asistente IA y plantillas de calidad dependen directamente de los datos ingresados por el usuario y tienen fines de gestión interna. El Cliente es el único responsable de validar sus declaraciones de impuestos, pedimentos de aduana, liquidaciones a productores, inocuidad alimentaria y reclamos PACA con sus asesores certificados.",
        },
        {
          id: "acceptable-use",
          number: "9",
          title: "Política de Uso Aceptable",
          paragraphs: [
            "Queda estrictamente prohibido utilizar el Servicio o permitir que terceros lo utilicen para:",
          ],
          bullets: [
            "Emitir facturas apócrifas, documentos de embarque falsificados, reportes de calidad adulterados o ejecutar operaciones comerciales ilícitas.",
            "Introducir código malicioso, vulnerar mecanismos de autenticación, eludir el aislamiento entre cuentas o sobrecargar deliberadamente la infraestructura.",
            "Copiar, extraer masivamente (scraping), descompilar o aplicar ingeniería inversa sobre el código, bases de datos, lógica de prorrateo de costos o flujos de IA de ADDNEXO.",
            "Sublicenciar, revender accesos o utilizar la plataforma con el propósito de desarrollar un software competidor.",
          ],
        },
        {
          id: "intellectual-property",
          number: "10",
          title: "Propiedad Intelectual",
          paragraphs: [
            "El Servicio —incluyendo su código fuente, algoritmos, arquitectura operativa evolucionada desde SICOM y CIMA, interfaces visuales, documentación, logotipos y las marcas ADDNEXO y ADDSTRATEGIC— es propiedad exclusiva de ADDSTRATEGIC LLC y está protegido por las leyes de propiedad intelectual de Estados Unidos y tratados internacionales.",
            "Cualquier sugerencia o retroalimentación funcional aportada voluntariamente por el Cliente podrá ser incorporada a ADDNEXO sin obligación de regalías, manteniendo siempre bajo reserva absoluta los Datos del Cliente.",
          ],
        },
        {
          id: "third-party-services",
          number: "11",
          title: "Servicios e Integraciones de Terceros",
          paragraphs: [
            "El Servicio se apoya e integra con proveedores externos (tales como Stripe, PayPal, Cal.com, Resend, Loom, YouTube y servicios de infraestructura en la nube/IA). El uso de dichos servicios externos se rige por sus propios términos, sin que ADDSTRATEGIC LLC sea responsable por interrupciones atribuibles exclusivamente a dichos terceros.",
          ],
        },
        {
          id: "cancellation-and-termination",
          number: "12",
          title: "Cancelación, Suspensión y Terminación",
          paragraphs: [
            "12.1 Cancelación por el Cliente. Puedes cancelar tu suscripción en cualquier momento antes de la siguiente fecha de renovación. Tu cuenta permanecerá activa hasta concluir el período ya pagado, tiempo durante el cual podrás exportar tus Datos del Cliente.",
            "12.2 Suspensión o Terminación por Incumplimiento. ADDSTRATEGIC LLC podrá suspender o dar por terminado el acceso de forma inmediata si el Cliente incumple gravemente estos Términos, incurre en actividades ilícitas o de riesgo de seguridad, o mantiene saldos vencidos sin subsanar tras ser notificado.",
          ],
        },
        {
          id: "refund-policy",
          number: "13",
          title: "Política de Reembolsos",
          paragraphs: [
            "Las tarifas de suscripción se cobran por adelantado y no son reembolsables una vez iniciado el período de facturación correspondiente, incluyendo meses parciales o usuarios no utilizados. Las solicitudes presentadas de buena fe dentro de los primeros siete (7) días calendario posteriores al primer cobro inicial podrán ser evaluadas caso por caso por ADDSTRATEGIC LLC.",
          ],
        },
        {
          id: "disclaimer-of-warranties",
          number: "14",
          title: "Exclusión de Garantías",
          paragraphs: [
            'EN LA MÁXIMA MEDIDA PERMITIDA POR LA LEY APLICABLE, EL SERVICIO SE PROPORCIONA "TAL CUAL" ("AS IS") Y "SEGÚN DISPONIBILIDAD" ("AS AVAILABLE"). ADDSTRATEGIC LLC EXCLUYE EXPRESAMENTE TODA GARANTÍA EXPRESA, IMPLÍCITA O LEGAL, INCLUYENDO GARANTÍAS IMPLÍCITAS DE COMERCIABILIDAD, IDONEIDAD PARA UN PROPÓSITO PARTICULAR Y NO INFRACCIÓN.',
            "ADDSTRATEGIC LLC NO GARANTIZA QUE EL SERVICIO ESTÉ LIBRE DE INTERRUPCIONES DE RED O ERRORES PUNTUALES, NI GARANTIZA RESULTADOS DE MARGEN ESPECÍFICOS, CIERRE DE VENTAS CON COMPRADORES O DESEMPEÑO FINANCIERO DETERMINADO.",
          ],
        },
        {
          id: "limitation-of-liability",
          number: "15",
          title: "Limitación de Responsabilidad",
          paragraphs: [
            "EN LA MÁXIMA MEDIDA PERMITIDA POR LA LEY, ADDSTRATEGIC LLC, SUS SOCIOS, DIRECTIVOS, EMPLEADOS Y CONTRATISTAS NO SERÁN RESPONSABLES POR DAÑOS INDIRECTOS, INCIDENTALES, ESPECIALES, CONSECUENCIALES O PUNITIVOS —INCLUYENDO LUCRO CESANTE, PÉRDIDA DE INGRESOS, MERMA O DETERIORO DE PRODUCTO PERECEDERO, ERRORES DE COTIZACIÓN DE CARGAS, RETRASOS ADUANALES O LOGÍSTICOS, NI DISPUTAS COMERCIALES CON PRODUCTORES O COMPRADORES— DERIVADOS DEL USO O IMPOSIBILIDAD DE USO DEL SERVICIO.",
            "EN TODOS LOS CASOS, LA RESPONSABILIDAD TOTAL ACUMULADA DE ADDSTRATEGIC LLC POR CUALQUIER RECLAMO RELACIONADO CON ESTOS TÉRMINOS O EL SERVICIO NO EXCEDERÁ EL MONTO TOTAL EFECTIVAMENTE PAGADO POR EL CLIENTE A ADDSTRATEGIC LLC EN LOS DOCE (12) MESES INMEDIATAMENTE ANTERIORES AL HECHO QUE ORIGINE EL RECLAMO, O CIEN DÓLARES ESTADOUNIDENSES ($100.00 USD), LO QUE SEA MAYOR.",
          ],
        },
        {
          id: "indemnification",
          number: "16",
          title: "Indemnización",
          paragraphs: [
            "El Cliente acepta defender, indemnizar y mantener indemne a ADDSTRATEGIC LLC frente a cualquier reclamación, demanda, sanción, pérdida o gasto legal razonable interpuesto por terceros derivado de: (a) los Datos del Cliente; (b) transacciones comerciales, facturas, reclamos de calidad o envíos de precios realizados por el Cliente a sus proveedores, transportistas o compradores; (c) el incumplimiento por parte del Cliente de normas fiscales, aduaneras, sanitarias, PACA o antispam; o (d) la violación de estos Términos.",
          ],
        },
        {
          id: "governing-law-arbitration",
          number: "17",
          title: "Ley Aplicable y Arbitraje Individual Vinculante",
          paragraphs: [
            "17.1 Ley Aplicable. Estos Términos y cualquier controversia relacionada con el Servicio se regirán e interpretarán conforme a las leyes del Estado de Delaware, Estados Unidos de América, sin dar efecto a principios sobre conflicto de leyes.",
            "17.2 Resolución Directa Previa. Antes de iniciar cualquier procedimiento formal, ambas partes acuerdan intentar resolver la controversia de buena fe enviando notificación escrita a admin@addstrategic.com y otorgando un plazo de treinta (30) días calendario para alcanzar un acuerdo.",
            "17.3 Arbitraje Individual y Renuncia a Demandas Colectivas. Cualquier controversia no resuelta de forma directa se someterá a arbitraje individual vinculante, salvo medidas cautelares ante tribunales competentes para proteger derechos de propiedad intelectual o confidencialidad. EL CLIENTE Y ADDSTRATEGIC LLC ACUERDAN QUE CUALQUIER RECLAMO SE PRESENTARÁ ÚNICAMENTE A TÍTULO INDIVIDUAL Y NO COMO DEMANDANTE NI MIEMBRO DE NINGUNA DEMANDA COLECTIVA O REPRESENTATIVA.",
          ],
        },
        {
          id: "changes-and-general",
          number: "18",
          title: "Modificaciones, Disposiciones Generales y Contacto",
          paragraphs: [
            "18.1 Modificaciones a los Términos. Podemos actualizar estos Términos ocasionalmente. Cuando se trate de cambios sustanciales para clientes con suscripción activa, enviaremos aviso previo de al menos treinta (30) días por correo electrónico o dentro de la aplicación. El uso continuado del Servicio tras la entrada en vigor constituirá aceptación de los nuevos Términos.",
            "18.2 Acuerdo Completo, Divisibilidad y Fuerza Mayor. Estos Términos junto con nuestra Política de Privacidad (y cualquier orden comercial firmada) constituyen el acuerdo íntegro entre el Cliente y ADDSTRATEGIC LLC respecto a ADDNEXO. Si alguna cláusula resultara inválida, las demás conservarán plena vigencia.",
          ],
        },
      ],
      contactCard: {
        heading: "Notificaciones Legales y Contacto Corporativo",
        entity: "ADDSTRATEGIC LLC — ADDNEXO",
        description:
          "Para consultas contractuales, licenciamiento empresarial, reportes de seguridad o notificaciones legales formales:",
        emailGeneralLabel: "Atención Comercial y Soporte",
        emailLegalLabel: "Notificaciones Legales y Administrativas",
        phoneLabel: "Teléfono Directo y WhatsApp",
        webLabel: "Sitios Oficiales",
      },
    },
  },
}
