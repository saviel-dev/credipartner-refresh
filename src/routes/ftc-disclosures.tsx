import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useReducedMotion, useScroll, useSpring, type Variants } from "framer-motion";
import {
  ArrowDown,
  ArrowLeft,
  Check,
  FileSignature,
  Gavel,
  Globe,
  Hand,
  Landmark,
  Languages,
  Lock,
  Mail,
  MapPin,
  MessageSquareCheck,
  Navigation,
  Phone,
  Printer,
  Scale,
  Search,
  ShieldAlert,
  Users,
  Video,
  X,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { LOGO_URL, Reveal } from "@/components/landing/shared";

const SITE = "https://creditpartnerpro.com";
const PAGE_TITLE = "FTC Disclosures | Credit Partner Pro";
const PAGE_DESCRIPTION =
  "Please read these FTC Disclosures carefully to help avoid misunderstandings. Provided to the Business Partner (Credit Partner) at various stages of the process.";
const SOCIAL_IMAGE = `${SITE}/images/og-credit-partner-pro.png`;

export const Route = createFileRoute("/ftc-disclosures")({
  head: () => ({
    meta: [
      { title: PAGE_TITLE },
      { name: "description", content: PAGE_DESCRIPTION },
      { property: "og:title", content: PAGE_TITLE },
      { property: "og:description", content: PAGE_DESCRIPTION },
      { property: "og:url", content: `${SITE}/ftc-disclosures/` },
      { property: "og:type", content: "website" },
      { property: "og:image", content: SOCIAL_IMAGE },
      { property: "og:image:secure_url", content: SOCIAL_IMAGE },
      { property: "og:image:type", content: "image/png" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Credit Partner Pro — FTC Disclosures" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: PAGE_TITLE },
      { name: "twitter:description", content: PAGE_DESCRIPTION },
      { name: "twitter:image", content: SOCIAL_IMAGE },
      { name: "twitter:image:alt", content: "Credit Partner Pro — FTC Disclosures" },
    ],
    links: [{ rel: "canonical", href: `${SITE}/ftc-disclosures/` }],
  }),
  component: FtcDisclosuresPage,
});

const ease = [0.22, 1, 0.36, 1] as const;
const springSnappy = { type: "spring", stiffness: 380, damping: 28 } as const;

interface DisclosureItem {
  number: number;
  id: string;
  title: string;
  shortTitle: string;
  body: string;
  category: string;
  accent: "primary" | "navy";
  Icon: typeof Landmark;
}

const DISCLOSURES: DisclosureItem[] = [
  {
    number: 1,
    id: "disclosure-1",
    title: "Entrepreneur Repayment Responsibility",
    shortTitle: "Repayment Responsibility",
    body: "Under the agreement between the parties, the Entrepreneur is responsible for repayment. However, if the Credit Partner signs or personally guarantees financing, the lender may hold the Credit Partner responsible under the lender's agreement if the Entrepreneur does not perform.",
    category: "Liability",
    accent: "primary",
    Icon: Landmark,
  },
  {
    number: 2,
    id: "disclosure-2",
    title: "Do Your Due Diligence",
    shortTitle: "Do Your Due Diligence",
    body: "You will have an opportunity to meet the Entrepreneur in a 3-way video call before signing the Partnership Agreement. Use this opportunity to ask questions, evaluate the opportunity, and decide whether you are comfortable proceeding. You are under no obligation to move forward unless and until you choose to sign the Partnership Agreement.",
    category: "Evaluation",
    accent: "navy",
    Icon: Video,
  },
  {
    number: 3,
    id: "disclosure-3",
    title: "Program Risks and Contractual Protections",
    shortTitle: "Risks & Protections",
    body: "Participation involves financial and credit risk. Contractual protections may provide rights between the Credit Partner and Entrepreneur, but they do not eliminate obligations to lenders or guarantee repayment, reimbursement, earnings, or any particular outcome.",
    category: "Risk",
    accent: "primary",
    Icon: ShieldAlert,
  },
  {
    number: 4,
    id: "disclosure-4",
    title: "Our Role in the Process",
    shortTitle: "Our Role",
    body: "Our primary role is facilitating the introduction and matching process. We do not control lender decisions, repayment performance, the parties' subsequent relationship, or funding outcomes.",
    category: "Role",
    accent: "navy",
    Icon: Users,
  },
  {
    number: 5,
    id: "disclosure-5",
    title: "No Immigration Sponsorship Obligation",
    shortTitle: "No Immigration Sponsorship",
    body: "You are not expected to sponsor or support the Entrepreneur's visa, relocation, or immigration matters. Your role relates to participation in a business funding arrangement using your credit, subject to the applicable agreements.",
    category: "Scope",
    accent: "primary",
    Icon: Globe,
  },
  {
    number: 6,
    id: "disclosure-6",
    title: "Language and Legal Understanding",
    shortTitle: "Language & Legal Terms",
    body: "All agreements are written in English and governed by applicable U.S. law as stated in the agreement. If English is not your first language, you should review the agreement carefully and, if needed, obtain translation or independent advice before signing. You should sign only if you understand and accept the terms.",
    category: "Legal",
    accent: "navy",
    Icon: Languages,
  },
  {
    number: 7,
    id: "disclosure-7",
    title: "Information Sharing and Personal Caution",
    shortTitle: "Information & Caution",
    body: "Your information is shared only as permitted by the applicable agreements and privacy practices. You should use appropriate caution in your interactions and raise any concerns before signing any agreement.",
    category: "Privacy",
    accent: "primary",
    Icon: Lock,
  },
  {
    number: 8,
    id: "disclosure-8",
    title: "You Have Final Say",
    shortTitle: "You Have Final Say",
    body: "You are under no obligation to proceed with any proposed match. If something does not feel right before signing, you may decline to move forward.",
    category: "Autonomy",
    accent: "navy",
    Icon: Hand,
  },
  {
    number: 9,
    id: "disclosure-9",
    title: "Signing the Agreement Is a Serious Commitment",
    shortTitle: "Serious Commitment",
    body: "Once you sign the Partnership Agreement, the parties may begin moving forward in reliance on that agreement and any related financing steps. You should sign only when you are confident in your decision.",
    category: "Commitment",
    accent: "primary",
    Icon: FileSignature,
  },
  {
    number: 10,
    id: "disclosure-10",
    title: "Reviews and Government Communications",
    shortTitle: "Reviews & Agencies",
    body: "Nothing in this Agreement restricts any person's right to provide a truthful or non-defamatory review or to communicate or cooperate with any governmental, regulatory, or law-enforcement agency.",
    category: "Rights",
    accent: "navy",
    Icon: MessageSquareCheck,
  },
  {
    number: 11,
    id: "disclosure-11",
    title: "Arbitration and Non-Waivable Rights",
    shortTitle: "Arbitration & Rights",
    body: "Certain private disputes may be subject to binding arbitration under the applicable agreement. Nothing limits lawful communications with governmental or regulatory agencies or any rights that cannot legally be waived.",
    category: "Disputes",
    accent: "primary",
    Icon: Gavel,
  },
];

function FtcDisclosuresPage() {
  const [activeNavSection, setActiveNavSection] = useState<string>("disclosures");
  const [activeDisclosureId, setActiveDisclosureId] = useState<string>(DISCLOSURES[0]?.id ?? "disclosure-1");
  const [reviewedIds, setReviewedIds] = useState<string[]>([]);

  useEffect(() => {
    const sectionIds = ["disclosures", "important-disclosure"];
    const sectionEls = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    const sectionObserver = new IntersectionObserver(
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

    sectionEls.forEach((el) => sectionObserver.observe(el));

    const itemEls = DISCLOSURES.map((d) => document.getElementById(d.id)).filter(
      (el): el is HTMLElement => el !== null,
    );

    const itemObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) {
          setActiveDisclosureId(visible[0].target.id);
        }
      },
      { rootMargin: "-18% 0px -65% 0px", threshold: [0, 0.25, 0.5] },
    );

    itemEls.forEach((el) => itemObserver.observe(el));

    return () => {
      sectionObserver.disconnect();
      itemObserver.disconnect();
    };
  }, []);

  function toggleReviewed(id: string) {
    setReviewedIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  }

  return (
    <div className="print-doc-page min-h-screen bg-background font-sans text-foreground print:min-h-0 print:bg-white">
      <DisclosuresNav activeSection={activeNavSection} />
      <main>
        <PrintDocumentHeader />
        <DisclosuresHero reviewedIds={reviewedIds} />
        <DisclosuresBody
          activeDisclosureId={activeDisclosureId}
          reviewedIds={reviewedIds}
          onToggleReviewed={toggleReviewed}
        />
        <ImportantDisclosure />
        <PrintDocumentFooter />
      </main>
      <DisclosuresFooter />
    </div>
  );
}

function DisclosuresNav({ activeSection }: { activeSection: string }) {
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
    { id: "disclosures", label: "All 11 Disclosures" },
    { id: "important-disclosure", label: "Important Disclosure" },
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
            aria-label="FTC Disclosures sections"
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
                      {...(reduce ? {} : { layoutId: "ftc-active-nav" })}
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
          <p className="font-bold text-navy">Credit Partner Pro</p>
          <p>5500 Greenwood Plaza Blvd, Suite 130, Greenwood Village, CO 80111</p>
          <p>(720) 310-2748 · Support@CreditPartnerPro.com · creditpartnerpro.com</p>
        </div>
      </div>

      {/* Crisp two-tone corporate letterhead rule */}
      <div aria-hidden className="flex h-[3px] w-full">
        <span className="w-3/4 bg-navy" />
        <span className="w-1/4 bg-primary" />
      </div>

      <div className="mt-4 flex items-baseline justify-between gap-4">
        <div>
          <p className="text-[7.5pt] font-extrabold uppercase tracking-[0.2em] text-primary">
            Official Regulatory Disclosure Document
          </p>
          <h1 className="mt-0.5 font-hero text-[20pt] font-extrabold uppercase leading-tight tracking-tight text-navy">
            FTC Disclosures
          </h1>
        </div>
        <div className="text-right text-[8pt] text-neutral-500">
          <p className="font-semibold text-navy">11 Partner Disclosures</p>
          <p>Ref: CPP-FTC-DISCLOSURES</p>
        </div>
      </div>

      <p className="mt-3 border-l-[3px] border-primary bg-muted/40 px-3.5 py-2.5 text-[9.5pt] leading-relaxed text-neutral-800">
        Please read these disclosures carefully to help avoid misunderstandings. These disclosures are provided to the
        Business Partner (also referred to as the &ldquo;Credit Partner&rdquo;) at various stages of the process.
      </p>
    </header>
  );
}

function DisclosuresHero({ reviewedIds }: { reviewedIds: string[] }) {
  const reduce = useReducedMotion();
  const reviewedCount = reviewedIds.length;
  const totalCount = DISCLOSURES.length;

  const container: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.07 } } };
  const item: Variants = reduce
    ? { hidden: { opacity: 1 }, show: { opacity: 1 } }
    : { hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0, transition: { duration: 0.42, ease } } };

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b-2 border-border bg-white pt-32 pb-8 md:pt-[128px] md:pb-10 lg:pt-[134px] lg:pb-10 print:hidden"
    >
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8"
      >
        {/* Crisp Editorial Flat Document Masthead */}
        <div className="relative overflow-hidden rounded-2xl border-2 border-navy bg-muted/45">
          {/* Solid left & top flat color bars */}
          <div aria-hidden className="absolute inset-y-0 left-0 w-2 bg-navy" />
          <div aria-hidden className="absolute right-0 top-0 h-2 w-40 bg-primary" />

          <div className="p-5 pl-7 sm:p-7 sm:pl-9 lg:p-8 lg:pl-10">
            {/* Top Meta Row */}
            <motion.div variants={item} className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-md bg-navy px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.16em] text-white">
                  <Scale className="size-3.5 text-primary" aria-hidden />
                  FTC Compliance Brief
                </span>
                <span className="rounded-md bg-primary/12 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.14em] text-primary">
                  {totalCount} Partner Disclosures
                </span>
                <span className="hidden rounded-md border border-border bg-white px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-navy/75 sm:inline-block">
                  U.S. Law · English
                </span>
              </div>

              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border-2 border-navy/20 bg-white px-3 py-1.5 font-heading text-[11px] font-bold uppercase tracking-wider text-navy transition-colors hover:border-navy hover:bg-navy hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                <Printer className="size-3.5" aria-hidden />
                Print
              </button>
            </motion.div>

            {/* Title & Verbatim Intro */}
            <div className="mt-4 grid items-end gap-5 lg:grid-cols-[1.35fr_0.65fr] lg:gap-8">
              <div>
                <motion.h1
                  variants={item}
                  className="font-hero text-3xl font-extrabold uppercase leading-[1.04] tracking-tight text-navy sm:text-4xl lg:text-[2.65rem]"
                >
                  FTC <span className="text-primary">Disclosures</span>
                </motion.h1>

                <motion.p
                  variants={item}
                  className="mt-3 max-w-2xl text-sm leading-relaxed text-foreground/85 sm:text-[15px]"
                >
                  Please read these disclosures carefully to help avoid misunderstandings. These disclosures are
                  provided to the Business Partner (also referred to as the &ldquo;Credit Partner&rdquo;) at various
                  stages of the process.
                </motion.p>
              </div>

              <motion.div variants={item} className="flex flex-wrap items-center gap-2.5 lg:justify-end">
                <motion.a
                  href="#disclosures"
                  whileHover={reduce ? {} : { y: -2 }}
                  whileTap={reduce ? {} : { scale: 0.98 }}
                  transition={springSnappy}
                  className="group inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-5 py-2.5 font-heading text-xs font-extrabold uppercase tracking-wider text-primary-foreground transition-colors hover:bg-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:text-sm"
                >
                  Start Reading
                  <ArrowDown className="size-4 transition-transform duration-200 group-hover:translate-y-0.5" aria-hidden />
                </motion.a>
              </motion.div>
            </div>

            {/* Interactive 11-Segment Flat Reading Tracker */}
            <motion.div variants={item} className="mt-5 border-t-2 border-border pt-4">
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold">
                <span className="uppercase tracking-[0.14em] text-navy/75">
                  Quick Jump &amp; Review Progress (01 – 11)
                </span>
                <span className="text-primary">
                  {reviewedCount} of {totalCount} marked reviewed
                </span>
              </div>

              <div className="mt-2.5 grid grid-cols-6 gap-1.5 sm:grid-cols-11">
                {DISCLOSURES.map((d) => {
                  const isReviewed = reviewedIds.includes(d.id);
                  return (
                    <a
                      key={d.id}
                      href={`#${d.id}`}
                      title={`${d.number}. ${d.title}`}
                      className={`flex items-center justify-center rounded-md border-2 py-1 font-mono text-[11px] font-extrabold transition-colors ${
                        isReviewed
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border bg-white text-navy hover:border-navy hover:bg-navy hover:text-white"
                      }`}
                    >
                      {String(d.number).padStart(2, "0")}
                    </a>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

function DisclosuresBody({
  activeDisclosureId,
  reviewedIds,
  onToggleReviewed,
}: {
  activeDisclosureId: string;
  reviewedIds: string[];
  onToggleReviewed: (id: string) => void;
}) {
  const reduce = useReducedMotion();
  const [query, setQuery] = useState("");

  const filteredDisclosures = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return DISCLOSURES;
    return DISCLOSURES.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.body.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        String(item.number) === q,
    );
  }, [query]);

  const matchingIds = useMemo(() => new Set(filteredDisclosures.map((d) => d.id)), [filteredDisclosures]);

  return (
    <section id="disclosures" className="bg-muted py-12 lg:py-16 print:bg-white print:py-0">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 print:max-w-none print:px-0">
        <div className="grid items-start gap-8 lg:grid-cols-[260px_1fr] print:block">
          {/* Sticky Desktop Table of Contents */}
          <aside className="hidden lg:sticky lg:top-28 lg:block print:hidden" aria-label="Disclosures table of contents">
            <div className="overflow-hidden rounded-xl border-2 border-border bg-white">
              <div className="border-b-2 border-border bg-navy px-4 py-3 text-white">
                <p className="text-[11px] font-extrabold uppercase tracking-[0.16em]">Contents (01 – 11)</p>
              </div>
              <ol className="divide-y divide-border/70 p-2">
                {DISCLOSURES.map((item) => {
                  const isActive = activeDisclosureId === item.id;
                  const isReviewed = reviewedIds.includes(item.id);
                  return (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        className={`flex items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-xs font-semibold transition-colors ${
                          isActive
                            ? "bg-primary text-primary-foreground"
                            : "text-navy/80 hover:bg-muted hover:text-navy"
                        }`}
                      >
                        <span className="flex min-w-0 items-center gap-2">
                          <span
                            className={`font-mono text-[10px] font-extrabold ${
                              isActive ? "text-white/85" : "text-primary"
                            }`}
                          >
                            {String(item.number).padStart(2, "0")}
                          </span>
                          <span className="truncate">{item.shortTitle}</span>
                        </span>
                        {isReviewed && (
                          <Check
                            className={`size-3.5 shrink-0 ${isActive ? "text-white" : "text-primary"}`}
                            aria-label="Reviewed"
                          />
                        )}
                      </a>
                    </li>
                  );
                })}
              </ol>
            </div>
          </aside>

          {/* Main Disclosure Cards Column */}
          <div>
            {/* Compact Flat Search Bar (Screen only) */}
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
                  placeholder="Search disclosures (e.g. repayment, video call, arbitration, reviews)..."
                  aria-label="Search FTC disclosures"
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
                Showing {filteredDisclosures.length} of {DISCLOSURES.length}
              </span>
            </div>

            {filteredDisclosures.length === 0 && (
              <div className="rounded-xl border-2 border-border bg-white p-8 text-center print:hidden">
                <p className="text-sm font-bold text-navy">No disclosures match &ldquo;{query}&rdquo;.</p>
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  className="mt-2 cursor-pointer text-xs font-bold text-primary underline underline-offset-4 hover:text-navy"
                >
                  Reset search filter
                </button>
              </div>
            )}

            {/* Always render all 11 items so print outputs the complete legal document even if a screen filter is active */}
            <ol className="space-y-3.5 print:space-y-0 print:divide-y print:divide-neutral-200">
              {DISCLOSURES.map((item) => {
                const isPrimary = item.accent === "primary";
                const isReviewed = reviewedIds.includes(item.id);
                const isMatched = matchingIds.has(item.id);
                const Icon = item.Icon;

                return (
                  <motion.li
                    key={item.id}
                    id={item.id}
                    initial={reduce ? { opacity: 1 } : { opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.4, ease }}
                    className={`print-avoid-break scroll-mt-28 overflow-hidden rounded-xl border-2 border-l-4 bg-white transition-colors duration-200 print:rounded-none print:border-0 print:bg-white print:px-0 ${
                      !isMatched ? "hidden print:block" : ""
                    } ${
                      isReviewed
                        ? "border-primary/60 border-l-primary bg-primary/[0.02]"
                        : isPrimary
                          ? "border-border border-l-primary hover:border-primary/60"
                          : "border-border border-l-navy hover:border-navy/60"
                    }`}
                  >
                    <div className="p-4 sm:p-5 print:px-0 print:py-2.5">
                      <div className="flex flex-wrap items-start justify-between gap-3 print:block">
                        <div className="flex min-w-0 items-center gap-3 print:block">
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
                              {item.category}
                            </span>
                            <h2 className="mt-1 font-heading text-base font-bold leading-snug text-navy sm:text-lg print:mt-0 print:flex print:items-baseline print:gap-2 print:text-[10.5pt] print:font-bold print:text-navy">
                              <span className="hidden font-mono text-[9.5pt] font-extrabold text-primary print:inline">
                                {String(item.number).padStart(2, "0")}.
                              </span>
                              <span className="print:hidden">{item.number}. </span>
                              <span>{item.title}</span>
                            </h2>
                          </div>
                        </div>

                        <motion.button
                          type="button"
                          onClick={() => onToggleReviewed(item.id)}
                          whileTap={reduce ? {} : { scale: 0.95 }}
                          aria-pressed={isReviewed}
                          className={`inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border-2 px-2.5 py-1 text-[11px] font-bold transition-colors print:hidden ${
                            isReviewed
                              ? "border-primary bg-primary text-primary-foreground"
                              : "border-border bg-muted/50 text-navy/75 hover:border-primary hover:text-primary"
                          }`}
                        >
                          <Check className="size-3" aria-hidden />
                          {isReviewed ? "Reviewed" : "Mark Read"}
                        </motion.button>
                      </div>

                      <p className="mt-3 text-xs leading-relaxed text-foreground/85 sm:pl-12 sm:text-sm print:mt-1 print:pl-7 print:text-[9.5pt] print:leading-[1.52] print:text-neutral-800">
                        {item.body}
                      </p>
                    </div>
                  </motion.li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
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
              <a className="font-semibold underline print:no-underline" href="#top">
                FTC Disclosure
              </a>{" "}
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
    <footer className="hidden print:block print-avoid-break print:mt-6">
      <div className="rounded-md border border-neutral-300 px-4 py-3">
        <p className="text-[7.5pt] font-extrabold uppercase tracking-[0.16em] text-navy">
          Partner Review &amp; Personal Record (Optional)
        </p>
        <div className="mt-4 grid grid-cols-[1.4fr_1.4fr_0.8fr] gap-5 text-[8pt] text-neutral-600">
          <div>
            <div className="h-5 border-b border-neutral-400" />
            <p className="mt-1">Credit Partner Printed Name</p>
          </div>
          <div>
            <div className="h-5 border-b border-neutral-400" />
            <p className="mt-1">Signature</p>
          </div>
          <div>
            <div className="h-5 border-b border-neutral-400" />
            <p className="mt-1">Date</p>
          </div>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-neutral-300 pt-2 text-[7.5pt] text-neutral-500">
        <span>Credit Partner Pro · FTC Disclosures · creditpartnerpro.com/ftc-disclosures/</span>
        <span>Copyright © 2026 CreditPartnerPro.com. All rights reserved.</span>
      </div>
    </footer>
  );
}

function DisclosuresFooter() {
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
              <Link to="/ftc-disclosures" className="font-semibold text-primary transition-colors hover:text-primary">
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
