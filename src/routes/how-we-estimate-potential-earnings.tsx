import { createFileRoute, Link } from "@tanstack/react-router";
import {
  animate,
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  type Variants,
} from "framer-motion";
import {
  AlertCircle,
  ArrowDown,
  ArrowLeft,
  BadgeDollarSign,
  BarChart3,
  Check,
  CheckCircle2,
  Clock,
  Landmark,
  Mail,
  MapPin,
  Navigation,
  Phone,
  Scale,
  Target,
} from "lucide-react";
import { useEffect, useState } from "react";
import { LOGO_URL, Reveal } from "@/components/landing/shared";

const SITE = "https://creditpartnerpro.com";
const PAGE_TITLE = "How We Estimate Potential Earnings | Credit Partner Pro";
const PAGE_DESCRIPTION =
  "The $2,500–$6,000 monthly earnings range displayed on this website is an estimate based on our Credit Partner compensation structure and potential funding activity. It is not a guarantee.";
const SOCIAL_IMAGE = `${SITE}/images/og-credit-partner-pro.png`;

export const Route = createFileRoute("/how-we-estimate-potential-earnings")({
  head: () => ({
    meta: [
      { title: PAGE_TITLE },
      { name: "description", content: PAGE_DESCRIPTION },
      { property: "og:title", content: PAGE_TITLE },
      { property: "og:description", content: PAGE_DESCRIPTION },
      { property: "og:url", content: `${SITE}/how-we-estimate-potential-earnings/` },
      { property: "og:type", content: "website" },
      { property: "og:image", content: SOCIAL_IMAGE },
      { property: "og:image:secure_url", content: SOCIAL_IMAGE },
      { property: "og:image:type", content: "image/png" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Credit Partner Pro — How We Estimate Potential Earnings" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: PAGE_TITLE },
      { name: "twitter:description", content: PAGE_DESCRIPTION },
      { name: "twitter:image", content: SOCIAL_IMAGE },
      { name: "twitter:image:alt", content: "Credit Partner Pro — How We Estimate Potential Earnings" },
    ],
    links: [{ rel: "canonical", href: `${SITE}/how-we-estimate-potential-earnings/` }],
  }),
  component: EarningsEstimatePage,
});

const ease = [0.22, 1, 0.36, 1] as const;
const springSnappy = { type: "spring", stiffness: 380, damping: 28 } as const;

function AnimatedCurrency({ value }: { value: number }) {
  const reduce = useReducedMotion();
  const count = useMotionValue(reduce ? value : 0);
  const [display, setDisplay] = useState(reduce ? value : 0);

  useEffect(() => {
    if (reduce) {
      setDisplay(value);
      return;
    }
    const unsub = count.on("change", (v) => setDisplay(Math.round(v)));
    const controls = animate(count, value, { duration: 0.75, ease });
    return () => {
      controls.stop();
      unsub();
    };
  }, [count, reduce, value]);

  return <>${display.toLocaleString("en-US")}</>;
}

function EarningsEstimatePage() {
  const [activeSection, setActiveSection] = useState<string>("top");

  useEffect(() => {
    const ids = ["top", "factors", "variability", "disclosure"];
    const elements = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => el !== null);
    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -45% 0px", threshold: [0.1, 0.3, 0.6] },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <EstimateNav activeSection={activeSection} />
      <main>
        <EstimateHero />
        <EarningsFactorsSection />
        <ImportantDisclosure />
      </main>
      <EstimateFooter />
    </div>
  );
}

function EstimateNav({ activeSection }: { activeSection: string }) {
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
    { id: "factors", label: "Key Factors" },
    { id: "variability", label: "Variability" },
    { id: "disclosure", label: "Disclosure" },
  ];

  return (
    <>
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
            aria-label="Earnings estimate sections"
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
                      {...(reduce ? {} : { layoutId: "estimate-active-nav" })}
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
    </>
  );
}

function EstimateHero() {
  const reduce = useReducedMotion();
  const container: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } };
  const item: Variants = reduce
    ? { hidden: { opacity: 1 }, show: { opacity: 1 } }
    : { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease } } };

  const chartBars = [
    { label: "$0", height: "22%", tone: "bg-navy/15" },
    { label: "<$2.5K", height: "42%", tone: "bg-navy/30" },
    { label: "$2.5K", height: "68%", tone: "bg-primary/70" },
    { label: "$4.5K", height: "86%", tone: "bg-primary" },
    { label: "$6K+", height: "100%", tone: "bg-navy" },
  ];

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b-4 border-primary bg-navy pt-32 pb-10 text-white md:pt-[130px] md:pb-12 lg:pt-[136px] lg:pb-14"
    >
      {/* Flat architectural background grid & crisp geometric accents (zero blur, zero gradients) */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        <div className="absolute -right-16 -top-16 size-72 rounded-full border-2 border-white/10" />
        <div className="absolute -right-4 -top-4 size-44 rounded-full border-2 border-primary/50" />
        <div className="absolute -bottom-24 -left-20 size-64 rounded-full border-2 border-white/10" />
        <div className="absolute bottom-6 left-8 hidden size-12 rotate-45 border-2 border-primary/40 lg:block" />
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 mx-auto grid max-w-6xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-[1.2fr_0.8fr] lg:gap-10 lg:px-8"
      >
        <div className="text-left">
          <motion.div variants={item} className="inline-flex">
            <span className="inline-flex items-center gap-2 rounded-md bg-primary px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.18em] text-primary-foreground">
              <Scale className="size-3.5" aria-hidden />
              Earnings Estimate Disclosure
            </span>
          </motion.div>

          <motion.h1
            variants={item}
            className="mt-3.5 font-hero text-2xl font-extrabold uppercase leading-[1.06] tracking-tight text-white sm:text-4xl lg:text-[2.45rem]"
          >
            How We Estimate{" "}
            <span className="inline-block border-b-4 border-primary pb-0.5 text-white">Potential Credit Partner</span>{" "}
            Earnings
          </motion.h1>

          <motion.p variants={item} className="mt-3.5 max-w-xl text-sm leading-relaxed text-white/85 sm:text-base">
            The <span className="rounded bg-primary px-1.5 py-0.5 font-bold text-white">$2,500–$6,000</span> monthly
            earnings range displayed on this website is an estimate based on our Credit Partner compensation structure
            and potential funding activity. It is not a guarantee or promise of what any individual Credit Partner will
            earn.
          </motion.p>

          <motion.div variants={item} className="mt-5 flex flex-wrap items-center gap-3">
            <motion.a
              href="#factors"
              whileHover={reduce ? {} : { y: -2 }}
              whileTap={reduce ? {} : { scale: 0.98 }}
              transition={springSnappy}
              className="group inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-5 py-2.5 font-heading text-xs font-extrabold uppercase tracking-wider text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:text-sm"
            >
              Explore the 6 Key Factors
              <ArrowDown className="size-4 transition-transform duration-200 group-hover:translate-y-0.5" aria-hidden />
            </motion.a>
            <a
              href="#variability"
              className="inline-flex items-center justify-center rounded-lg border-2 border-white/30 px-4 py-2 font-heading text-xs font-bold uppercase tracking-wider text-white transition-colors hover:border-white hover:bg-white hover:text-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:text-sm"
            >
              View Variability
            </a>
          </motion.div>
        </div>

        {/* Eye-Catching Neo-Flat Offset Visual Card */}
        <motion.div variants={item} className="relative lg:pl-2">
          {/* Solid flat offset accent frame (pure flat design depth without blur/shadow) */}
          <div aria-hidden className="absolute inset-0 translate-x-2 translate-y-2 rounded-2xl bg-primary" />

          <div className="relative overflow-hidden rounded-2xl border-2 border-navy bg-white text-navy">
            <div className="flex items-center justify-between border-b-2 border-navy/10 bg-primary px-4 py-2.5 text-primary-foreground">
              <span className="flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[0.16em]">
                <BarChart3 className="size-3.5" aria-hidden />
                Displayed Monthly Estimate
              </span>
              <span className="rounded bg-navy px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-white">
                Estimate Only
              </span>
            </div>

            <div className="p-4 sm:p-5">
              <div className="flex items-baseline gap-2">
                <p className="font-heading text-2xl font-black tracking-tight text-navy sm:text-3xl">
                  <AnimatedCurrency value={2500} /> – <AnimatedCurrency value={6000} />
                </p>
                <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">/ mo</span>
              </div>

              {/* Animated Flat Bar Chart visual */}
              <div className="mt-3.5 rounded-xl border-2 border-muted bg-muted/45 p-3">
                <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
                  <span>Outcome Spectrum</span>
                  <span className="text-primary">Varies by Activity</span>
                </div>
                <div aria-hidden className="mt-2.5 grid h-16 grid-cols-5 items-end gap-2">
                  {chartBars.map((bar, idx) => (
                    <div key={bar.label} className="flex h-full flex-col items-center justify-end gap-1">
                      <motion.span
                        initial={reduce ? { height: bar.height } : { height: "0%" }}
                        animate={{ height: bar.height }}
                        transition={{ duration: 0.65, delay: 0.25 + idx * 0.08, ease }}
                        className={`w-full rounded-t-md ${bar.tone}`}
                      />
                      <span className="text-[10px] font-bold text-navy/80">{bar.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Two crisp flat summary tiles */}
              <div className="mt-3 grid grid-cols-2 gap-2.5">
                <div className="rounded-lg border-2 border-border bg-white p-2.5">
                  <p className="font-heading text-base font-black leading-none text-primary">6 Factors</p>
                  <p className="mt-1 text-[11px] font-semibold text-muted-foreground">Influence earnings</p>
                </div>
                <div className="rounded-lg border-2 border-border bg-white p-2.5">
                  <p className="font-heading text-base font-black leading-none text-navy">Not Fixed</p>
                  <p className="mt-1 text-[11px] font-semibold text-muted-foreground">May be $0 or vary</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}

interface FactorItem {
  id: string;
  title: string;
  tag: string;
  accent: "primary" | "navy";
  Icon: typeof BadgeDollarSign;
}

const FACTORS: FactorItem[] = [
  {
    id: "funding-amount",
    title: "The amount of funding ultimately obtained through opportunities involving the Credit Partner",
    tag: "Funding Volume",
    accent: "primary",
    Icon: BadgeDollarSign,
  },
  {
    id: "compensation",
    title: "The compensation applicable to successfully funded transactions",
    tag: "Compensation",
    accent: "navy",
    Icon: BarChart3,
  },
  {
    id: "timing",
    title: "The number and timing of successful funding opportunities",
    tag: "Timing & Cadence",
    accent: "primary",
    Icon: Clock,
  },
  {
    id: "eligibility",
    title: "The Credit Partner’s qualifications and continued eligibility",
    tag: "Eligibility",
    accent: "navy",
    Icon: CheckCircle2,
  },
  {
    id: "lender-decisions",
    title: "Lender decisions and approval amounts",
    tag: "Lender Approvals",
    accent: "primary",
    Icon: Landmark,
  },
  {
    id: "matching",
    title: "The availability of suitable matching opportunities",
    tag: "Match Availability",
    accent: "navy",
    Icon: Target,
  },
];

const OUTCOME_BANDS = [
  {
    id: "zero",
    label: "$0",
    caption: "A Credit Partner may earn zero during any particular month.",
    barHeight: "h-2",
  },
  {
    id: "below",
    label: "Less than $2,500",
    caption: "Monthly earnings may fall below the $2,500 displayed estimate.",
    barHeight: "h-3.5",
  },
  {
    id: "range",
    label: "$2,500 – $6,000",
    caption: "Displayed estimate range based on compensation structure and funding activity — not guaranteed.",
    barHeight: "h-5",
  },
  {
    id: "above",
    label: "More than $6,000",
    caption: "In some months, earnings may exceed $6,000 depending on funded activity.",
    barHeight: "h-6",
  },
] as const;

function FactorCard({
  factor,
  index,
  isSelected,
  onSelect,
}: {
  factor: FactorItem;
  index: number;
  isSelected: boolean;
  onSelect: () => void;
}) {
  const reduce = useReducedMotion();
  const { title, tag, accent, Icon } = factor;

  const col = index % 3;
  const initialOffset = reduce
    ? { opacity: 1, x: 0, y: 0 }
    : col === 0
      ? { opacity: 0, x: -20, y: 10 }
      : col === 2
        ? { opacity: 0, x: 20, y: 10 }
        : { opacity: 0, x: 0, y: 20 };

  const isPrimary = accent === "primary";

  return (
    <motion.button
      type="button"
      onClick={onSelect}
      aria-pressed={isSelected}
      initial={initialOffset}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      whileHover={reduce ? {} : { y: -4 }}
      whileTap={reduce ? {} : { scale: 0.985 }}
      transition={{ duration: 0.45, delay: col * 0.07 + Math.floor(index / 3) * 0.07, ease }}
      className={`group relative flex h-full w-full cursor-pointer flex-col overflow-hidden rounded-xl border-2 p-4 text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:p-5 ${isSelected
        ? isPrimary
          ? "border-primary bg-primary/[0.06]"
          : "border-navy bg-navy/[0.05]"
        : isPrimary
          ? "border-border bg-white hover:border-primary"
          : "border-border bg-white hover:border-navy"
        }`}
    >
      {/* Flat solid top strip */}
      <div aria-hidden className={`absolute inset-x-0 top-0 h-1.5 ${isPrimary ? "bg-primary" : "bg-navy"}`} />

      <div className="relative z-10 flex w-full items-center justify-between gap-2 pt-1">
        <span
          className={`inline-flex size-10 shrink-0 items-center justify-center rounded-lg transition-transform duration-200 group-hover:scale-105 ${isPrimary ? "bg-primary text-primary-foreground" : "bg-navy text-navy-foreground"
            }`}
        >
          <Icon className="size-5" aria-hidden />
        </span>

        <div className="flex items-center gap-1.5">
          <span
            className={`rounded px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.12em] ${isPrimary ? "bg-primary/12 text-primary" : "bg-navy/10 text-navy"
              }`}
          >
            {tag}
          </span>
          <span
            className={`inline-flex size-6 items-center justify-center rounded font-heading text-[11px] font-extrabold ${isSelected
              ? isPrimary
                ? "bg-primary text-primary-foreground"
                : "bg-navy text-navy-foreground"
              : "bg-muted text-navy/70"
              }`}
          >
            {isSelected ? <Check className="size-3.5" aria-hidden /> : String(index + 1).padStart(2, "0")}
          </span>
        </div>
      </div>

      <div className="relative z-10 mt-3.5 flex flex-1 flex-col">
        <div aria-hidden className="mb-2.5 flex items-center gap-1.5">
          <span
            className={`h-[3px] w-7 shrink-0 rounded-full transition-all duration-200 group-hover:w-12 ${isPrimary ? "bg-primary" : "bg-navy"
              }`}
          />
          <span className="h-[2px] flex-1 bg-muted" />
        </div>
        <h3 className="font-heading text-[15px] font-bold leading-snug text-navy sm:text-base">{title}</h3>
      </div>
    </motion.button>
  );
}

function EarningsFactorsSection() {
  const reduce = useReducedMotion();
  const [selectedFactorId, setSelectedFactorId] = useState<string | null>(null);
  const [activeBand, setActiveBand] = useState<string>("range");

  const selectedBand = OUTCOME_BANDS.find((b) => b.id === activeBand) ?? OUTCOME_BANDS[2];

  return (
    <section id="factors" className="bg-muted py-12 lg:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-md bg-primary/12 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
            Key Variables
          </span>
          <h2 className="mt-2.5 font-hero text-2xl font-extrabold uppercase tracking-tight text-navy sm:text-3xl">
            Potential earnings depend on factors that may include:
          </h2>
          <div aria-hidden className="mx-auto mt-3 flex items-center justify-center gap-1.5">
            <span className="h-1 w-10 rounded-full bg-primary" />
            <span className="h-1 w-4 rounded-full bg-navy" />
          </div>
        </Reveal>

        <div className="mt-8 grid gap-3.5 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
          {FACTORS.map((factor, i) => (
            <FactorCard
              key={factor.id}
              factor={factor}
              index={i}
              isSelected={selectedFactorId === factor.id}
              onSelect={() => setSelectedFactorId((prev) => (prev === factor.id ? null : factor.id))}
            />
          ))}
        </div>

        {/* Flat Variability Spectrum & Statement Card */}
        <Reveal delay={0.08} className="mt-8">
          <div id="variability" className="overflow-hidden rounded-xl border-2 border-navy/15 bg-white">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-border bg-navy px-5 py-3 text-white">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em]">
                <AlertCircle className="size-4 text-primary" aria-hidden />
                <span>Actual Monthly Earnings Can Vary Substantially</span>
              </div>
              <span className="rounded bg-white/15 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                Click a range to inspect
              </span>
            </div>

            <div className="p-5 sm:p-6">
              {/* Flat 4-block interactive outcome spectrum */}
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4" role="group" aria-label="Possible monthly outcome ranges">
                {OUTCOME_BANDS.map((band) => {
                  const isActive = activeBand === band.id;
                  const isEstimate = band.id === "range";
                  return (
                    <motion.button
                      key={band.id}
                      type="button"
                      onClick={() => setActiveBand(band.id)}
                      whileTap={reduce ? {} : { scale: 0.97 }}
                      className={`flex cursor-pointer flex-col justify-between rounded-lg border-2 p-3 text-left transition-colors duration-200 ${isActive
                        ? isEstimate
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-navy bg-navy text-navy-foreground"
                        : "border-border bg-muted/60 text-navy hover:border-navy/40"
                        }`}
                    >
                      <span className="font-heading text-xs font-extrabold tracking-tight sm:text-sm">
                        {band.label}
                      </span>
                      <div className="mt-2.5 flex items-end gap-1">
                        <span
                          aria-hidden
                          className={`w-full rounded-sm ${band.barHeight} ${isActive ? "bg-white/35" : isEstimate ? "bg-primary/40" : "bg-navy/15"
                            }`}
                        />
                      </div>
                    </motion.button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                <motion.p
                  key={selectedBand.id}
                  initial={reduce ? false : { opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, y: -4 }}
                  transition={{ duration: 0.16 }}
                  className="mt-3 rounded-lg border border-primary/25 bg-primary/[0.06] px-3.5 py-2 text-xs font-semibold text-navy"
                >
                  <span className="font-extrabold text-primary">{selectedBand.label}:</span> {selectedBand.caption}
                </motion.p>
              </AnimatePresence>

              <p className="mt-4 border-t-2 border-muted pt-4 text-xs font-medium leading-relaxed text-foreground sm:text-sm">
                Actual earnings can vary substantially. A Credit Partner may earn less than $2,500, more than $6,000, or
                zero during any particular month. Matching, lender approval, funding amounts, funding timing, and
                earnings are not guaranteed. The $2,500–$6,000 range is an estimate and should not be interpreted as
                guaranteed earnings or as a representation that every Credit Partner will achieve that range.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function ImportantDisclosure() {
  return (
    <section id="disclosure" className="border-t-2 border-border bg-white py-10 md:py-12">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="rounded-xl border-2 border-disclosure-border/35 border-l-4 border-l-disclosure-border bg-disclosure p-5 text-sm leading-relaxed text-foreground sm:p-6">
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-disclosure-border">
              IMPORTANT DISCLOSURE
            </p>
            <p>
              Earnings and funding results are not guaranteed. Earnings vary and may be zero. Any earnings amounts shown
              are estimates based on the Credit Partner compensation structure and potential funding activity and are
              not promises of individual results. Matching, lender approval, funding amounts and timing are not
              guaranteed. Participation involves financial and credit risk. See our{" "}
              <a className="font-semibold underline" href="#top">
                Earnings Estimate Disclosure
              </a>
              ,{" "}
              <Link className="font-semibold underline" to="/ftc-disclosures">
                FTC Disclosure
              </Link>{" "}
              and{" "}
              <Link className="font-semibold underline" to="/terms-of-use">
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

function EstimateFooter() {
  return (
    <footer className="border-t-2 border-border bg-muted">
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
                className="font-semibold text-primary transition-colors hover:text-primary"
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
