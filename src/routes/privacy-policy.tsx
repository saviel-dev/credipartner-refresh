import { createFileRoute, Link } from "@tanstack/react-router";
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring, type Variants } from "framer-motion";
import {
  ArrowDown,
  ArrowLeft,
  Bot,
  Building2,
  Check,
  Copy,
  Database,
  Mail,
  MapPin,
  MessageSquare,
  Navigation,
  Phone,
  Printer,
  Search,
  Settings2,
  ShieldCheck,
  UserCheck,
  X,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { LOGO_URL, Reveal } from "@/components/landing/shared";

const SITE = "https://creditpartnerpro.com";
const PAGE_TITLE = "Privacy Policy | Credit Partner Pro";
const PAGE_DESCRIPTION =
  "CreditPartnerPro.com, operated by Venturezone Partners Inc, is committed to protecting your privacy. Learn what information we collect, how we use it, AI disclosures, and your state privacy rights.";
const SOCIAL_IMAGE = `${SITE}/images/og-credit-partner-pro.png`;

export const Route = createFileRoute("/privacy-policy")({
  head: () => ({
    meta: [
      { title: PAGE_TITLE },
      { name: "description", content: PAGE_DESCRIPTION },
      { property: "og:title", content: PAGE_TITLE },
      { property: "og:description", content: PAGE_DESCRIPTION },
      { property: "og:url", content: `${SITE}/privacy-policy/` },
      { property: "og:type", content: "website" },
      { property: "og:image", content: SOCIAL_IMAGE },
      { property: "og:image:secure_url", content: SOCIAL_IMAGE },
      { property: "og:image:type", content: "image/png" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Credit Partner Pro — Privacy Policy" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: PAGE_TITLE },
      { name: "twitter:description", content: PAGE_DESCRIPTION },
      { name: "twitter:image", content: SOCIAL_IMAGE },
      { name: "twitter:image:alt", content: "Credit Partner Pro — Privacy Policy" },
    ],
    links: [{ rel: "canonical", href: `${SITE}/privacy-policy/` }],
  }),
  component: PrivacyPolicyPage,
});

const ease = [0.22, 1, 0.36, 1] as const;
const springSnappy = { type: "spring", stiffness: 380, damping: 28 } as const;

const POLICY_SECTIONS = [
  {
    number: 1,
    id: "information-we-collect",
    title: "Information We Collect",
    shortTitle: "Information We Collect",
    category: "Collection",
    accent: "primary" as const,
    Icon: Database,
    searchText:
      "information we collect personal direct interactions forms chats emails calls automated technologies cookies analytics tools crm tracking third-party marketing platforms lead sources name phone number email business financial details ip address device fingerprint browser metadata consent records timestamps form id referrer interaction logs communications",
  },
  {
    number: 2,
    id: "how-we-use-information",
    title: "How We Use Information",
    shortTitle: "How We Use Information",
    category: "Usage",
    accent: "navy" as const,
    Icon: Settings2,
    searchText:
      "how we use information data deliver services respond inquiries personalize communication support experiences automate lead handling follow-up workflows detect prevent fraud spam misuse comply legal contractual regulatory obligations",
  },
  {
    number: 3,
    id: "consent-to-communications",
    title: "Consent to Communications",
    shortTitle: "Consent to Communications",
    category: "Communications",
    accent: "primary" as const,
    Icon: MessageSquare,
    searchText:
      "consent communications 3.1 authorization contact submitting information authorize affiliated brands phone manual autodialed ai-assisted sms text email whatsapp messenger platforms chatbots virtual agents automated response systems ai-generated voice content do-not-call federal state list",
  },
  {
    number: 4,
    id: "ai-use-and-intent",
    title: "Artificial Intelligence (AI) Use and Intent",
    shortTitle: "AI Use & Intent",
    category: "AI Disclosure",
    accent: "navy" as const,
    Icon: Bot,
    searchText:
      "artificial intelligence ai use intent automate chat voice email text communications ca ut disclose upfront service manipulation reviewed periodically prevent coercion deception discrimination human agents sensitive transactions",
  },
  {
    number: 5,
    id: "user-rights",
    title: "User Rights and State-Specific Protections",
    shortTitle: "User & State Rights",
    category: "Your Rights",
    accent: "primary" as const,
    Icon: UserCheck,
    searchText:
      "user rights state-specific protections access personal data correct delete port opt out ai profiling data sales automated decisions ccpa cpra ucpa vcdpa cpa ctdpa traiga emerging federal laws",
  },
  {
    number: 6,
    id: "contact-information",
    title: "Contact Information",
    shortTitle: "Contact Information",
    category: "Legal Entity",
    accent: "navy" as const,
    Icon: Building2,
    searchText:
      "contact information venturezone partners inc 5500 greenwood plaza blvd suite 130 greenwood village co 80111 legal@creditpartnerpro.com acknowledge agree privacy policy disclosures clauses conditions",
  },
] as const;

const STATE_LAWS: Record<string, string> = {
  CCPA: "California Consumer Privacy Act",
  CPRA: "California Privacy Rights Act",
  UCPA: "Utah Consumer Privacy Act",
  VCDPA: "Virginia Consumer Data Protection Act",
  CPA: "Colorado Privacy Act",
  CTDPA: "Connecticut Data Privacy Act",
  TRAIGA: "Texas Responsible Artificial Intelligence Governance Act",
};

function PrivacyPolicyPage() {
  const [activeNavSection, setActiveNavSection] = useState<string>("policy-content");
  const [activeClauseId, setActiveClauseId] = useState<string>(POLICY_SECTIONS[0].id);

  useEffect(() => {
    const mainIds = ["policy-content", "contact-information", "important-disclosure"];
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

    const clauseEls = POLICY_SECTIONS.map((s) => document.getElementById(s.id)).filter(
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
      <PrivacyNav activeSection={activeNavSection} />
      <main>
        <PrintDocumentHeader />
        <PrivacyHero />
        <PrivacyBody activeClauseId={activeClauseId} />
        <ImportantDisclosure />
        <PrintDocumentFooter />
      </main>
      <PrivacyFooter />
    </div>
  );
}

function PrivacyNav({ activeSection }: { activeSection: string }) {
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
    { id: "policy-content", label: "Policy Sections" },
    { id: "contact-information", label: "Legal Contact" },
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
            aria-label="Privacy Policy sections"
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
                      {...(reduce ? {} : { layoutId: "privacy-active-nav" })}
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
            Data, Communications &amp; AI Governance
          </p>
          <h1 className="mt-0.5 font-hero text-[20pt] font-extrabold uppercase leading-tight tracking-tight text-navy">
            Privacy Policy
          </h1>
        </div>
        <div className="text-right text-[8pt] text-neutral-500">
          <p className="font-semibold text-navy">6 Policy Sections</p>
          <p>Ref: CPP-PRIVACY-POLICY</p>
        </div>
      </div>

      <p className="mt-3 border-l-[3px] border-primary bg-muted/40 px-3.5 py-2.5 text-[9.5pt] leading-relaxed text-neutral-800">
        CreditPartnerPro.com, operated by Venturezone Partners Inc (&ldquo;Company,&rdquo; &ldquo;we,&rdquo;
        &ldquo;us,&rdquo; or &ldquo;our&rdquo;), is committed to protecting your privacy. This Privacy Policy explains
        what information we collect, how we use it, and how we keep it secure. It also outlines your rights and our
        legal position under all current federal and state laws related to privacy, telemarketing, artificial
        intelligence (AI), and communications.
      </p>
    </header>
  );
}

function PrivacyHero() {
  const reduce = useReducedMotion();
  const container: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.07 } } };
  const item: Variants = reduce
    ? { hidden: { opacity: 1 }, show: { opacity: 1 } }
    : { hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0, transition: { duration: 0.42, ease } } };

  const pillars = [
    { label: "Data Security", caption: "Structured collection & protection", Icon: Database, accent: "primary" },
    { label: "AI Upfront Disclosure", caption: "Service-focused, human oversight", Icon: Bot, accent: "navy" },
    { label: "State Privacy Rights", caption: "CCPA, CPRA, CPA, VCDPA & more", Icon: ShieldCheck, accent: "primary" },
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
          {/* Two-tone flat top ribbon */}
          <div aria-hidden className="flex h-2 w-full">
            <span className="w-2/3 bg-primary" />
            <span className="w-1/3 bg-navy" />
          </div>

          <div className="p-5 sm:p-7 lg:p-8">
            <motion.div variants={item} className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-md bg-primary px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.16em] text-primary-foreground">
                  <ShieldCheck className="size-3.5" aria-hidden />
                  Privacy &amp; AI Governance
                </span>
                <span className="rounded-md bg-navy/10 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.14em] text-navy">
                  Venturezone Partners Inc
                </span>
              </div>

              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border-2 border-navy/20 bg-white px-3 py-1.5 font-heading text-[11px] font-bold uppercase tracking-wider text-navy transition-colors hover:border-navy hover:bg-navy hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                <Printer className="size-3.5" aria-hidden />
                Print Policy
              </button>
            </motion.div>

            <div className="mt-4 grid items-start gap-6 lg:grid-cols-[1.3fr_0.7fr] lg:gap-8">
              <div>
                <motion.h1
                  variants={item}
                  className="font-hero text-3xl font-extrabold uppercase leading-[1.05] tracking-tight text-navy sm:text-4xl lg:text-[2.65rem]"
                >
                  Privacy <span className="text-primary">Policy</span>
                </motion.h1>

                <motion.p
                  variants={item}
                  className="mt-3 text-sm leading-relaxed text-foreground/85 sm:text-[15px]"
                >
                  CreditPartnerPro.com, operated by Venturezone Partners Inc (&ldquo;Company,&rdquo; &ldquo;we,&rdquo;
                  &ldquo;us,&rdquo; or &ldquo;our&rdquo;), is committed to protecting your privacy. This Privacy Policy
                  explains what information we collect, how we use it, and how we keep it secure. It also outlines your
                  rights and our legal position under all current federal and state laws related to privacy,
                  telemarketing, artificial intelligence (AI), and communications.
                </motion.p>

                <motion.div variants={item} className="mt-5 flex flex-wrap items-center gap-3">
                  <motion.a
                    href="#policy-content"
                    whileHover={reduce ? {} : { y: -2 }}
                    whileTap={reduce ? {} : { scale: 0.98 }}
                    transition={springSnappy}
                    className="group inline-flex items-center justify-center gap-2 rounded-lg bg-navy px-5 py-2.5 font-heading text-xs font-extrabold uppercase tracking-wider text-navy-foreground transition-colors hover:bg-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:text-sm"
                  >
                    Read Full Policy
                    <ArrowDown className="size-4 transition-transform duration-200 group-hover:translate-y-0.5" aria-hidden />
                  </motion.a>
                  <a
                    href="#user-rights"
                    className="inline-flex items-center justify-center rounded-lg border-2 border-border bg-muted/50 px-4 py-2 font-heading text-xs font-bold uppercase tracking-wider text-navy transition-colors hover:border-primary hover:text-primary sm:text-sm"
                  >
                    Your Privacy Rights
                  </a>
                </motion.div>
              </div>

              {/* Right Flat Pillars Stack */}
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

function PrivacyBody({ activeClauseId }: { activeClauseId: string }) {
  const reduce = useReducedMotion();
  const [query, setQuery] = useState("");
  const [selectedLaw, setSelectedLaw] = useState<string>("CCPA");
  const [copiedEmail, setCopiedEmail] = useState(false);

  const matchingIds = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return new Set<string>(POLICY_SECTIONS.map((s) => s.id));
    return new Set<string>(
      POLICY_SECTIONS.filter(
        (s) =>
          s.title.toLowerCase().includes(q) ||
          s.category.toLowerCase().includes(q) ||
          s.searchText.includes(q) ||
          String(s.number) === q,
      ).map((s) => s.id),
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

  const cardClass = (id: string, accent: "primary" | "navy") =>
    `print-avoid-break scroll-mt-28 overflow-hidden rounded-xl border-2 border-l-4 bg-white transition-colors duration-200 print:rounded-none print:border-0 print:bg-white print:px-0 ${
      !matchingIds.has(id) ? "hidden print:block" : ""
    } ${
      accent === "primary"
        ? "border-border border-l-primary hover:border-primary/60"
        : "border-border border-l-navy hover:border-navy/60"
    }`;

  return (
    <section id="policy-content" className="bg-muted py-12 lg:py-16 print:bg-white print:py-0">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 print:max-w-none print:px-0">
        <div className="grid items-start gap-8 lg:grid-cols-[260px_1fr] print:block">
          {/* Sticky Desktop Table of Contents */}
          <aside className="hidden lg:sticky lg:top-28 lg:block print:hidden" aria-label="Privacy Policy contents">
            <div className="overflow-hidden rounded-xl border-2 border-border bg-white">
              <div className="border-b-2 border-border bg-navy px-4 py-3 text-white">
                <p className="text-[11px] font-extrabold uppercase tracking-[0.16em]">Contents (01 – 06)</p>
              </div>
              <ol className="divide-y divide-border/70 p-2">
                {POLICY_SECTIONS.map((item) => {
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
                <p className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-navy">Privacy Inquiries</p>
                <a
                  href="mailto:Legal@CreditPartnerPro.com"
                  className="mt-1 block truncate text-xs font-bold text-primary hover:underline"
                >
                  Legal@CreditPartnerPro.com
                </a>
              </div>
            </div>
          </aside>

          {/* Main Policy Clauses Column */}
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
                  placeholder="Search policy (e.g. cookies, SMS, AI, CCPA, delete, contact)..."
                  aria-label="Search Privacy Policy"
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
                Showing {matchingIds.size} of {POLICY_SECTIONS.length}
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
              {/* 1. Information We Collect */}
              <motion.article
                id="information-we-collect"
                initial={reduce ? { opacity: 1 } : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, ease }}
                className={cardClass("information-we-collect", "primary")}
              >
                <div className="p-5 sm:p-6 print:px-0 print:py-3">
                  <SectionHeading number={1} title="Information We Collect" category="Collection" accent="primary" Icon={Database} />

                  <div className="mt-4 grid gap-4 sm:grid-cols-2 print:mt-2 print:grid-cols-2 print:gap-5">
                    <div className="rounded-lg border-2 border-border bg-muted/35 p-4 print:rounded-none print:border-0 print:bg-white print:p-0">
                      <p className="text-xs font-bold text-navy sm:text-sm print:text-[9.5pt]">
                        We collect personal information through:
                      </p>
                      <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-foreground/85 sm:text-sm print:mt-1.5 print:space-y-1 print:text-[9pt]">
                        {[
                          "Direct interactions (e.g., forms, chats, emails, calls)",
                          "Automated technologies (e.g., cookies, analytics tools, CRM tracking)",
                          "Third-party marketing platforms and lead sources",
                        ].map((bullet) => (
                          <li key={bullet} className="flex items-start gap-2">
                            <span
                              aria-hidden
                              className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary print:bg-navy"
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-lg border-2 border-border bg-muted/35 p-4 print:rounded-none print:border-0 print:bg-white print:p-0">
                      <p className="text-xs font-bold text-navy sm:text-sm print:text-[9.5pt]">We may collect:</p>
                      <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-foreground/85 sm:text-sm print:mt-1.5 print:space-y-1 print:text-[9pt]">
                        {[
                          "Name, phone number, email, business or financial details",
                          "IP address, device fingerprint, browser metadata",
                          "Consent records (timestamps, form ID, referrer)",
                          "Interaction logs from all communications",
                        ].map((bullet) => (
                          <li key={bullet} className="flex items-start gap-2">
                            <span
                              aria-hidden
                              className="mt-1.5 size-1.5 shrink-0 rounded-full bg-navy"
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </motion.article>

              {/* 2. How We Use Information */}
              <motion.article
                id="how-we-use-information"
                initial={reduce ? { opacity: 1 } : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, ease }}
                className={cardClass("how-we-use-information", "navy")}
              >
                <div className="p-5 sm:p-6 print:px-0 print:py-3">
                  <SectionHeading number={2} title="How We Use Information" category="Usage" accent="navy" Icon={Settings2} />

                  <p className="mt-3 text-xs font-semibold text-navy sm:text-sm print:mt-1.5 print:text-[9.5pt]">
                    We use your data to:
                  </p>
                  <ul className="mt-2.5 grid gap-2 sm:grid-cols-2 print:mt-1.5 print:grid-cols-1 print:gap-1">
                    {[
                      "Deliver services and respond to your inquiries",
                      "Personalize communication and support experiences",
                      "Automate lead handling and follow-up workflows",
                      "Detect and prevent fraud, spam, or misuse",
                      "Comply with all legal, contractual, and regulatory obligations",
                    ].map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 rounded-lg border border-border bg-muted/30 px-3 py-2 text-xs leading-relaxed text-foreground/85 sm:text-sm print:border-0 print:bg-white print:px-0 print:py-0.5 print:text-[9pt]"
                      >
                        <span
                          aria-hidden
                          className="mt-0.5 inline-flex size-4 shrink-0 items-center justify-center rounded bg-primary text-primary-foreground print:hidden"
                        >
                          <Check className="size-3" />
                        </span>
                        <span aria-hidden className="hidden mt-1.5 size-1.5 shrink-0 rounded-full bg-navy print:inline-block" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>

              {/* 3. Consent to Communications */}
              <motion.article
                id="consent-to-communications"
                initial={reduce ? { opacity: 1 } : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, ease }}
                className={cardClass("consent-to-communications", "primary")}
              >
                <div className="p-5 sm:p-6 print:px-0 print:py-3">
                  <SectionHeading
                    number={3}
                    title="Consent to Communications"
                    category="Communications"
                    accent="primary"
                    Icon={MessageSquare}
                  />

                  <div className="mt-4 border-l-2 border-primary/40 pl-3.5 print:mt-2 print:border-l-2 print:border-navy/30 print:pl-3">
                    <h3 className="font-heading text-sm font-extrabold text-navy sm:text-base print:text-[10pt]">
                      3.1. Authorization to Contact
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-foreground/85 sm:text-sm print:text-[9.5pt]">
                      By submitting your information, you authorize communications from us and our affiliated brands
                      via:
                    </p>

                    <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-foreground/85 sm:text-sm print:mt-1.5 print:space-y-1 print:text-[9pt]">
                      {[
                        "Phone (manual, autodialed, or AI-assisted)",
                        "SMS/text",
                        "Email, WhatsApp, Messenger, and other platforms",
                        "Chatbots, virtual agents, or automated response systems",
                        "AI-generated voice, text, or content systems",
                      ].map((channel) => (
                        <li key={channel} className="flex items-start gap-2">
                          <span
                            aria-hidden
                            className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary print:bg-navy"
                          />
                          <span>{channel}</span>
                        </li>
                      ))}
                    </ul>

                    <p className="mt-3.5 rounded-lg border-2 border-navy/15 bg-navy/[0.04] px-3.5 py-2.5 text-xs font-semibold leading-relaxed text-navy sm:text-[13px] print:mt-2 print:rounded-none print:border print:border-neutral-300 print:bg-muted/30 print:px-3 print:py-2 print:text-[9pt]">
                      Consent applies even if your number is on a federal or state Do-Not-Call list, unless prohibited
                      by law.
                    </p>
                  </div>
                </div>
              </motion.article>

              {/* 4. Artificial Intelligence (AI) Use and Intent */}
              <motion.article
                id="ai-use-and-intent"
                initial={reduce ? { opacity: 1 } : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, ease }}
                className={cardClass("ai-use-and-intent", "navy")}
              >
                <div className="p-5 sm:p-6 print:px-0 print:py-3">
                  <SectionHeading
                    number={4}
                    title="Artificial Intelligence (AI) Use and Intent"
                    category="AI Disclosure"
                    accent="navy"
                    Icon={Bot}
                  />

                  <div className="mt-3.5 space-y-3 text-xs leading-relaxed text-foreground/85 sm:text-sm print:mt-2 print:space-y-1.5 print:text-[9.5pt]">
                    <p>
                      We may use AI to automate chat, voice, email, or text communications. Where required (e.g., CA,
                      UT), we disclose AI use upfront.
                    </p>
                    <p className="rounded-lg border-2 border-primary/25 bg-primary/[0.05] px-3.5 py-2.5 font-medium text-navy print:rounded-none print:border-0 print:bg-white print:p-0 print:text-neutral-800">
                      Our AI is designed for service—not manipulation—and is reviewed periodically to prevent coercion,
                      deception, or discrimination. Human agents are used for sensitive transactions.
                    </p>
                  </div>
                </div>
              </motion.article>

              {/* 5. User Rights and State-Specific Protections */}
              <motion.article
                id="user-rights"
                initial={reduce ? { opacity: 1 } : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, ease }}
                className={cardClass("user-rights", "primary")}
              >
                <div className="p-5 sm:p-6 print:px-0 print:py-3">
                  <SectionHeading
                    number={5}
                    title="User Rights and State-Specific Protections"
                    category="Your Rights"
                    accent="primary"
                    Icon={UserCheck}
                  />

                  <p className="mt-3 text-xs font-semibold text-navy sm:text-sm print:mt-1.5 print:text-[9.5pt]">
                    Depending on your state, you may:
                  </p>
                  <ul className="mt-2.5 grid gap-2 sm:grid-cols-3 print:mt-1.5 print:grid-cols-1 print:gap-1">
                    {[
                      "Access your personal data",
                      "Correct, delete, or port your data",
                      "Opt out of AI profiling, data sales, or automated decisions",
                    ].map((right) => (
                      <li
                        key={right}
                        className="flex items-start gap-2 rounded-lg border-2 border-border bg-muted/35 p-3 text-xs font-semibold leading-snug text-navy print:border-0 print:bg-white print:p-0 print:font-normal print:text-[9pt] print:text-neutral-800"
                      >
                        <Check className="mt-0.5 size-3.5 shrink-0 text-primary print:hidden" aria-hidden />
                        <span aria-hidden className="hidden mt-1.5 size-1.5 shrink-0 rounded-full bg-navy print:inline-block" />
                        <span>{right}</span>
                      </li>
                    ))}
                  </ul>

                  <p className="mt-3.5 text-xs leading-relaxed text-foreground/85 sm:text-sm print:mt-2 print:text-[9.5pt]">
                    These rights are honored in compliance with CCPA, CPRA, UCPA, VCDPA, CPA, CTDPA, TRAIGA, and
                    emerging federal laws.
                  </p>

                  {/* Interactive State Privacy Statute Explorer (Screen only) */}
                  <div className="mt-3.5 rounded-lg border-2 border-border bg-muted/35 p-3.5 print:hidden">
                    <p className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-navy/75">
                      Inspect Referenced Frameworks
                    </p>
                    <div className="mt-2 flex flex-wrap gap-1.5" role="group" aria-label="State privacy frameworks">
                      {Object.keys(STATE_LAWS).map((code) => {
                        const active = selectedLaw === code;
                        return (
                          <motion.button
                            key={code}
                            type="button"
                            onClick={() => setSelectedLaw(code)}
                            whileTap={reduce ? {} : { scale: 0.95 }}
                            className={`cursor-pointer rounded-md border-2 px-2.5 py-1 font-mono text-[11px] font-extrabold transition-colors ${
                              active
                                ? "border-primary bg-primary text-primary-foreground"
                                : "border-border bg-white text-navy hover:border-navy"
                            }`}
                          >
                            {code}
                          </motion.button>
                        );
                      })}
                    </div>
                    <AnimatePresence mode="wait">
                      <motion.p
                        key={selectedLaw}
                        initial={reduce ? false : { opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={reduce ? { opacity: 0 } : { opacity: 0, y: -4 }}
                        transition={{ duration: 0.16 }}
                        className="mt-2 text-xs font-semibold text-navy"
                      >
                        <span className="font-mono font-extrabold text-primary">{selectedLaw}:</span>{" "}
                        {STATE_LAWS[selectedLaw]}
                      </motion.p>
                    </AnimatePresence>
                  </div>
                </div>
              </motion.article>

              {/* 6. Contact Information */}
              <motion.article
                id="contact-information"
                initial={reduce ? { opacity: 1 } : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, ease }}
                className={cardClass("contact-information", "navy")}
              >
                <div className="p-5 sm:p-6 print:px-0 print:py-3">
                  <SectionHeading
                    number={6}
                    title="Contact Information"
                    category="Legal Entity"
                    accent="navy"
                    Icon={Building2}
                  />

                  <div className="mt-3.5 flex flex-col justify-between gap-4 rounded-xl border-2 border-border bg-muted/40 p-4 sm:flex-row sm:items-center print:mt-2 print:block print:rounded-none print:border-0 print:bg-white print:p-0">
                    <address className="not-italic text-xs leading-relaxed text-foreground sm:text-sm print:text-[9.5pt]">
                      <p className="font-heading font-bold text-navy">Venturezone Partners Inc</p>
                      <p>5500 Greenwood Plaza Blvd, Suite 130</p>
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

                  <p className="mt-4 border-t-2 border-muted pt-3.5 text-xs font-semibold leading-relaxed text-navy sm:text-sm print:mt-2.5 print:border-t print:border-neutral-200 print:pt-2 print:text-[9pt]">
                    By using our website or submitting your information, you acknowledge and agree to this Privacy
                    Policy and all included disclosures, clauses, and conditions.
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
  Icon: typeof Database;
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
        <span>Venturezone Partners Inc · CreditPartnerPro.com/privacy-policy/ · Legal@CreditPartnerPro.com</span>
        <span>Copyright © 2026 CreditPartnerPro.com. All rights reserved.</span>
      </div>
    </footer>
  );
}

function PrivacyFooter() {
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
              <Link to="/privacy-policy" className="font-semibold text-primary transition-colors hover:text-primary">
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
