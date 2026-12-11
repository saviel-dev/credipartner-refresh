import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useReducedMotion, useScroll, useSpring, type Variants } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  FileCheck2,
  Gavel,
  Handshake,
  Info,
  Mail,
  MapPin,
  MessageSquare,
  Navigation,
  Phone,
  Printer,
  Scale,
  Search,
  Send,
  ShieldAlert,
  X,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { LOGO_URL, Reveal } from "@/components/landing/shared";

const SITE = "https://creditpartnerpro.com";
const PAGE_TITLE = "Dispute Resolution | Credit Partner Pro";
const PAGE_DESCRIPTION =
  "Dispute Resolution Policy for CreditPartnerPro.com, operated by Venturezone Partners Inc. Learn about our Internal Mediation Process, arbitration terms, confidentiality, and rights.";
const SOCIAL_IMAGE = `${SITE}/images/og-credit-partner-pro.png`;

export const Route = createFileRoute("/dispute-resolution")({
  head: () => ({
    meta: [
      { title: PAGE_TITLE },
      { name: "description", content: PAGE_DESCRIPTION },
      { property: "og:title", content: PAGE_TITLE },
      { property: "og:description", content: PAGE_DESCRIPTION },
      { property: "og:url", content: `${SITE}/dispute-resolution-process/` },
      { property: "og:type", content: "website" },
      { property: "og:image", content: SOCIAL_IMAGE },
      { property: "og:image:secure_url", content: SOCIAL_IMAGE },
      { property: "og:image:type", content: "image/png" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Credit Partner Pro — Dispute Resolution" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: PAGE_TITLE },
      { name: "twitter:description", content: PAGE_DESCRIPTION },
      { name: "twitter:image", content: SOCIAL_IMAGE },
      { name: "twitter:image:alt", content: "Credit Partner Pro — Dispute Resolution" },
    ],
    links: [{ rel: "canonical", href: `${SITE}/dispute-resolution-process/` }],
  }),
  component: DisputeResolutionPage,
});

const ease = [0.22, 1, 0.36, 1] as const;
const springSnappy = { type: "spring", stiffness: 380, damping: 28 } as const;

const DISPUTE_SECTIONS = [
  {
    number: 1,
    id: "purpose",
    title: "Purpose of This Policy",
    shortTitle: "Purpose of This Policy",
    category: "Scope",
    accent: "primary" as const,
    Icon: Scale,
    searchText:
      "purpose policy structured process raising concerns addressing disputes informal resolution mediation arbitration lawful communications governmental regulatory law-enforcement agencies rights cannot legally waived",
  },
  {
    number: 2,
    id: "internal-mediation",
    title: "Internal Mediation: The First Step",
    shortTitle: "Internal Mediation",
    category: "First Step",
    accent: "navy" as const,
    Icon: Handshake,
    searchText:
      "internal mediation first step escalating dispute 2.1 how internal mediation works submit mediation request legal@creditpartnerpro.com follow-up contact phone whatsapp zoom resolution further steps 2.2 mediation important notice informal voluntary guarantee outcome",
  },
  {
    number: 3,
    id: "arbitration",
    title: "Dispute Resolution and Arbitration",
    shortTitle: "Arbitration Terms",
    category: "Arbitration",
    accent: "primary" as const,
    Icon: Gavel,
    searchText:
      "dispute resolution arbitration private disputes final binding individual basis class collective mass representative proceeding governmental regulatory law-enforcement federal arbitration act colorado law controlling agreement",
  },
  {
    number: 4,
    id: "confidentiality-liability",
    title: "Confidentiality, Risk Disclosure, and Limitation of Liability",
    shortTitle: "Confidentiality & Liability",
    category: "Liability",
    accent: "navy" as const,
    Icon: ShieldAlert,
    searchText:
      "confidentiality risk disclosure limitation liability responsibilities financial contractual truthful non-defamatory review communicate cooperate governmental regulatory law-enforcement agency exceed total amount paid $100 whichever greater",
  },
  {
    number: 5,
    id: "final-notes",
    title: "Final Notes",
    shortTitle: "Final Notes",
    category: "Summary",
    accent: "primary" as const,
    Icon: FileCheck2,
    searchText:
      "final notes structured process addressing concerns disputes guarantee result timeline cost savings outcome review applicable agreement procedures apply",
  },
] as const;

function DisputeResolutionPage() {
  const [activeNavSection, setActiveNavSection] = useState<string>("policy-body");
  const [activeClauseId, setActiveClauseId] = useState<string>(DISPUTE_SECTIONS[0].id);

  useEffect(() => {
    const mainIds = ["policy-body", "internal-mediation", "important-disclosure"];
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

    const clauseEls = DISPUTE_SECTIONS.map((s) => document.getElementById(s.id)).filter(
      (el): el is HTMLElement => el !== null,
    );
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
      <DisputeNav activeSection={activeNavSection} />
      <main>
        <PrintDocumentHeader />
        <DisputeHero />
        <DisputeBody activeClauseId={activeClauseId} />
        <ImportantDisclosure />
        <PrintDocumentFooter />
      </main>
      <DisputeFooter />
    </div>
  );
}

function DisputeNav({ activeSection }: { activeSection: string }) {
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
    { id: "policy-body", label: "Full Policy" },
    { id: "internal-mediation", label: "Internal Mediation" },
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
            aria-label="Dispute Resolution sections"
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
                      {...(reduce ? {} : { layoutId: "dispute-active-nav" })}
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
          <p className="font-bold text-navy">Venturezone Partners Inc (CreditPartnerPro.com)</p>
          <p>5500 Greenwood Plaza Blvd, Suite 130, Greenwood Village, CO 80111</p>
          <p>legal@CreditPartnerPro.com · (720) 310-2748 · creditpartnerpro.com</p>
        </div>
      </div>

      <div aria-hidden className="flex h-[3px] w-full">
        <span className="w-3/4 bg-navy" />
        <span className="w-1/4 bg-primary" />
      </div>

      <div className="mt-4 flex items-baseline justify-between gap-4">
        <div>
          <p className="text-[7.5pt] font-extrabold uppercase tracking-[0.2em] text-primary">
            Official Dispute Resolution Policy
          </p>
          <h1 className="mt-0.5 font-hero text-[20pt] font-extrabold uppercase leading-tight tracking-tight text-navy">
            Dispute Resolution
          </h1>
        </div>
        <div className="text-right text-[8pt] text-neutral-500">
          <p className="font-semibold text-navy">5 Policy Sections</p>
          <p>Ref: CPP-DISPUTE-RESOLUTION</p>
        </div>
      </div>

      <p className="mt-3 border-l-[3px] border-primary bg-muted/40 px-3.5 py-2.5 text-[9.5pt] leading-relaxed text-neutral-800">
        At CreditPartnerPro.com, operated by Venturezone Partners Inc (&ldquo;Company,&rdquo; &ldquo;we,&rdquo;
        &ldquo;our,&rdquo; or &ldquo;us&rdquo;), we aim to provide a clear process for addressing disputes and concerns.
        This Dispute Resolution Policy is intended to explain the steps that may apply when an individual raises a
        concern relating to our services.
      </p>
    </header>
  );
}

function DisputeHero() {
  const reduce = useReducedMotion();
  const container: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.07 } } };
  const item: Variants = reduce
    ? { hidden: { opacity: 1 }, show: { opacity: 1 } }
    : { hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0, transition: { duration: 0.42, ease } } };

  const stages = [
    {
      step: "01",
      label: "Informal Resolution",
      caption: "Raise concerns directly & openly",
      href: "#purpose",
      accent: "navy" as const,
      Icon: MessageSquare,
    },
    {
      step: "02",
      label: "Internal Mediation",
      caption: "Submit via legal@CreditPartnerPro.com",
      href: "#internal-mediation",
      accent: "primary" as const,
      Icon: Handshake,
    },
    {
      step: "03",
      label: "Binding Arbitration",
      caption: "FAA & Colorado law (where applicable)",
      href: "#arbitration",
      accent: "navy" as const,
      Icon: Gavel,
    },
  ];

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
        <div className="overflow-hidden rounded-2xl border-2 border-navy bg-white">
          {/* Top flat navy bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 bg-navy px-5 py-2.5 text-white sm:px-7">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded bg-primary px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-[0.16em] text-primary-foreground">
                <Scale className="size-3" aria-hidden />
                Dispute Resolution Policy
              </span>
              <span className="hidden text-[10px] font-bold uppercase tracking-[0.14em] text-white/75 sm:inline">
                Venturezone Partners Inc · FAA &amp; Colorado Law
              </span>
            </div>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-white/30 bg-white/10 px-2.5 py-1 font-heading text-[10px] font-bold uppercase tracking-wider text-white transition-colors hover:border-white hover:bg-white hover:text-navy"
            >
              <Printer className="size-3" aria-hidden />
              Print Policy
            </button>
          </div>

          <div className="p-5 sm:p-7">
            <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
              <div className="max-w-3xl">
                <motion.h1
                  variants={item}
                  className="font-hero text-3xl font-extrabold uppercase leading-[1.05] tracking-tight text-navy sm:text-4xl lg:text-[2.6rem]"
                >
                  Dispute <span className="text-primary">Resolution</span>
                </motion.h1>

                <motion.p
                  variants={item}
                  className="mt-3 text-sm leading-relaxed text-foreground/85 sm:text-[15px]"
                >
                  At CreditPartnerPro.com, operated by Venturezone Partners Inc (&ldquo;Company,&rdquo;
                  &ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;), we aim to provide a clear process for
                  addressing disputes and concerns. This Dispute Resolution Policy is intended to explain the steps that
                  may apply when an individual raises a concern relating to our services.
                </motion.p>
              </div>

              <motion.div variants={item} className="shrink-0">
                <motion.a
                  href="mailto:legal@CreditPartnerPro.com"
                  whileHover={reduce ? {} : { y: -2 }}
                  whileTap={reduce ? {} : { scale: 0.98 }}
                  transition={springSnappy}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-5 py-2.5 font-heading text-xs font-extrabold uppercase tracking-wider text-primary-foreground transition-colors hover:bg-navy sm:text-sm"
                >
                  <Send className="size-3.5" aria-hidden />
                  Start Mediation Request
                </motion.a>
              </motion.div>
            </div>

            {/* 3-Stage Flat Escalation Stepper */}
            <motion.div
              variants={item}
              className="mt-6 grid gap-3 border-t-2 border-border pt-5 sm:grid-cols-3"
            >
              {stages.map(({ step, label, caption, href, accent, Icon }, idx) => (
                <a
                  key={step}
                  href={href}
                  className={`group relative flex items-center gap-3 rounded-xl border-2 bg-muted/40 px-3.5 py-3 transition-colors ${
                    accent === "primary"
                      ? "border-primary/40 hover:border-primary hover:bg-primary/[0.06]"
                      : "border-border hover:border-navy hover:bg-navy/[0.04]"
                  }`}
                >
                  <span
                    className={`inline-flex size-10 shrink-0 items-center justify-center rounded-lg transition-transform duration-200 group-hover:scale-105 ${
                      accent === "primary" ? "bg-primary text-primary-foreground" : "bg-navy text-navy-foreground"
                    }`}
                  >
                    <Icon className="size-4" aria-hidden />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-1.5">
                      <span className="font-mono text-[10px] font-extrabold text-primary">{step}</span>
                      <span className="truncate font-heading text-xs font-bold text-navy sm:text-sm">{label}</span>
                    </span>
                    <span className="mt-0.5 block truncate text-[11px] text-muted-foreground">{caption}</span>
                  </span>
                  {idx < stages.length - 1 && (
                    <ArrowRight
                      aria-hidden
                      className="hidden size-3.5 shrink-0 text-navy/40 transition-transform group-hover:translate-x-0.5 group-hover:text-primary sm:block"
                    />
                  )}
                </a>
              ))}
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

function DisputeBody({ activeClauseId }: { activeClauseId: string }) {
  const reduce = useReducedMotion();
  const [query, setQuery] = useState("");
  const [copiedEmail, setCopiedEmail] = useState(false);

  const matchingIds = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return new Set<string>(DISPUTE_SECTIONS.map((s) => s.id));
    return new Set<string>(
      DISPUTE_SECTIONS.filter(
        (s) =>
          s.title.toLowerCase().includes(q) ||
          s.category.toLowerCase().includes(q) ||
          s.searchText.includes(q) ||
          String(s.number) === q,
      ).map((s) => s.id),
    );
  }, [query]);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText("legal@CreditPartnerPro.com");
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  }

  const cardClass = (id: string, accent: "primary" | "navy") =>
    `print-avoid-break scroll-mt-28 overflow-hidden rounded-xl border-2 border-l-4 bg-white transition-colors duration-200 print:rounded-none print:border-0 print:bg-white print:px-0 ${
      !matchingIds.has(id) ? "hidden print:block" : ""
    } ${
      accent === "primary"
        ? "border-border border-l-primary hover:border-primary/60"
        : "border-border border-l-navy hover:border-navy/60"
    }`;

  return (
    <section id="policy-body" className="bg-muted py-12 lg:py-16 print:bg-white print:py-0">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 print:max-w-none print:px-0">
        <div className="grid items-start gap-8 lg:grid-cols-[260px_1fr] print:block">
          {/* Sticky Desktop Table of Contents */}
          <aside className="hidden lg:sticky lg:top-28 lg:block print:hidden" aria-label="Dispute Resolution contents">
            <div className="overflow-hidden rounded-xl border-2 border-border bg-white">
              <div className="border-b-2 border-border bg-navy px-4 py-3 text-white">
                <p className="text-[11px] font-extrabold uppercase tracking-[0.16em]">Contents (01 – 05)</p>
              </div>
              <ol className="divide-y divide-border/70 p-2">
                {DISPUTE_SECTIONS.map((item) => {
                  const isActive = activeClauseId === item.id;
                  return (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        className={`flex items-center gap-2 rounded-lg px-2.5 py-2.5 text-xs font-semibold transition-colors ${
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
                        <span className="truncate">{item.shortTitle}</span>
                      </a>
                    </li>
                  );
                })}
              </ol>
              <div className="border-t-2 border-border bg-muted/50 p-3">
                <p className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-navy">Mediation Desk</p>
                <a
                  href="mailto:legal@CreditPartnerPro.com"
                  className="mt-1 block truncate text-xs font-bold text-primary hover:underline"
                >
                  legal@CreditPartnerPro.com
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="mt-2 inline-flex cursor-pointer items-center gap-1 rounded border border-border bg-white px-2 py-1 text-[10px] font-bold text-navy transition-colors hover:border-primary hover:text-primary"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="size-3 text-primary" aria-hidden /> Email Copied
                    </>
                  ) : (
                    <>
                      <Copy className="size-3" aria-hidden /> Copy Email
                    </>
                  )}
                </button>
              </div>
            </div>
          </aside>

          {/* Main Clauses Column */}
          <div>
            {/* Search Filter (Screen only) */}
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
                  placeholder="Search policy (e.g. mediation, Zoom, arbitration, Colorado, $100)..."
                  aria-label="Search Dispute Resolution Policy"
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
                Showing {matchingIds.size} of {DISPUTE_SECTIONS.length}
              </span>
            </div>

            {matchingIds.size === 0 && (
              <div className="rounded-xl border-2 border-border bg-white p-8 text-center print:hidden">
                <p className="text-sm font-bold text-navy">No policy sections match &ldquo;{query}&rdquo;.</p>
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
              {/* 1. Purpose of This Policy */}
              <motion.article
                id="purpose"
                initial={reduce ? { opacity: 1 } : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, ease }}
                className={cardClass("purpose", "primary")}
              >
                <div className="p-5 sm:p-6 print:px-0 print:py-3">
                  <SectionHeading number={1} title="Purpose of This Policy" category="Scope" accent="primary" Icon={Scale} />
                  <p className="mt-3.5 text-xs leading-relaxed text-foreground/85 sm:text-sm print:mt-1.5 print:text-[9.5pt] print:leading-[1.52] print:text-neutral-800">
                    This Policy is intended to provide a structured process for raising concerns and addressing certain
                    disputes. Depending on the nature of the issue and the applicable agreement, concerns may be
                    addressed through informal resolution, mediation, or arbitration. Nothing in this Policy limits
                    lawful communications with governmental, regulatory, or law-enforcement agencies or any rights that
                    cannot legally be waived.
                  </p>
                </div>
              </motion.article>

              {/* 2. Internal Mediation: The First Step */}
              <motion.article
                id="internal-mediation"
                initial={reduce ? { opacity: 1 } : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, ease }}
                className={cardClass("internal-mediation", "navy")}
              >
                <div className="p-5 sm:p-6 print:px-0 print:py-3">
                  <SectionHeading
                    number={2}
                    title="Internal Mediation: The First Step"
                    category="First Step"
                    accent="navy"
                    Icon={Handshake}
                  />

                  <p className="mt-3.5 text-xs leading-relaxed text-foreground/85 sm:text-sm print:mt-1.5 print:text-[9.5pt] print:leading-[1.52] print:text-neutral-800">
                    Before escalating a dispute, we encourage individuals to use our Internal Mediation Process where
                    available. Internal mediation is intended to provide an informal opportunity to discuss concerns
                    before pursuing other dispute-resolution options.
                  </p>

                  {/* 2.1. How Internal Mediation Works */}
                  <div className="mt-4 border-t-2 border-muted pt-4 print:mt-2.5 print:border-t print:border-neutral-200 print:pt-2">
                    <h3 className="font-heading text-sm font-extrabold text-navy sm:text-base print:text-[10pt]">
                      2.1. How Internal Mediation Works
                    </h3>

                    <div className="mt-3 grid gap-3 sm:grid-cols-3 print:mt-1.5 print:grid-cols-1 print:gap-1.5">
                      <div className="flex flex-col rounded-lg border-2 border-border bg-muted/35 p-3.5 print:rounded-none print:border-0 print:bg-white print:p-0">
                        <div className="flex items-center justify-between gap-2 print:block">
                          <span className="font-heading text-xs font-extrabold text-navy print:text-[9.5pt]">
                            Submit a Mediation Request:
                          </span>
                          <span className="rounded bg-primary px-1.5 py-0.5 font-mono text-[10px] font-bold text-white print:hidden">
                            A
                          </span>
                        </div>
                        <p className="mt-2 text-xs leading-relaxed text-foreground/85 print:mt-0.5 print:text-[9pt]">
                          If you have a concern, you may visit{" "}
                          <a
                            href="mailto:legal@CreditPartnerPro.com"
                            className="break-all font-bold text-primary underline underline-offset-2 hover:text-navy print:text-navy print:no-underline"
                          >
                            legal@CreditPartnerPro.com
                          </a>{" "}
                          and provide details about the issue.
                        </p>
                      </div>

                      <div className="flex flex-col rounded-lg border-2 border-border bg-muted/35 p-3.5 print:rounded-none print:border-0 print:bg-white print:p-0">
                        <div className="flex items-center justify-between gap-2 print:block">
                          <span className="font-heading text-xs font-extrabold text-navy print:text-[9.5pt]">
                            Follow-Up Contact:
                          </span>
                          <span className="rounded bg-navy px-1.5 py-0.5 font-mono text-[10px] font-bold text-white print:hidden">
                            B
                          </span>
                        </div>
                        <p className="mt-2 text-xs leading-relaxed text-foreground/85 print:mt-0.5 print:text-[9pt]">
                          We may contact you to discuss the issue by phone, WhatsApp, Zoom, or another appropriate
                          communication method.
                        </p>
                        <div className="mt-auto flex flex-wrap gap-1 pt-2.5 print:hidden">
                          {["Phone", "WhatsApp", "Zoom"].map((ch) => (
                            <span
                              key={ch}
                              className="rounded border border-navy/15 bg-white px-2 py-0.5 text-[10px] font-bold text-navy"
                            >
                              {ch}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="flex flex-col rounded-lg border-2 border-border bg-muted/35 p-3.5 print:rounded-none print:border-0 print:bg-white print:p-0">
                        <div className="flex items-center justify-between gap-2 print:block">
                          <span className="font-heading text-xs font-extrabold text-navy print:text-[9.5pt]">
                            Resolution and Further Steps:
                          </span>
                          <span className="rounded bg-primary px-1.5 py-0.5 font-mono text-[10px] font-bold text-white print:hidden">
                            C
                          </span>
                        </div>
                        <p className="mt-2 text-xs leading-relaxed text-foreground/85 print:mt-0.5 print:text-[9pt]">
                          If the issue is not resolved during the initial discussion, additional follow-up may be
                          scheduled as appropriate.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* 2.2. Mediation Important Notice */}
                  <div className="mt-4 rounded-lg border-2 border-navy/20 bg-navy/[0.04] p-4 print:mt-2.5 print:rounded-none print:border print:border-neutral-300 print:bg-muted/30 print:p-2.5">
                    <h3 className="flex items-center gap-1.5 font-heading text-xs font-extrabold uppercase tracking-[0.12em] text-navy sm:text-sm print:text-[9.5pt] print:normal-case print:tracking-normal">
                      <Info className="size-3.5 text-primary print:hidden" aria-hidden />
                      2.2. Mediation Important Notice
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-foreground/85 sm:text-sm print:mt-0.5 print:text-[9pt]">
                      Internal mediation is informal and voluntary unless otherwise stated in an applicable agreement.
                      Participation in mediation does not guarantee resolution of any issue or any particular outcome.
                    </p>
                  </div>
                </div>
              </motion.article>

              {/* 3. Dispute Resolution and Arbitration */}
              <motion.article
                id="arbitration"
                initial={reduce ? { opacity: 1 } : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, ease }}
                className={cardClass("arbitration", "primary")}
              >
                <div className="p-5 sm:p-6 print:px-0 print:py-3">
                  <SectionHeading
                    number={3}
                    title="Dispute Resolution and Arbitration"
                    category="Arbitration"
                    accent="primary"
                    Icon={Gavel}
                  />

                  <div className="mt-3 flex flex-wrap gap-1.5 print:hidden">
                    {["Federal Arbitration Act", "Colorado Law", "Individual Basis"].map((pill) => (
                      <span
                        key={pill}
                        className="rounded-md border border-primary/25 bg-primary/[0.07] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-[0.12em] text-navy"
                      >
                        {pill}
                      </span>
                    ))}
                  </div>

                  <div className="mt-3.5 space-y-3 text-xs leading-relaxed text-foreground/85 sm:text-sm print:mt-1.5 print:space-y-1.5 print:text-[9.5pt] print:leading-[1.52] print:text-neutral-800">
                    <p>
                      Certain private disputes may be subject to final and binding arbitration under the applicable
                      agreement. To the extent stated in the applicable agreement and permitted by law, arbitration may
                      be conducted on an individual basis rather than as a class, collective, mass, or representative
                      proceeding. Nothing in this Policy limits lawful communications with governmental, regulatory, or
                      law-enforcement agencies or any rights that cannot legally be waived.
                    </p>
                    <p>
                      Arbitration, if applicable, shall be administered as provided in the controlling agreement. This
                      clause is governed by the Federal Arbitration Act and Colorado law, except to the extent otherwise
                      required by applicable law.
                    </p>
                  </div>
                </div>
              </motion.article>

              {/* 4. Confidentiality, Risk Disclosure, and Limitation of Liability */}
              <motion.article
                id="confidentiality-liability"
                initial={reduce ? { opacity: 1 } : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, ease }}
                className={cardClass("confidentiality-liability", "navy")}
              >
                <div className="p-5 sm:p-6 print:px-0 print:py-3">
                  <SectionHeading
                    number={4}
                    title="Confidentiality, Risk Disclosure, and Limitation of Liability"
                    category="Liability"
                    accent="navy"
                    Icon={ShieldAlert}
                  />

                  <div className="mt-3.5 space-y-3 text-xs leading-relaxed text-foreground/85 sm:text-sm print:mt-1.5 print:space-y-1.5 print:text-[9.5pt] print:leading-[1.52] print:text-neutral-800">
                    <p>
                      Individuals interacting with the Company should understand their responsibilities and the risks
                      associated with our services. Participation may involve financial, contractual, and other risks
                      depending on the service and the applicable agreements.
                    </p>
                    <p>
                      Any confidentiality obligations apply only to the extent stated in the applicable agreement and do
                      not restrict any person&apos;s right to provide a truthful or non-defamatory review or to
                      communicate or cooperate with any governmental, regulatory, or law-enforcement agency.
                    </p>
                    <p className="rounded-lg border-2 border-border bg-muted/40 px-3.5 py-2.5 font-semibold text-navy print:rounded-none print:border-0 print:bg-white print:p-0 print:font-normal print:text-neutral-800">
                      To the extent permitted by applicable law and the controlling agreement, the Company&apos;s
                      liability, if any, shall not exceed the total amount actually paid by the individual for the
                      applicable service, or $100, whichever is greater.
                    </p>
                  </div>
                </div>
              </motion.article>

              {/* 5. Final Notes */}
              <motion.article
                id="final-notes"
                initial={reduce ? { opacity: 1 } : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, ease }}
                className={cardClass("final-notes", "primary")}
              >
                <div className="p-5 sm:p-6 print:px-0 print:py-3">
                  <SectionHeading number={5} title="Final Notes" category="Summary" accent="primary" Icon={FileCheck2} />
                  <p className="mt-3.5 text-xs leading-relaxed text-foreground/85 sm:text-sm print:mt-1.5 print:text-[9.5pt] print:leading-[1.52] print:text-neutral-800">
                    This Policy is intended to describe a structured process for addressing concerns and certain
                    disputes. It does not guarantee any particular result, timeline, cost savings, or outcome.
                    Individuals should review the applicable agreement carefully to understand which dispute-resolution
                    procedures apply.
                  </p>
                </div>
              </motion.article>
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
  Icon,
}: {
  number: number;
  title: string;
  category: string;
  accent: "primary" | "navy";
  Icon: typeof Scale;
}) {
  const isPrimary = accent === "primary";
  return (
    <div className="flex items-center gap-3 print:block">
      <span
        className={`inline-flex size-9 shrink-0 items-center justify-center rounded-lg print:hidden ${
          isPrimary ? "bg-primary text-primary-foreground" : "bg-navy text-navy-foreground"
        }`}
      >
        <Icon className="size-4" aria-hidden />
      </span>
      <div className="min-w-0">
        <span
          className={`inline-block rounded px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.14em] print:hidden ${
            isPrimary ? "bg-primary/12 text-primary" : "bg-navy/10 text-navy"
          }`}
        >
          {category}
        </span>
        <h2 className="mt-1 font-heading text-base font-bold leading-snug text-navy sm:text-lg print:mt-0 print:flex print:items-baseline print:gap-2 print:text-[11pt] print:font-bold print:text-navy">
          <span className="hidden font-mono text-[10pt] font-extrabold text-primary print:inline">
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
              <Link className="font-semibold underline print:no-underline" to="/terms-of-use">
                Terms of Use
              </Link>{" "}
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
        <span>Venturezone Partners Inc · CreditPartnerPro.com · legal@CreditPartnerPro.com</span>
        <span>Copyright © 2026 CreditPartnerPro.com. All rights reserved.</span>
      </div>
    </footer>
  );
}

function DisputeFooter() {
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
              <Link
                to="/dispute-resolution"
                className="font-semibold text-primary transition-colors hover:text-primary"
              >
                Dispute Resolution
              </Link>
            </li>
            <li>
              <Link to="/terms-of-use" className="text-muted-foreground transition-colors hover:text-primary">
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
