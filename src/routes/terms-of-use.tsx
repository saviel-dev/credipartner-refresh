import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useReducedMotion, useScroll, useSpring, type Variants } from "framer-motion";
import {
  ArrowDown,
  ArrowLeft,
  ArrowUpRight,
  Building2,
  Check,
  Copy,
  FileText,
  Gavel,
  Mail,
  MapPin,
  Navigation,
  Phone,
  Printer,
  Scale,
  Search,
  ShieldCheck,
  X,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { LOGO_URL, Reveal } from "@/components/landing/shared";

const SITE = "https://creditpartnerpro.com";
const PAGE_TITLE = "Terms of Use | Credit Partner Pro";
const PAGE_DESCRIPTION =
  "Terms of Use agreement for CreditPartnerPro.com, operated by Venturezone Partners Inc. Review definitions, incorporated policies, conduct, risk disclosures, arbitration, and governing law.";
const SOCIAL_IMAGE = `${SITE}/images/og-credit-partner-pro.png`;

export const Route = createFileRoute("/terms-of-use")({
  head: () => ({
    meta: [
      { title: PAGE_TITLE },
      { name: "description", content: PAGE_DESCRIPTION },
      { property: "og:title", content: PAGE_TITLE },
      { property: "og:description", content: PAGE_DESCRIPTION },
      { property: "og:url", content: `${SITE}/terms-of-use/` },
      { property: "og:type", content: "website" },
      { property: "og:image", content: SOCIAL_IMAGE },
      { property: "og:image:secure_url", content: SOCIAL_IMAGE },
      { property: "og:image:type", content: "image/png" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Credit Partner Pro — Terms of Use" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: PAGE_TITLE },
      { name: "twitter:description", content: PAGE_DESCRIPTION },
      { name: "twitter:image", content: SOCIAL_IMAGE },
      { name: "twitter:image:alt", content: "Credit Partner Pro — Terms of Use" },
    ],
    links: [{ rel: "canonical", href: `${SITE}/terms-of-use/` }],
  }),
  component: TermsOfUsePage,
});

const ease = [0.22, 1, 0.36, 1] as const;
const springSnappy = { type: "spring", stiffness: 380, damping: 28 } as const;

interface IncorporatedDoc {
  label: string;
  to?: "/ftc-disclosures" | "/privacy-policy" | "/dispute-resolution";
}

interface TermClause {
  number: number;
  id: string;
  title: string;
  category: string;
  paragraphs: string[];
  incorporatedDocs?: IncorporatedDoc[];
  trailingParagraph?: string;
  highlightLastParagraph?: boolean;
  isContact?: boolean;
}

const TERMS: TermClause[] = [
  {
    number: 1,
    id: "term-1",
    title: "Definitions",
    category: "Overview",
    paragraphs: [
      "In this Terms of Use agreement, “Company,” “we,” “us,” and “our” refer to Venturezone Partners Inc. The terms “Customer,” “you,” and “your” include any buyer, website user, service recipient, or any individual or entity that engages with our products, services, or website in any capacity.",
    ],
  },
  {
    number: 2,
    id: "term-2",
    title: "Incorporated Agreements and Policy Documents",
    category: "Policies",
    paragraphs: [
      "This Terms of Use incorporates the following agreements and policies, which may apply to your transaction or relationship with us, as applicable:",
    ],
    incorporatedDocs: [
      { label: "The Entrepreneur Search and Match Service Agreement" },
      { label: "The FTC Disclosures", to: "/ftc-disclosures" },
      { label: "The Privacy Policy", to: "/privacy-policy" },
      { label: "The Dispute Resolution Policy", to: "/dispute-resolution" },
      { label: "The Legal Terms Acknowledgment" },
    ],
    trailingParagraph:
      "These documents are incorporated by reference to the extent applicable to the relevant product, service, or relationship. In the event of a conflict, the controlling signed agreement or applicable policy will govern the specific subject matter. Continued use of our services after notice of a material update may constitute acceptance of the revised terms, to the extent permitted by applicable law.",
  },
  {
    number: 3,
    id: "term-3",
    title: "Refund Policy",
    category: "Billing",
    paragraphs: [
      "All sales are subject to the applicable Refund Policy. If a product or service is designated as final sale or non-refundable, that designation will apply as stated in the applicable agreement or policy. Any store credit issued at our discretion will be governed by the terms provided at the time of issuance.",
    ],
  },
  {
    number: 4,
    id: "term-4",
    title: "Use of Site and Services",
    category: "Platform Use",
    paragraphs: [
      "You agree to use our site and services for lawful business purposes only. You are prohibited from misrepresenting your identity, impersonating others, uploading malicious code, scraping data, circumventing security features, or using our platform in any fraudulent, misleading, or abusive manner.",
    ],
  },
  {
    number: 5,
    id: "term-5",
    title: "Professional Conduct",
    category: "Conduct",
    paragraphs: [
      "You agree to interact with our representatives and personnel with professionalism and respect. Aggressive, hostile, or abusive behavior—verbal or written—may result in suspension or termination of your access to our services, subject to the applicable agreement and applicable law.",
    ],
  },
  {
    number: 6,
    id: "term-6",
    title: "Effect of Inconsistent Terms",
    category: "Precedence",
    paragraphs: [
      "To the fullest extent permitted by law, this Terms of Use and any incorporated agreements or policies apply together with any controlling signed agreement between the parties. If terms are inconsistent, the provision that specifically governs the relevant subject matter will control. Nothing in this Terms of Use excuses inaccurate advertising, sales claims, or other representations that may be unlawful.",
    ],
  },
  {
    number: 7,
    id: "term-7",
    title: "Pre-Dispute Process",
    category: "Disputes",
    paragraphs: [
      "Before initiating arbitration or other formal dispute-resolution procedures, you may be required under the applicable agreement to provide written notice of the dispute and an opportunity to cure. Nothing in this Terms of Use limits lawful communications with governmental, regulatory, or law-enforcement agencies or any rights that cannot legally be waived.",
    ],
  },
  {
    number: 8,
    id: "term-8",
    title: "Metadata and Audit Logging Acknowledgment",
    category: "Records",
    paragraphs: [
      "You acknowledge that we may record, monitor, and retain communications, transactions, logins, IP addresses, and related metadata as described in our Privacy Policy and as permitted by applicable law.",
    ],
  },
  {
    number: 9,
    id: "term-9",
    title: "Pre-Litigation Notice and Cure Period",
    category: "Notice",
    paragraphs: [
      "If required by the applicable agreement, you agree to notify the Company in writing of any dispute, issue, or dissatisfaction before initiating arbitration or other formal proceedings, and to provide a reasonable opportunity for the Company to investigate and respond.",
    ],
  },
  {
    number: 10,
    id: "term-10",
    title: "Binding on Successors and Affiliates",
    category: "Binding Effect",
    paragraphs: [
      "This Agreement is binding on the parties and, where applicable, their permitted heirs, assigns, affiliates, employees, contractors, officers, agents, and successors in interest.",
    ],
  },
  {
    number: 11,
    id: "term-11",
    title: "Professional Advice Disclaimer",
    category: "Disclaimer",
    paragraphs: [
      "The Company does not offer legal, tax, financial, or accounting advice. All information provided is general and educational. You should consult your own qualified professionals before making decisions.",
    ],
  },
  {
    number: 12,
    id: "term-12",
    title: "Third-Party Sites and Links",
    category: "Third Parties",
    paragraphs: [
      "The Company is not responsible for the content, representations, or practices of third-party websites linked from or integrated with our own. Any interaction with third-party entities is at your own risk.",
    ],
  },
  {
    number: 13,
    id: "term-13",
    title: "Regulatory Contact",
    category: "Rights",
    paragraphs: [
      "Nothing in this Agreement requires you to refrain from, limit, or delay communications with any governmental, regulatory, or law-enforcement agency. If you choose to notify us regarding a regulatory inquiry, you may do so, but you are not required to obtain our consent before communicating with any such agency.",
    ],
  },
  {
    number: 14,
    id: "term-14",
    title: "Choice of Language",
    category: "Language",
    paragraphs: [
      "These Terms are drafted in English. In the event of a translated version, the English version shall prevail in case of ambiguity or conflict, to the extent permitted by applicable law.",
    ],
  },
  {
    number: 15,
    id: "term-15",
    title: "Force Majeure",
    category: "Force Majeure",
    paragraphs: [
      "The Company shall not be liable for any delay or failure in performance resulting from events beyond our reasonable control, including natural disasters, war, pandemic, labor strikes, Internet disruptions, or governmental actions.",
    ],
  },
  {
    number: 16,
    id: "term-16",
    title: "Independent Relationship Disclaimer",
    category: "Partner Role",
    paragraphs: [
      "Once a Credit Partner and an Entrepreneur are introduced through our platform, our primary role is facilitating the introduction and matching process. We do not control lender decisions, repayment performance, the parties’ subsequent relationship, or funding outcomes.",
    ],
  },
  {
    number: 17,
    id: "term-17",
    title: "Credit Partner Relationship – Risk and Responsibility Acknowledgment",
    category: "Risk",
    paragraphs: [
      "Participating as a Credit Partner involves voluntary decisions about your credit and finances. Participation involves financial and credit risk. Contractual protections may provide rights between the Credit Partner and Entrepreneur, but they do not eliminate obligations to lenders or guarantee repayment, reimbursement, earnings, or any particular outcome.",
    ],
    highlightLastParagraph: true,
  },
  {
    number: 18,
    id: "term-18",
    title: "No Financial or Legal Advice",
    category: "Disclaimer",
    paragraphs: [
      "We do not provide financial, legal, or credit advice. Any estimates or projections we provide are general and illustrative only. You should consult your own advisors before making decisions or commitments.",
    ],
  },
  {
    number: 19,
    id: "term-19",
    title: "Earnings and Results Disclaimer",
    category: "Earnings",
    paragraphs: [
      "Any figures, earnings examples, or success stories shared through our website, emails, or representatives are not guarantees. Potential earnings may vary substantially and may be lower, higher, or zero. Matching, lender approval, funding amounts, funding timing, and earnings are not guaranteed.",
    ],
  },
  {
    number: 20,
    id: "term-20",
    title: "Agreement to Arbitrate",
    category: "Arbitration",
    paragraphs: [
      "Certain private disputes may be subject to final and binding arbitration under the applicable agreement. To the extent stated in the controlling agreement and permitted by law, arbitration may be conducted on an individual basis rather than as a class, collective, mass, or representative proceeding.",
      "Arbitration, if applicable, shall be administered as provided in the controlling agreement or applicable dispute-resolution policy. This clause is governed by the Federal Arbitration Act and Colorado law, except to the extent otherwise required by applicable law.",
      "Nothing in this Terms of Use limits lawful communications with governmental, regulatory, or law-enforcement agencies or any rights that cannot legally be waived.",
    ],
    highlightLastParagraph: true,
  },
  {
    number: 21,
    id: "term-21",
    title: "Limitation of Liability",
    category: "Liability",
    paragraphs: [
      "To the fullest extent permitted by law, the Company and its officers, affiliates, and employees shall not be liable for indirect, incidental, special, punitive, or consequential damages arising from the use of our site or services.",
    ],
  },
  {
    number: 22,
    id: "term-22",
    title: "Indemnification",
    category: "Indemnity",
    paragraphs: [
      "You agree to indemnify and hold harmless the Company, its directors, officers, employees, agents, successors, and affiliates from claims, liabilities, losses, damages, judgments, or expenses arising from or related to your use of our services, breach of these terms, or violation of law, to the extent permitted by applicable law.",
    ],
  },
  {
    number: 23,
    id: "term-23",
    title: "Severability",
    category: "Severability",
    paragraphs: [
      "If any provision is found to be invalid or unenforceable, that provision shall be severed, and the remainder of the Terms shall remain in full force and effect.",
    ],
  },
  {
    number: 24,
    id: "term-24",
    title: "Entire Agreement and No Waiver",
    category: "Agreement",
    paragraphs: [
      "This Terms of Use and any applicable incorporated policies constitute the understanding between the parties regarding the subject matter addressed herein, together with any controlling signed agreement. No waiver shall be effective unless in writing, and no failure to enforce any part shall be construed as a waiver of any other part.",
    ],
  },
  {
    number: 25,
    id: "term-25",
    title: "Governing Law",
    category: "Jurisdiction",
    paragraphs: [
      "This agreement shall be governed by the laws of the State of Colorado, without regard to its conflict of law provisions, except to the extent otherwise required by applicable law.",
    ],
  },
  {
    number: 26,
    id: "term-26",
    title: "Survival",
    category: "Survival",
    paragraphs: [
      "All provisions that by their nature should survive termination shall survive, including limitation of liability, indemnification, and dispute-resolution provisions.",
    ],
  },
  {
    number: 27,
    id: "term-27",
    title: "Business-Only Use",
    category: "Commercial",
    paragraphs: [
      "All products and services are offered for commercial or business use and are not intended for personal or consumer purposes, except to the extent otherwise expressly stated.",
    ],
  },
  {
    number: 28,
    id: "term-28",
    title: "Electronic Communications",
    category: "Communications",
    paragraphs: [
      "By interacting with our website or services, you consent to receive communications—including email, SMS, voice calls, and, where applicable, automated messages—from us, subject to applicable law, our Privacy Policy, and any required consent standards.",
    ],
  },
  {
    number: 29,
    id: "term-29",
    title: "Modifications to Terms",
    category: "Updates",
    paragraphs: [
      "We reserve the right to modify this Terms of Use and incorporated policies from time to time. Material changes will be posted on our website and may be communicated by email or other appropriate means. Continued use of our site or services after notice of a material update may constitute acceptance of the updated terms, to the extent permitted by applicable law.",
    ],
  },
  {
    number: 30,
    id: "term-30",
    title: "Contact Information",
    category: "Legal Entity",
    paragraphs: [],
    isContact: true,
  },
];

function TermsOfUsePage() {
  const [activeNavSection, setActiveNavSection] = useState<string>("terms-content");
  const [activeClauseId, setActiveClauseId] = useState<string>(TERMS[0]?.id ?? "term-1");

  useEffect(() => {
    const mainIds = ["terms-content", "term-30", "important-disclosure"];
    const mainEls = mainIds.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => el !== null);

    const navObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveNavSection(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -45% 0px", threshold: [0.1, 0.3, 0.6] },
    );
    mainEls.forEach((el) => navObserver.observe(el));

    const clauseEls = TERMS.map((t) => document.getElementById(t.id)).filter((el): el is HTMLElement => el !== null);
    const clauseObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) {
          setActiveClauseId(visible[0].target.id);
        }
      },
      { rootMargin: "-18% 0px -62% 0px", threshold: [0, 0.25, 0.5] },
    );
    clauseEls.forEach((el) => clauseObserver.observe(el));

    return () => {
      navObserver.disconnect();
      clauseObserver.disconnect();
    };
  }, []);

  return (
    <div className="print-doc-page min-h-screen bg-background font-sans text-foreground print:min-h-0 print:bg-white">
      <TermsNav activeSection={activeNavSection} />
      <main>
        <PrintDocumentHeader />
        <TermsHero />
        <TermsBody activeClauseId={activeClauseId} />
        <ImportantDisclosure />
        <PrintDocumentFooter />
      </main>
      <TermsFooter />
    </div>
  );
}

function TermsNav({ activeSection }: { activeSection: string }) {
  const reduce = useReducedMotion();
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 240, damping: 32, restDelta: 0.001 });

  useEffect(() => {
    const updateScrollState = () => setIsScrolled(window.scrollY > 0);
    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  const navItems = [
    { id: "terms-content", label: "Terms Sections" },
    { id: "term-30", label: "Legal Contact" },
    { id: "important-disclosure", label: "Disclosure" },
  ];

  return (
    <div className="print:hidden">
      <div
        className={`contact-topbar ${isScrolled ? "is-hidden" : ""}`}
        role="region"
        aria-label="Contact information"
        aria-hidden={isScrolled}
      >
        <div className="contact-topbar-content">
          <a className="topbar-contact-item" href="tel:+17203102748">
            <Phone className="topbar-icon" aria-hidden />
            <span>(720) 310-2748</span>
          </a>
          <a className="topbar-contact-item" href="mailto:Support@CreditPartnerPro.com">
            <Mail className="topbar-icon" aria-hidden />
            <span>Support@CreditPartnerPro.com</span>
          </a>
          <div className="topbar-contact-item topbar-address">
            <Navigation className="topbar-icon" aria-hidden />
            <span>5500 Greenwood Plaza Blvd, Suite 130 Greenwood Village, CO 80111</span>
          </div>
        </div>
      </div>

      <header
        className={`site-nav fixed inset-x-0 z-50 border-b-2 border-border bg-white ${isScrolled ? "top-0" : "top-12 md:top-[34px]"}`}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link to="/" className="shrink-0">
            <img
              src={LOGO_URL}
              alt="Credit Partner Pro"
              className="h-auto w-[140px] object-contain md:w-[180px]"
            />
          </Link>

          <nav
            className="hidden items-center gap-7 text-sm font-semibold text-navy md:flex"
            aria-label="Terms of Use sections"
          >
            {navItems.map(({ id, label }) => {
              const isActive = activeSection === id;
              return (
                <a
                  key={id}
                  href={`#${id}`}
                  className={`relative py-1 transition-colors hover:text-primary ${isActive ? "text-primary" : "text-navy"}`}
                >
                  {label}
                  {isActive && (
                    <motion.span
                      {...(reduce ? {} : { layoutId: "terms-active-nav" })}
                      transition={springSnappy}
                      className="absolute inset-x-0 -bottom-1 h-[3px] rounded-full bg-primary"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          <Link
            to="/"
            className="group inline-flex items-center justify-center gap-2 rounded-lg bg-navy px-4 py-2.5 font-heading text-xs font-bold uppercase tracking-wider text-navy-foreground transition-colors duration-200 hover:bg-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:px-5"
          >
            <ArrowLeft className="size-3.5 transition-transform duration-200 group-hover:-translate-x-0.5" aria-hidden />
            Back to Home
          </Link>
        </div>

        <motion.div
          aria-hidden
          style={{ scaleX: reduce ? 0 : scaleX }}
          className="h-[3px] w-full origin-left bg-primary"
        />
      </header>
    </div>
  );
}

function PrintDocumentHeader() {
  return (
    <header className="hidden print:block print:mb-5">
      <div className="flex items-end justify-between gap-6 pb-3">
        <div>
          <img src={LOGO_URL} alt="Credit Partner Pro" className="h-10 w-auto object-contain" />
        </div>
        <div className="text-right text-[8.5pt] leading-snug text-neutral-600">
          <p className="font-bold text-navy">Venturezone Partners Inc. (CreditPartnerPro.com)</p>
          <p>5500 Greenwood Plaza Blvd, Suite 13, Greenwood Village, CO 80111</p>
          <p>Legal@CreditPartnerPro.com · (720) 310-2748 · creditpartnerpro.com</p>
        </div>
      </div>

      <div aria-hidden className="flex h-[3px] w-full">
        <span className="w-3/4 bg-navy" />
        <span className="w-1/4 bg-primary" />
      </div>

      <div className="mt-4 flex items-baseline justify-between gap-4">
        <div>
          <p className="text-[7.5pt] font-extrabold uppercase tracking-[0.2em] text-primary">
            Legal Terms &amp; Commercial Governance
          </p>
          <h1 className="mt-0.5 font-hero text-[20pt] font-extrabold uppercase leading-tight tracking-tight text-navy">
            Terms of Use
          </h1>
        </div>
        <div className="text-right text-[8pt] text-neutral-500">
          <p className="font-semibold text-navy">30 Clauses</p>
          <p>Ref: CPP-TERMS-OF-USE</p>
        </div>
      </div>
    </header>
  );
}

function TermsHero() {
  const reduce = useReducedMotion();
  const container: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.07 } } };
  const item: Variants = reduce
    ? { hidden: { opacity: 1 }, show: { opacity: 1 } }
    : { hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0, transition: { duration: 0.42, ease } } };

  const pillars = [
    { label: "Colorado Governing Law", caption: "State of Colorado & FAA arbitration", Icon: Scale, accent: "primary" },
    { label: "Commercial Use Only", caption: "Business products & partnerships", Icon: ShieldCheck, accent: "navy" },
    { label: "Incorporated Policies", caption: "FTC, Privacy & Dispute Resolution", Icon: FileText, accent: "primary" },
  ] as const;

  return (
    <section
      id="top"
      className="border-b-2 border-border bg-white pt-32 pb-8 md:pt-[128px] md:pb-10 lg:pt-[134px] lg:pb-10 print:hidden"
    >
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8"
      >
        <div className="overflow-hidden rounded-2xl border-2 border-border bg-white">
          {/* Two-tone flat top ribbon (matching Privacy Policy) */}
          <div aria-hidden className="flex h-2 w-full">
            <span className="w-2/3 bg-primary" />
            <span className="w-1/3 bg-navy" />
          </div>

          <div className="p-5 sm:p-7 lg:p-8">
            <motion.div variants={item} className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-md bg-primary px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.16em] text-primary-foreground">
                  <Scale className="size-3.5" aria-hidden />
                  Terms &amp; Legal Governance
                </span>
                <span className="rounded-md bg-navy/10 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.14em] text-navy">
                  Venturezone Partners Inc.
                </span>
              </div>

              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border-2 border-navy/20 bg-white px-3 py-1.5 font-heading text-[11px] font-bold uppercase tracking-wider text-navy transition-colors hover:border-navy hover:bg-navy hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                <Printer className="size-3.5" aria-hidden />
                Print Terms
              </button>
            </motion.div>

            <div className="mt-4 grid items-start gap-6 lg:grid-cols-[1.3fr_0.7fr] lg:gap-8">
              <div>
                <motion.h1
                  variants={item}
                  className="font-hero text-3xl font-extrabold uppercase leading-[1.05] tracking-tight text-navy sm:text-4xl lg:text-[2.65rem]"
                >
                  Terms of <span className="text-primary">Use</span>
                </motion.h1>

                <motion.p
                  variants={item}
                  className="mt-3 text-sm leading-relaxed text-foreground/85 sm:text-[15px]"
                >
                  In this Terms of Use agreement, &ldquo;Company,&rdquo; &ldquo;we,&rdquo; &ldquo;us,&rdquo; and
                  &ldquo;our&rdquo; refer to Venturezone Partners Inc. Review all 30 clauses covering incorporated
                  policies, site use, Credit Partner risk disclosures, arbitration, limitation of liability, and
                  governing law.
                </motion.p>

                <motion.div variants={item} className="mt-5 flex flex-wrap items-center gap-3">
                  <motion.a
                    href="#terms-content"
                    whileHover={reduce ? {} : { y: -2 }}
                    whileTap={reduce ? {} : { scale: 0.98 }}
                    transition={springSnappy}
                    className="group inline-flex items-center justify-center gap-2 rounded-lg bg-navy px-5 py-2.5 font-heading text-xs font-extrabold uppercase tracking-wider text-navy-foreground transition-colors hover:bg-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:text-sm"
                  >
                    Read Full Terms
                    <ArrowDown className="size-4 transition-transform duration-200 group-hover:translate-y-0.5" aria-hidden />
                  </motion.a>
                  <a
                    href="#term-20"
                    className="inline-flex items-center justify-center rounded-lg border-2 border-border bg-muted/50 px-4 py-2 font-heading text-xs font-bold uppercase tracking-wider text-navy transition-colors hover:border-primary hover:text-primary sm:text-sm"
                  >
                    Arbitration &amp; Law
                  </a>
                </motion.div>
              </div>

              {/* Right Flat Pillars Stack (matching Privacy Policy) */}
              <motion.div variants={item} className="space-y-2.5">
                {pillars.map(({ label, caption, Icon, accent }) => (
                  <div
                    key={label}
                    className="flex items-center gap-3 rounded-xl border-2 border-border bg-muted/40 px-3.5 py-2.5"
                  >
                    <span
                      className={`inline-flex size-9 shrink-0 items-center justify-center rounded-lg ${
                        accent === "primary" ? "bg-primary text-primary-foreground" : "bg-navy text-navy-foreground"
                      }`}
                    >
                      <Icon className="size-4" aria-hidden />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-heading text-xs font-bold text-navy">{label}</span>
                      <span className="block text-[11px] text-muted-foreground">{caption}</span>
                    </span>
                  </div>
                ))}
              </motion.div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

function TermsBody({ activeClauseId }: { activeClauseId: string }) {
  const reduce = useReducedMotion();
  const [query, setQuery] = useState("");
  const [copiedEmail, setCopiedEmail] = useState(false);

  const matchingIds = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return new Set(TERMS.map((t) => t.id));
    return new Set(
      TERMS.filter((term) => {
        const haystack = [
          String(term.number),
          term.title,
          term.category,
          ...term.paragraphs,
          term.trailingParagraph ?? "",
          ...(term.incorporatedDocs?.map((d) => d.label) ?? []),
          term.isContact
            ? "venturezone partners inc 5500 greenwood plaza blvd suite 13 greenwood village co 80111 legal@creditpartnerpro.com"
            : "",
        ]
          .join(" ")
          .toLowerCase();
        return haystack.includes(q);
      }).map((t) => t.id),
    );
  }, [query]);

  async function handleCopyLegalEmail() {
    try {
      await navigator.clipboard.writeText("Legal@CreditPartnerPro.com");
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  }

  return (
    <section id="terms-content" className="bg-muted py-12 lg:py-16 print:bg-white print:py-0">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 print:max-w-none print:px-0">
        <div className="grid items-start gap-8 lg:grid-cols-[260px_1fr] print:block">
          {/* Sticky Desktop Table of Contents (matching Privacy Policy) */}
          <aside className="hidden lg:sticky lg:top-28 lg:block print:hidden" aria-label="Terms of Use contents">
            <div className="overflow-hidden rounded-xl border-2 border-border bg-white">
              <div className="border-b-2 border-border bg-navy px-4 py-3 text-white">
                <p className="text-[11px] font-extrabold uppercase tracking-[0.16em]">Contents (01 – 30)</p>
              </div>
              <ol className="max-h-[calc(100vh-17rem)] divide-y divide-border/70 overflow-y-auto p-2">
                {TERMS.map((item) => {
                  const isActive = activeClauseId === item.id;
                  return (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        className={`flex items-center gap-2 rounded-lg px-2.5 py-2 text-xs font-semibold transition-colors ${
                          isActive
                            ? "bg-primary text-primary-foreground"
                            : "text-navy/80 hover:bg-muted hover:text-navy"
                        }`}
                      >
                        <span
                          className={`font-mono text-[10px] font-extrabold ${
                            isActive ? "text-white/85" : "text-primary"
                          }`}
                        >
                          {String(item.number).padStart(2, "0")}
                        </span>
                        <span className="truncate">{item.title}</span>
                      </a>
                    </li>
                  );
                })}
              </ol>
              <div className="border-t-2 border-border bg-muted/50 p-3">
                <p className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-navy">Legal Inquiries</p>
                <a
                  href="mailto:Legal@CreditPartnerPro.com"
                  className="mt-1 block truncate text-xs font-bold text-primary hover:underline"
                >
                  Legal@CreditPartnerPro.com
                </a>
              </div>
            </div>
          </aside>

          {/* Main Clauses Column */}
          <div>
            {/* Search Filter (Screen only, matching Privacy Policy) */}
            <div className="mb-5 flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between print:hidden">
              <div className="relative flex-1">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
                  aria-hidden
                />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search terms (e.g. refund, arbitration, Colorado, liability, contact)..."
                  aria-label="Search Terms of Use"
                  className="w-full rounded-lg border-2 border-border bg-white py-2.5 pl-9 pr-9 text-xs text-foreground transition-colors placeholder:text-muted-foreground/70 focus:border-primary focus:outline-none sm:text-sm"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    aria-label="Clear search"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 cursor-pointer rounded p-0.5 text-muted-foreground hover:text-navy"
                  >
                    <X className="size-3.5" aria-hidden />
                  </button>
                )}
              </div>

              <span className="shrink-0 rounded-lg border-2 border-border bg-white px-3 py-2 text-center font-heading text-xs font-bold text-navy">
                Showing {matchingIds.size} of {TERMS.length}
              </span>
            </div>

            {matchingIds.size === 0 && (
              <div className="rounded-xl border-2 border-border bg-white p-8 text-center print:hidden">
                <p className="text-sm font-bold text-navy">No clauses match &ldquo;{query}&rdquo;.</p>
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  className="mt-2 cursor-pointer text-xs font-bold text-primary underline underline-offset-4 hover:text-navy"
                >
                  Show all sections
                </button>
              </div>
            )}

            <div className="space-y-4 print:space-y-0 print:divide-y print:divide-neutral-200">
              {TERMS.map((term) => {
                const isPrimary = term.number % 2 === 1;
                const isMatched = matchingIds.has(term.id);

                return (
                  <motion.article
                    key={term.id}
                    id={term.id}
                    initial={reduce ? { opacity: 1 } : { opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.4, ease }}
                    className={`print-avoid-break scroll-mt-28 overflow-hidden rounded-xl border-2 border-l-4 bg-white transition-colors duration-200 print:rounded-none print:border-0 print:bg-white print:px-0 ${
                      !isMatched ? "hidden print:block" : ""
                    } ${
                      isPrimary
                        ? "border-border border-l-primary hover:border-primary/60"
                        : "border-border border-l-navy hover:border-navy/60"
                    }`}
                  >
                    <div className="p-5 sm:p-6 print:px-0 print:py-3">
                      <SectionHeading
                        number={term.number}
                        title={term.title}
                        category={term.category}
                        accent={isPrimary ? "primary" : "navy"}
                        isContact={Boolean(term.isContact)}
                        isArbitration={term.number === 20}
                      />

                      {term.paragraphs.length > 0 && (
                        <div className="mt-3.5 space-y-3 text-xs leading-relaxed text-foreground/85 sm:text-sm print:mt-1.5 print:space-y-1.5 print:text-[9.25pt] print:leading-[1.5] print:text-neutral-800">
                          {term.paragraphs.map((p, idx) => {
                            const isHighlighted =
                              Boolean(term.highlightLastParagraph) && idx === term.paragraphs.length - 1;
                            return (
                              <p
                                key={idx}
                                className={
                                  isHighlighted
                                    ? "rounded-lg border-2 border-primary/25 bg-primary/[0.05] px-3.5 py-2.5 font-medium text-navy print:rounded-none print:border-0 print:bg-white print:p-0 print:font-normal print:text-neutral-800"
                                    : undefined
                                }
                              >
                                {p}
                              </p>
                            );
                          })}
                        </div>
                      )}

                      {term.incorporatedDocs && (
                        <ul className="mt-3 grid gap-2 sm:grid-cols-2 print:mt-1.5 print:grid-cols-1 print:gap-1">
                          {term.incorporatedDocs.map((doc) => (
                            <li key={doc.label}>
                              {doc.to ? (
                                <Link
                                  to={doc.to}
                                  className="group flex items-center justify-between gap-2 rounded-lg border-2 border-border bg-muted/35 px-3 py-2 text-xs font-bold text-navy transition-colors hover:border-primary hover:bg-primary/[0.06] hover:text-primary print:border-0 print:bg-white print:px-0 print:py-0.5 print:text-[9pt] print:font-normal print:text-neutral-800"
                                >
                                  <span className="flex items-center gap-2">
                                    <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-primary print:bg-navy" />
                                    <span>{doc.label}</span>
                                  </span>
                                  <ArrowUpRight
                                    className="size-3.5 shrink-0 text-primary transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 print:hidden"
                                    aria-hidden
                                  />
                                </Link>
                              ) : (
                                <div className="flex items-center gap-2 rounded-lg border-2 border-border bg-muted/35 px-3 py-2 text-xs font-semibold text-navy/90 print:border-0 print:bg-white print:px-0 print:py-0.5 print:text-[9pt] print:font-normal print:text-neutral-800">
                                  <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-navy" />
                                  <span>{doc.label}</span>
                                </div>
                              )}
                            </li>
                          ))}
                        </ul>
                      )}

                      {term.trailingParagraph && (
                        <p className="mt-3.5 text-xs leading-relaxed text-foreground/85 sm:text-sm print:mt-1.5 print:text-[9.25pt] print:leading-[1.5] print:text-neutral-800">
                          {term.trailingParagraph}
                        </p>
                      )}

                      {term.isContact && (
                        <div className="mt-3.5 flex flex-col justify-between gap-4 rounded-xl border-2 border-border bg-muted/40 p-4 sm:flex-row sm:items-center print:mt-2 print:block print:rounded-none print:border-0 print:bg-white print:p-0">
                          <address className="not-italic text-xs leading-relaxed text-foreground sm:text-sm print:text-[9.5pt]">
                            <p className="font-heading font-bold text-navy">Venturezone Partners Inc.</p>
                            <p>5500 Greenwood Plaza Blvd, Suite 13</p>
                            <p>Greenwood Village, CO 80111</p>
                            <p className="mt-1">
                              Email:{" "}
                              <a
                                href="mailto:Legal@CreditPartnerPro.com"
                                className="font-bold text-primary underline underline-offset-4 hover:text-navy print:text-navy print:no-underline"
                              >
                                Legal@CreditPartnerPro.com
                              </a>
                            </p>
                          </address>

                          <div className="flex shrink-0 flex-wrap items-center gap-2 print:hidden">
                            <a
                              href="mailto:Legal@CreditPartnerPro.com"
                              className="inline-flex items-center gap-1.5 rounded-lg bg-navy px-3.5 py-2 font-heading text-xs font-bold uppercase tracking-wider text-navy-foreground transition-colors hover:bg-primary"
                            >
                              <Mail className="size-3.5" aria-hidden />
                              Email Legal
                            </a>
                            <button
                              type="button"
                              onClick={handleCopyLegalEmail}
                              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border-2 border-border bg-white px-3 py-2 text-xs font-bold text-navy transition-colors hover:border-primary hover:text-primary"
                            >
                              {copiedEmail ? (
                                <>
                                  <Check className="size-3.5 text-primary" aria-hidden /> Copied
                                </>
                              ) : (
                                <>
                                  <Copy className="size-3.5" aria-hidden /> Copy
                                </>
                              )}
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SectionHeading({
  number,
  title,
  category,
  accent,
  isContact,
  isArbitration,
}: {
  number: number;
  title: string;
  category: string;
  accent: "primary" | "navy";
  isContact: boolean;
  isArbitration: boolean;
}) {
  const isPrimary = accent === "primary";
  return (
    <div className="flex items-center gap-3 print:block">
      <span
        className={`inline-flex size-9 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-extrabold print:hidden ${
          isPrimary ? "bg-primary text-primary-foreground" : "bg-navy text-navy-foreground"
        }`}
      >
        {isContact ? (
          <Building2 className="size-4" aria-hidden />
        ) : isArbitration ? (
          <Gavel className="size-4" aria-hidden />
        ) : (
          String(number).padStart(2, "0")
        )}
      </span>
      <div className="min-w-0">
        <span
          className={`inline-block rounded px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.14em] print:hidden ${
            isPrimary ? "bg-primary/12 text-primary" : "bg-navy/10 text-navy"
          }`}
        >
          {category}
        </span>
        <h2 className="mt-1 font-heading text-base font-bold leading-snug text-navy sm:text-lg print:mt-0 print:flex print:items-baseline print:gap-2 print:text-[10.5pt] print:font-bold print:text-navy">
          <span className="hidden font-mono text-[9.5pt] font-extrabold text-primary print:inline">
            {String(number).padStart(2, "0")}.
          </span>
          <span className="print:hidden">{number}. </span>
          <span>{title}</span>
        </h2>
      </div>
    </div>
  );
}

function ImportantDisclosure() {
  return (
    <section
      id="important-disclosure"
      className="print-avoid-break border-t-2 border-border bg-white py-10 md:py-12 print:mt-4 print:border-0 print:py-0"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 print:max-w-none print:px-0">
        <Reveal>
          <div className="rounded-xl border-2 border-disclosure-border/35 border-l-4 border-l-disclosure-border bg-disclosure p-5 text-sm leading-relaxed text-foreground sm:p-6 print:rounded-md print:border print:border-navy/30 print:border-l-[3px] print:border-l-navy print:bg-muted/35 print:p-3.5 print:text-[8.5pt] print:leading-[1.48] print:text-neutral-800">
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-disclosure-border print:mb-1 print:text-[8pt] print:text-navy">
              IMPORTANT DISCLOSURE
            </p>
            <p>
              Earnings and funding results are not guaranteed. Earnings vary and may be zero. Any earnings amounts shown
              are estimates based on the Credit Partner compensation structure and potential funding activity and are
              not promises of individual results. Matching, lender approval, funding amounts and timing are not
              guaranteed. Participation involves financial and credit risk. See our{" "}
              <Link className="font-semibold underline print:no-underline" to="/how-we-estimate-potential-earnings">
                Earnings Estimate Disclosure
              </Link>
              ,{" "}
              <Link className="font-semibold underline print:no-underline" to="/ftc-disclosures">
                FTC Disclosure
              </Link>{" "}
              and{" "}
              <a className="font-semibold underline print:no-underline" href="#top">
                Terms of Use
              </a>{" "}
              for additional information.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function PrintDocumentFooter() {
  return (
    <footer className="hidden print:block print-avoid-break print:mt-5">
      <div className="flex items-center justify-between border-t border-neutral-300 pt-2 text-[7.5pt] text-neutral-500">
        <span>Venturezone Partners Inc. · CreditPartnerPro.com/terms-of-use/ · Legal@CreditPartnerPro.com</span>
        <span>Copyright © 2026 CreditPartnerPro.com. All rights reserved.</span>
      </div>
    </footer>
  );
}

function TermsFooter() {
  return (
    <footer className="border-t-2 border-border bg-muted print:hidden">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div>
          <img src={LOGO_URL} alt="Credit Partner Pro" className="h-12 w-auto object-contain" loading="lazy" />
          <p className="mt-4 text-justify text-sm leading-relaxed text-muted-foreground">
            Connecting credit partners with entrepreneurs through structured, responsible partnerships.
          </p>
        </div>

        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-navy">Useful Links</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <Link to="/" className="text-muted-foreground transition-colors hover:text-primary">
                Home
              </Link>
            </li>
            <li>
              <a href="/#work" className="text-muted-foreground transition-colors hover:text-primary">
                How This Works
              </a>
            </li>
            <li>
              <a href="/#why" className="text-muted-foreground transition-colors hover:text-primary">
                What You Get
              </a>
            </li>
            <li>
              <Link to="/referral-program" className="text-muted-foreground transition-colors hover:text-primary">
                Referral Program
              </Link>
            </li>
            <li>
              <Link
                to="/how-we-estimate-potential-earnings"
                className="text-muted-foreground transition-colors hover:text-primary"
              >
                How We Estimate Potential Earnings
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-navy">Legal</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <Link to="/support" className="text-muted-foreground transition-colors hover:text-primary">
                Support
              </Link>
            </li>
            <li>
              <Link to="/ftc-disclosures" className="text-muted-foreground transition-colors hover:text-primary">
                FTC Disclosures
              </Link>
            </li>
            <li>
              <Link to="/privacy-policy" className="text-muted-foreground transition-colors hover:text-primary">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link to="/dispute-resolution" className="text-muted-foreground transition-colors hover:text-primary">
                Dispute Resolution
              </Link>
            </li>
            <li>
              <Link to="/terms-of-use" className="font-semibold text-primary transition-colors hover:text-primary">
                Terms of Use
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-navy">Contact Us</p>
          <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
            <li className="flex gap-2">
              <Phone className="size-4 shrink-0 text-primary" aria-hidden /> (720) 310-2748
            </li>
            <li className="flex gap-2">
              <Mail className="size-4 shrink-0 text-primary" aria-hidden /> Support@CreditPartnerPro.com
            </li>
            <li className="flex gap-2">
              <MapPin className="size-4 shrink-0 text-primary" aria-hidden /> 5500 Greenwood Plaza Blvd, Suite 130
              Greenwood Village, CO 80111
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-6 text-xs text-muted-foreground sm:flex-row sm:justify-between sm:px-6 lg:px-8">
          <p>Copyright © 2026 CreditPartnerPro.com All rights reserved.</p>
          <p>
            <a href={`${SITE}/communications-compliance`} className="hover:text-primary">
              Communications Compliance Statement
            </a>{" "}
            |{" "}
            <a href={`${SITE}/business-license`} className="hover:text-primary">
              See our Business License and Due-Diligence Documents
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
