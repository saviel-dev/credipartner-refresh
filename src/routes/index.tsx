import { createFileRoute, Link } from "@tanstack/react-router";
import { animate, motion, useMotionValue, useReducedMotion, type Variants } from "framer-motion";
import {
  Ban,
  Check,
  Clock,
  CreditCard,
  FileSignature,
  Landmark,
  Mail,
  MapPin,
  Navigation,
  Phone,
  ShieldCheck,
  Wallet,
  Zap,
} from "lucide-react";
import { useEffect, useState } from "react";
import {
  CtaButton,
  Disclaimer,
  Eyebrow,
  LOGO_URL,
  Reveal,
  VideoFrame,
} from "@/components/landing/shared";

const SITE = "https://creditpartnerpro.com";
const PAGE_TITLE = "Credit Partner Pro | Credit Partnership Program";
const PAGE_DESCRIPTION =
  "Explore a structured credit partnership program for qualified candidates with a 680+ credit score. Eligibility, matching, funding, and earnings are not guaranteed.";
const SOCIAL_IMAGE = `${SITE}/images/og-credit-partner-pro.png`;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: PAGE_TITLE },
      { name: "description", content: PAGE_DESCRIPTION },
      { property: "og:title", content: PAGE_TITLE },
      { property: "og:description", content: PAGE_DESCRIPTION },
      { property: "og:url", content: `${SITE}/` },
      { property: "og:type", content: "website" },
      { property: "og:image", content: SOCIAL_IMAGE },
      { property: "og:image:secure_url", content: SOCIAL_IMAGE },
      { property: "og:image:type", content: "image/png" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      {
        property: "og:image:alt",
        content: "Credit Partner Pro — Structured Credit Partnership Program",
      },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: PAGE_TITLE },
      { name: "twitter:description", content: PAGE_DESCRIPTION },
      { name: "twitter:image", content: SOCIAL_IMAGE },
      {
        name: "twitter:image:alt",
        content: "Credit Partner Pro — Structured Credit Partnership Program",
      },
    ],
    links: [{ rel: "canonical", href: `${SITE}/` }],
  }),
  component: Index,
});

const ease = [0.22, 1, 0.36, 1] as const;

function AnimatedNumber({
  value,
  prefix = "",
  suffix = "",
}: {
  value: number;
  prefix?: string;
  suffix?: string;
}) {
  const reduce = useReducedMotion();
  const count = useMotionValue(0);
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (reduce) {
      count.set(value);
      setDisplayValue(value);
      return;
    }

    const unsubscribe = count.on("change", (current) => setDisplayValue(Math.round(current)));
    const animation = animate(count, value, { duration: 0.7, ease });
    return () => {
      animation.stop();
      unsubscribe();
    };
  }, [count, reduce, value]);

  return (
    <span>
      {prefix}
      {displayValue.toLocaleString("en-US")}
      {suffix}
    </span>
  );
}

function Index() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <div aria-hidden className="pointer-events-none fixed inset-0 z-[60] animate-blur-in" />
      <Nav />
      <main>
        <Hero />
        <Benefits />
        <Advances />
        <Process />
        <Asset />
        <Protection />
        <FinalCta />
      </main>
      <Footer />
    </div>
  );
}

function Nav() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const updateScrollState = () => setIsScrolled(window.scrollY > 0);
    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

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
        className={`site-nav fixed inset-x-0 z-50 border-b border-border/70 bg-background/85 backdrop-blur-md ${isScrolled ? "top-0" : "top-12 md:top-[34px]"}`}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <a href="#top" className="shrink-0">
            <img
              src="/images/logo.png"
              alt="Credit Partner Pro"
              className="h-auto w-[140px] object-contain md:w-[180px]"
            />
          </a>
          <nav className="hidden items-center gap-7 text-sm font-semibold text-navy md:flex">
            <a href="#work" className="nav-link transition-colors hover:text-primary">
              How this Works
            </a>
            <a href="#why" className="nav-link transition-colors hover:text-primary">
              Benefits
            </a>
            <a href="#protection" className="nav-link transition-colors hover:text-primary">
              Protection
            </a>
          </nav>
          <CtaButton className="px-5 py-2.5 text-xs" />
        </div>
      </header>
    </>
  );
}

function Hero() {
  const reduce = useReducedMotion();
  const container: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } };
  const item: Variants = reduce
    ? { hidden: { opacity: 1 }, show: { opacity: 1 } }
    : {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
      };
  const tags = [
    {
      title: "Credit profile",
      value: "680+ score",
      Icon: CreditCard,
      position: "left-0 -top-16",
      animation: "animate-float-a",
      d: 1.1,
    },
    {
      title: "Initial investment",
      value: "None required",
      Icon: Wallet,
      position: "right-0 -top-16",
      animation: "animate-float-b",
      d: 1.3,
    },
    {
      title: "Eligibility review",
      value: "Approx. 1–2 business days",
      Icon: Clock,
      position: "left-1/2 -bottom-16 -translate-x-1/2",
      animation: "animate-float-a",
      d: 1.5,
    },
  ];
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-white pt-36 pb-16 md:pt-[130px] lg:pt-[146px]"
    >
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-muted/50 via-white to-white"
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={reduce ? { duration: 0 } : { duration: 0.8, delay: 2.1, ease }}
      >
        <div className="absolute -left-24 top-8 size-64 rounded-full border border-primary/10 bg-primary/[0.025]" />
        <div className="absolute -bottom-28 -right-24 size-80 rounded-full border border-primary/10 bg-primary/[0.025]" />
      </motion.div>
      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:gap-10 lg:px-8">
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.div variants={item}>
            <Eyebrow>Credit Partner Program</Eyebrow>
          </motion.div>
          <motion.h1
            variants={item}
            className="mt-3 font-hero text-3xl font-extrabold uppercase leading-[1.05] tracking-tight text-navy sm:text-4xl xl:text-5xl"
          >
            Turn Your Credit Into a <span className="text-primary">$2,500 – $6,000</span> Monthly
            Income
          </motion.h1>
          <motion.div variants={item}>
            <Disclaimer className="mt-2" />
          </motion.div>
          <motion.p variants={item} className="mt-4 max-w-xl leading-relaxed text-hero-body">
            If your credit score is 680 or higher, we may match you with an entrepreneur who has
            been reviewed for program eligibility.
          </motion.p>
          <motion.ul variants={item} className="mt-4 space-y-2">
            {[
              "Zero upfront investment required",
              "No sales pressure or cold calling",
              "Initial Eligibility Review: Approximately 1–2 Business Days",
            ].map((t) => (
              <li key={t} className="flex items-start gap-3 text-foreground">
                <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
                  <Check className="size-3.5" aria-hidden />
                </span>
                <span className="font-medium">{t}</span>
              </li>
            ))}
          </motion.ul>
          <motion.div variants={item} className="mt-6 flex flex-wrap items-center gap-4">
            <CtaButton />
            <Link
              to="/how-we-estimate-potential-earnings"
              className="hero-underline-link text-sm font-semibold text-navy"
            >
              How We Estimate Potential Earnings
            </Link>
          </motion.div>
          <motion.div
            variants={item}
            className="mt-8 grid max-w-md grid-cols-2 gap-4 border-t border-border pt-4"
          >
            {[
              { value: 680, prefix: "", suffix: "+", label: "Your Credit Score" },
              { value: 2500, prefix: "$", suffix: "", label: "Limited Time Offer" },
            ].map(({ value, prefix, suffix, label }) => (
              <div key={label}>
                <p className="font-heading text-3xl font-extrabold text-navy">
                  <AnimatedNumber value={value} prefix={prefix} suffix={suffix} />
                </p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-[0.15em] text-hero-muted">
                  {label}
                </p>
              </div>
            ))}
          </motion.div>
        </motion.div>

        <div className="relative lg:-translate-y-8">
          <motion.div
            className="relative z-10"
            initial={reduce ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease }}
          >
            <VideoFrame />
          </motion.div>
          {tags.map(({ title, value, Icon, position, animation, d }) => (
            <motion.div
              key={title}
              aria-hidden
              initial={reduce ? false : { opacity: 0, scale: 0.7, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 18, delay: d }}
              className={`absolute ${position} hidden sm:block`}
            >
              <div
                className={`${animation} flex items-center gap-2 rounded-xl border border-border bg-card px-3 py-2 shadow-lift`}
              >
                <Icon className="size-4 shrink-0 text-primary" />
                <span className="flex flex-col text-left leading-tight">
                  <span className="text-[10px] text-muted-foreground">{title}</span>
                  <span className="text-xs font-bold text-navy">{value}</span>
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Benefits() {
  const reduce = useReducedMotion();
  const cards = [
    {
      t: "Credit Only",
      d: "No cash investment required",
      stat: "None",
      statLabel: "Cash investment",
      Icon: CreditCard,
      iconStyle: "bg-primary text-primary-foreground",
      accent: "bg-accent-green",
      statStyle: "text-primary",
    },
    {
      t: "Stress-Free",
      d: "No sales or cold calling",
      stat: "No sales",
      statLabel: "Or cold calling",
      Icon: Ban,
      iconStyle: "bg-primary text-primary-foreground",
      accent: "bg-accent-green",
      statStyle: "text-primary",
    },
    {
      t: "Zero Fees",
      d: "No startup costs or charges",
      stat: "$0",
      statLabel: "Startup costs",
      Icon: Wallet,
      iconStyle: "bg-navy text-navy-foreground",
      accent: "bg-accent-navy",
      statStyle: "text-navy",
    },
    {
      t: "Flexible",
      d: "approximately 1–2 hours per week",
      stat: "1–2 hrs",
      statLabel: "Per week",
      Icon: Clock,
      iconStyle: "bg-navy text-navy-foreground",
      accent: "bg-accent-navy",
      statStyle: "text-navy",
    },
  ];
  return (
    <section id="why" className="bg-slate-fade py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-3xl text-center">
          <Eyebrow>What You Get</Eyebrow>
          <h2 className="mt-3 font-hero text-3xl font-extrabold uppercase tracking-tight text-navy sm:text-4xl">
            Why Choose Credit Partnership?
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Experience the simplest way to turn your excellent credit into potential monthly
            earnings.
          </p>
        </Reveal>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map(({ t, d, stat, statLabel, Icon, iconStyle, accent, statStyle }, i) => (
            <motion.div
              key={t}
              initial={reduce ? { opacity: 1 } : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6, delay: i * 0.16, ease }}
              className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-sm transition-shadow duration-300 hover:shadow-lift"
            >
              <div aria-hidden className={`absolute inset-x-0 top-0 h-1 ${accent}`} />
              <div className="flex items-start gap-3">
                <span
                  className={`inline-flex size-10 shrink-0 items-center justify-center rounded-xl ${iconStyle}`}
                >
                  <Icon className="size-5" aria-hidden />
                </span>
                <h3 className="pt-1 font-heading text-lg font-bold leading-snug text-navy">{t}</h3>
              </div>
              <p className="mt-4 leading-relaxed text-muted-foreground">{d}</p>
              <div className="mt-auto pt-5">
                <div className="border-t border-border pt-4">
                  <p className={`font-heading text-2xl font-extrabold ${statStyle}`}>{stat}</p>
                  <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
                    {statLabel}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Advances() {
  const advances = [
    {
      value: "$500",
      label: "Contract Signing Advance",
      step: "Step 1",
      Icon: FileSignature,
      accent: "bg-primary",
      iconStyle: "bg-primary text-primary-foreground",
      titleStyle: "text-navy",
      badgeStyle: "bg-primary/10 text-primary",
      valueStyle: "text-primary",
      hoverBorder: "hover:border-primary",
    },
    {
      value: "$2,000",
      label: "First Funding Advance",
      step: "Step 2",
      Icon: Landmark,
      accent: "bg-navy",
      iconStyle: "bg-navy text-navy-foreground",
      titleStyle: "text-navy",
      badgeStyle: "bg-navy/10 text-navy",
      valueStyle: "text-navy",
      hoverBorder: "hover:border-navy",
    },
  ];
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-muted/50 via-white to-white py-24">
      <div
        aria-hidden
        className="pointer-events-none absolute -left-24 top-8 size-64 rounded-full border border-primary/10 bg-primary/[0.025]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-28 -right-24 size-80 rounded-full border border-primary/10 bg-primary/[0.025]"
      />
      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center">
          <p className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-primary">
            <Zap className="size-3.5" aria-hidden /> Limited Time Offer: Receive $2,500 in Advances
          </p>
          <h2 className="mt-5 font-hero text-3xl font-extrabold uppercase tracking-tight text-navy sm:text-4xl">
            Get Started Today
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {advances.map(
            (
              {
                value,
                label,
                step,
                Icon,
                accent,
                iconStyle,
                titleStyle,
                badgeStyle,
                valueStyle,
                hoverBorder,
              },
              i,
            ) => (
              <Reveal key={label} delay={i * 0.12}>
                <div
                  className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border-2 border-border bg-card text-foreground transition-all duration-200 hover:-translate-y-1.5 active:translate-y-0 ${hoverBorder}`}
                >
                  <div aria-hidden className={`h-2 w-full shrink-0 ${accent}`} />
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex min-w-0 items-center gap-3">
                        <span
                          className={`inline-flex size-10 shrink-0 items-center justify-center rounded-xl transition-transform duration-200 group-hover:scale-105 ${iconStyle}`}
                        >
                          <Icon className="size-5" aria-hidden />
                        </span>
                        <h3
                          className={`font-heading text-base font-bold leading-snug sm:text-lg ${titleStyle}`}
                        >
                          {label}
                        </h3>
                      </div>
                      <span
                        className={`hidden shrink-0 rounded-lg px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider sm:inline-flex ${badgeStyle}`}
                      >
                        {step}
                      </span>
                    </div>
                    <div aria-hidden className="my-4 h-0.5 w-full rounded-full bg-muted" />
                    <div>
                      <p
                        className={`font-heading text-4xl font-extrabold tracking-tight ${valueStyle}`}
                      >
                        {value}
                      </p>
                      <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
                        Advance amount
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ),
          )}
        </div>
        <Reveal className="mt-10 flex flex-col items-center gap-3">
          <CtaButton />
          <Disclaimer />
        </Reveal>
      </div>
    </section>
  );
}

type ProcessStepIcon =
  | "phone"
  | "verifiedBadge"
  | "esignDoc"
  | "usersGroup"
  | "shieldCheck"
  | "videoMeeting"
  | "bankSupport";

const processStepIconPaths: Record<ProcessStepIcon, string> = {
  phone:
    "M6.62 10.79a15.053 15.053 0 006.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z",
  verifiedBadge:
    "M12 2L14.39 3.42L17.17 3.19L18.42 5.68L20.81 7.17L20.58 9.95L22 12.34L20.58 14.73L20.81 17.51L18.42 19L17.17 21.49L14.39 21.26L12 22.68L9.61 21.26L6.83 21.49L5.58 19L3.19 17.51L3.42 14.73L2 12.34L3.42 9.95L3.19 7.17L5.58 5.68L6.83 3.19L9.61 3.42L12 2ZM10.75 15.8L16.55 10L15.14 8.59L10.75 12.98L8.86 11.09L7.45 12.5L10.75 15.8Z",
  esignDoc:
    "M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zM8 9h5v2H8V9zm0 4h8v2H8v-2zm6.46 5.88l-2.34.58.58-2.34 4.18-4.18 1.76 1.76-4.18 4.18zM13 3.5L18.5 9H13V3.5z",
  usersGroup:
    "M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5s-3 1.34-3 3 1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z",
  shieldCheck:
    "M12 2L4 5.5V11.5C4 16.85 7.41 21.82 12 23C16.59 21.82 20 16.85 20 11.5V5.5L12 2ZM10.6 16.2L6.9 12.5L8.31 11.09L10.6 13.38L15.69 8.29L17.1 9.7L10.6 16.2Z",
  videoMeeting:
    "M17 10.5V7c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h12c.55 0 1-.45 1-1v-3.5l4 4v-11l-4 4z",
  bankSupport: "M12 2L2 7v2h20V7L12 2zm-7 9v7H3v2h18v-2h-2v-7h-3v7h-2.5v-7h-3v7H8v-7H5z",
};

function FilledProcessIcon({ name }: { name: ProcessStepIcon }) {
  return (
    <svg viewBox="0 0 24 24" className="size-11 fill-current" aria-hidden="true">
      <path fillRule="evenodd" clipRule="evenodd" d={processStepIconPaths[name]} />
    </svg>
  );
}

function Process() {
  const reduce = useReducedMotion();
  const steps = [
    {
      t: "Book Welcome Call",
      d: "Set a time to discuss the program and next steps.",
      icon: "phone",
    },
    {
      t: "Quick Credit Verification",
      d: "Provide the information needed for an initial review.",
      icon: "verifiedBadge",
    },
    {
      t: "eSign Agreement",
      d: "Review and sign the agreement for your partnership.",
      icon: "esignDoc",
    },
    {
      t: "Welcome Call",
      d: "Discuss your questions and the partnership process.",
      icon: "usersGroup",
    },
    {
      t: "Qualification Confirmed",
      d: "Complete the steps required for an eligibility review.",
      icon: "shieldCheck",
    },
    {
      t: "Zoom Match Meeting",
      d: "Meet with the entrepreneur if a match is available.",
      icon: "videoMeeting",
    },
    {
      t: "Funding Process Support",
      d: "Get guidance as the funding process moves forward.",
      icon: "bankSupport",
    },
  ] as const;
  const container: Variants = {
    hidden: reduce ? {} : { opacity: 0, y: 32 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, staggerChildren: 0.14 } },
  };
  const item: Variants = reduce
    ? { hidden: {}, show: {} }
    : {
        hidden: { opacity: 0, y: 24 },
        show: { opacity: 1, y: 0, transition: { duration: 0.5, ease } },
      };
  const cardsContainer: Variants = {
    hidden: {},
    show: { transition: { delayChildren: 0.08, staggerChildren: 0.16 } },
  };
  const cardItem: Variants = reduce
    ? { hidden: { opacity: 1 }, show: { opacity: 1 } }
    : {
        hidden: { opacity: 0, x: -28 },
        show: { opacity: 1, x: 0, transition: { duration: 0.45, ease } },
      };
  return (
    <section id="work" className="bg-navy py-16 text-navy-foreground lg:py-20">
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.05, margin: "-40px" }}
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
      >
        <motion.div variants={item} className="mx-auto max-w-3xl text-center">
          <Eyebrow className="text-primary-foreground/70">How This Works</Eyebrow>
          <h2 className="mt-2 font-hero text-2xl font-extrabold uppercase tracking-tight sm:text-4xl">
            How the Credit Partner Process Works
          </h2>
          <p className="mt-3 text-base leading-relaxed text-navy-foreground/80 sm:text-lg">
            The process is designed to ensure that each candidate understands the opportunity,
            completes the required verification steps, and reviews the partnership structure before
            moving forward.
          </p>
        </motion.div>
        <motion.ol
          variants={cardsContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          className="mt-12 grid grid-cols-2 justify-center gap-5 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7"
        >
          {steps.map(({ t, d, icon }, i) => (
            <motion.li
              key={t}
              variants={cardItem}
              className="group relative flex min-h-[190px] w-full select-none flex-col justify-between overflow-hidden rounded-[15px] border border-border border-b-4 border-b-transparent bg-card p-4 text-foreground transition-all duration-200 hover:-translate-y-1 hover:border-b-primary sm:min-h-[200px] xl:min-h-[180px]"
            >
              <div
                aria-hidden
                className="absolute -right-7 -top-7 flex size-28 items-end justify-start rounded-full bg-primary pb-[26px] pl-7 transition-all duration-200 group-hover:scale-105 group-hover:bg-primary/90"
              >
                <span className="text-[22px] font-medium leading-none tracking-tight text-primary-foreground">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <div className="pt-2">
                <span className="inline-flex size-11 items-center justify-center text-primary transition-transform duration-200 group-hover:scale-105">
                  <FilledProcessIcon name={icon} />
                </span>
              </div>
              <div className="mt-auto pr-4 xl:pr-0 xl:text-center">
                <h3 className="mb-2 font-heading text-base font-bold leading-[1.22] tracking-tight text-navy sm:text-lg xl:text-base">
                  {t}
                </h3>
                <p className="hidden text-xs leading-relaxed text-muted-foreground sm:block xl:hidden">
                  {d}
                </p>
              </div>
            </motion.li>
          ))}
        </motion.ol>
        <motion.p
          variants={item}
          className="mt-7 text-center text-sm italic text-navy-foreground/70"
        >
          Matching, lender approval and funding timelines vary.
        </motion.p>
      </motion.div>
    </section>
  );
}

function Asset() {
  const reduce = useReducedMotion();
  const points: ReadonlyArray<{
    readonly t: string;
    readonly d: string;
    readonly icon: AssetBenefitIconName;
    readonly highlighted?: boolean;
  }> = [
    {
      t: "Monthly Semi-Passive Compensation",
      d: "Qualified Credit Partners may earn monthly compensation according to written partnership terms.",
      icon: "piggyBank",
    },
    {
      t: "No Cash Investment Required",
      d: "The opportunity does not require you to invest cash capital into the business.",
      icon: "wallet",
      highlighted: true,
    },
    {
      t: "No Business Operations",
      d: "Credit Partners do not manage day-to-day operations or make business decisions.",
      icon: "building",
    },
    {
      t: "Structured Written Terms",
      d: "Responsibilities, compensation, and protections are governed by written partnership terms",
      icon: "signedDocument",
    },
    {
      t: "Professional Partnership Model",
      d: "This is a structured business model—not an informal arrangement or casual referral relationship.",
      icon: "briefcase",
    },
    {
      t: "Designed for People With Strong Credit",
      d: "The opportunity is specifically intended for candidates with a strong credit profile",
      icon: "creditCard",
    },
  ];
  const container: Variants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { delayChildren: 0.08, staggerChildren: 0.1 } },
  };
  const item: Variants = reduce
    ? { hidden: { opacity: 1 }, show: { opacity: 1 } }
    : {
        hidden: { opacity: 0, y: 24 },
        show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
      };
  const cardItem: Variants = reduce
    ? { hidden: { opacity: 1 }, show: { opacity: 1 } }
    : {
        hidden: (index: number) => ({ opacity: 0, x: index < 3 ? -28 : 28 }),
        show: (index: number) => ({
          opacity: 1,
          x: 0,
          transition: { duration: 0.5, delay: (index < 3 ? index : 3 + (5 - index)) * 0.12, ease },
        }),
      };
  return (
    <section className="relative overflow-hidden bg-slate-fade py-24">
      <div
        aria-hidden
        className="pointer-events-none absolute -left-40 top-20 size-[420px] rounded-full bg-navy/10 blur-3xl"
      />
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.1 }}
        className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
      >
        <motion.div variants={item} className="max-w-3xl">
          <Eyebrow>The Asset</Eyebrow>
          <h2 className="mt-3 font-hero text-3xl font-extrabold uppercase tracking-tight text-navy sm:text-4xl">
            Your Credit Profile Can Be a Business Asset
          </h2>
          <p className="mt-5 max-w-3xl text-base leading-7 text-foreground/80 sm:text-lg">
            Most people only think of credit as something used to apply for personal financing.
            Credit Partner Pro presents a different approach: for qualified candidates, a strong
            credit profile may become a valuable asset within a structured business partnership.
          </p>
        </motion.div>
        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {points.map(({ t, d, icon, highlighted }, i) => (
            <motion.div
              key={t}
              custom={i}
              variants={cardItem}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              className={`asset-benefit-card flex flex-col p-5 sm:p-6 ${highlighted ? "is-highlighted" : ""}`}
            >
              <div className="relative z-10 mb-4 flex items-start justify-between gap-3">
                <div className="asset-benefit-icon-badge">
                  <AssetBenefitIcon name={icon} className="asset-benefit-icon" />
                </div>
                <span className="asset-benefit-number">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <div className="relative z-10">
                <h3 className="text-[17px] font-bold leading-[1.3] tracking-tight text-navy sm:text-lg">
                  {t}
                </h3>
                <div aria-hidden className="my-2.5 flex items-center gap-1.5">
                  <span className="h-[3px] w-8 shrink-0 rounded-full bg-primary" />
                  <span className="h-px flex-1 bg-border" />
                </div>
                <p className="text-[13px] leading-relaxed text-foreground/75 sm:text-sm">{d}</p>
              </div>
              <AssetBenefitIcon name={icon} className="asset-benefit-watermark" />
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

type AssetBenefitIconName =
  "piggyBank" | "wallet" | "building" | "signedDocument" | "briefcase" | "creditCard";

const assetBenefitIconPaths: Record<AssetBenefitIconName, string> = {
  piggyBank:
    "M19.83 9.5c-.26-.88-.73-1.69-1.36-2.37l.78-1.95c.18-.44-.15-.93-.63-.93h-2.18c-.43 0-.84.21-1.09.56l-.48.68C13.97 5.18 13.01 5 12 5c-4.14 0-7.5 3.13-7.5 7 0 1.66.62 3.18 1.66 4.38L5.5 18.5c-.16.51.22 1.03.76 1.03h1.68c.35 0 .67-.22.79-.55l.37-1.02c.91.34 1.89.54 2.9.54s1.99-.2 2.9-.54l.37 1.02c.12.33.44.55.79.55h1.68c.54 0 .92-.52.76-1.03l-.66-2.12c.78-.9 1.32-2.01 1.53-3.23H21c.55 0 1-.45 1-1v-1.65c0-.55-.45-1-1-1h-1.17zM10 8.5h4c.41 0 .75.34.75.75s-.34.75-.75.75h-4c-.41 0-.75-.34-.75-.75S9.59 8.5 10 8.5zm6.5 3.25c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1z",
  wallet:
    "M21 7.28V5c0-1.1-.9-2-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14c1.1 0 2-.9 2-2v-2.28A2 2 0 0 0 22 15V9a2 2 0 0 0-1-1.72zM20 9v6h-7V9h7zM5 19V5h14v2h-6c-1.1 0-2 .9-2 2v6c0 1.1.9 2 2 2h6v2H5z",
  building:
    "M15 11V5l-3-3-3 3v2H3v14h18V11h-6zm-8 8H5v-2h2v2zm0-4H5v-2h2v2zm0-4H5V9h2v2zm6 8h-2v-2h2v2zm0-4h-2v-2h2v2zm0-4h-2V9h2v2zm0-4h-2V5h2v2zm6 12h-2v-2h2v2zm0-4h-2v-2h2v2z",
  signedDocument:
    "M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zM8 9h5v2H8V9zm0 4h8v2H8v-2zm6.46 5.88l-2.34.58.58-2.34 4.18-4.18 1.76 1.76-4.18 4.18zM13 3.5L18.5 9H13V3.5z",
  briefcase:
    "M20 6h-4V4c0-1.11-.89-2-2-2h-4c-1.11 0-2 .89-2 2v2H4c-1.11 0-1.99.89-1.99 2L2 19c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V8c0-1.11-.89-2-2-2zm-6 0h-4V4h4v2z",
  creditCard:
    "M20 4H4c-1.11 0-1.99.89-1.99 2L2 18c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V6c0-1.11-.89-2-2-2zm0 14H4v-6h16v6zm0-10H4V6h16v2z",
};

function AssetBenefitIcon({ name, className }: { name: AssetBenefitIconName; className: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path d={assetBenefitIconPaths[name]} />
      {name === "wallet" && <circle cx="16" cy="12" r="1.5" />}
    </svg>
  );
}

function Protection() {
  const items = [
    {
      t: "Full Financial Indemnification",
      d: "Your Entrepreneur is contractually obligated to reimburse you for covered financial losses resulting from defaults on personally guaranteed accounts.",
    },
    {
      t: "Security Interest Over Company Assets",
      d: "You receive a security interest in designated business assets, providing an additional avenue for recovering losses, subject to applicable creditor priorities.",
    },
    {
      t: "Right to Terminate",
      d: "If your Entrepreneur fails to meet their obligations, you can terminate the partnership with 30 days’ written notice while retaining your contractual protections.",
    },
    {
      t: "Limited Liability",
      d: "Your responsibilities are limited to the guarantees you expressly accept; your Entrepreneur assumes the business’s operational and financial responsibilities under the agreement.",
    },
    {
      t: "Private Binding Arbitration",
      d: "Contractual disputes can be resolved through private, binding arbitration, potentially avoiding lengthy and expensive court proceedings.",
    },
    {
      t: "Optional Financial Reserve Account",
      d: "A dedicated reserve account may be established to help cover loan payments during temporary financial difficulties and protect your credit history.",
    },
    {
      t: "Protection Against Unauthorized Credit Use",
      d: "Your credit profile may only be used with your authorization, and unauthorized use gives you contractual rights to seek remedies.",
    },
    {
      t: "Confidentiality Protection",
      d: "Your personal and financial information is protected by contractual confidentiality provisions and our Privacy Policy.",
    },
    {
      t: "Federal FCRA Protection",
      d: "The Fair Credit Reporting Act gives you the right to dispute inaccurate or unauthorized credit reporting and seek corrections or removal when legally justified.",
    },
  ];
  const groups = [items.slice(0, 3), items.slice(3, 6), items.slice(6, 9)];
  return (
    <section id="protection" className="bg-slate-fade py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-3xl text-center">
          <Eyebrow>
            <span className="inline-flex items-center gap-2">
              <ShieldCheck className="size-4" aria-hidden />
              Your 9 Levels of Protection
            </span>
          </Eyebrow>
          <h2 className="mt-3 font-hero text-3xl font-extrabold uppercase tracking-tight text-navy sm:text-4xl">
            Your Credit. Your Financial Security. Our Commitment.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground">
            At Credit Partner Pro, protecting your credit and financial interests is our top
            priority. That’s why every partnership is structured around 9 Levels of Protection,
            combining legally binding agreements, financial safeguards, and federal consumer rights
            to help minimize risk and give you greater peace of mind.
          </p>
          <div
            aria-hidden
            className="mx-auto mt-5 h-1 w-16 rounded-full bg-gradient-to-r from-primary/40 via-primary to-navy/70"
          />
        </Reveal>
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {groups.map((group, groupIndex) => (
            <Reveal key={groupIndex} delay={groupIndex * 0.08}>
              <ol className="relative space-y-0 before:absolute before:bottom-4 before:left-4 before:top-4 before:w-0.5 before:bg-gradient-to-b before:from-primary before:via-primary/35 before:to-primary/10">
                {group.map(({ t, d }, itemIndex) => {
                  const level = groupIndex * 3 + itemIndex + 1;
                  return (
                    <li
                      key={t}
                      className="group relative grid grid-cols-[2rem_1fr] gap-3 pb-3 last:pb-0"
                    >
                      <span className="relative z-10 inline-flex size-8 items-center justify-center rounded-full bg-gradient-to-br from-primary to-navy font-heading text-[11px] font-extrabold text-white shadow-sm ring-4 ring-background transition-transform duration-200 group-hover:scale-105">
                        {String(level).padStart(2, "0")}
                      </span>
                      <div className="rounded-xl border border-border/70 bg-white/75 px-3 py-2.5 shadow-sm transition-all duration-200 group-hover:-translate-y-0.5 group-hover:border-primary/30 group-hover:bg-white group-hover:shadow-lift">
                        <h3 className="font-heading text-sm font-bold leading-snug text-navy">
                          {t}
                        </h3>
                        <p className="mt-1 text-[13px] leading-relaxed text-muted-foreground">
                          {d}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCta() {
  const reduce = useReducedMotion();
  const ctaContainer: Variants = {
    hidden: {},
    show: { transition: { delayChildren: 0.08, staggerChildren: 0.12 } },
  };
  const ctaItem: Variants = reduce
    ? { hidden: { opacity: 1 }, show: { opacity: 1 } }
    : {
        hidden: { opacity: 0, y: 32 },
        show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
      };

  return (
    <section className="bg-slate-fade py-16 md:py-20" aria-labelledby="cta-main-heading">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="relative">
          <div
            aria-hidden
            className="pointer-events-none absolute -left-10 top-1/4 size-56 rounded-full bg-primary/10 opacity-25 blur-[80px]"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -right-10 bottom-1/4 size-64 rounded-full bg-navy/10 opacity-20 blur-[80px]"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute left-1/3 top-1/2 size-40 rounded-full bg-primary/5 opacity-35 blur-[72px]"
          />
          <div aria-hidden className="cta-corner-block-tl" />
          <div aria-hidden className="cta-corner-block-br" />
          <div aria-hidden className="cta-dot-matrix cta-dot-matrix-tr hidden sm:block" />
          <div aria-hidden className="cta-dot-matrix cta-dot-matrix-bl hidden sm:block" />
          <motion.div
            variants={ctaContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.25 }}
            className="relative z-10 flex flex-col items-center text-center"
          >
            <motion.div variants={ctaItem} className="cta-eyebrow">
              <span className="cta-eyebrow-icon">
                <ShieldCheck aria-hidden />
              </span>
              <span>Credit Partner Program</span>
            </motion.div>
            <motion.h2
              variants={ctaItem}
              id="cta-main-heading"
              className="max-w-4xl font-hero text-xl font-black uppercase leading-[1.15] tracking-tight text-navy sm:text-3xl lg:text-4xl"
            >
              Ready to Put Your Strong Credit to Work?
            </motion.h2>
            <motion.p
              variants={ctaItem}
              className="mx-auto mt-3 max-w-2xl text-sm leading-[1.6] text-muted-foreground sm:mt-4 sm:text-base lg:text-lg"
            >
              Transform your excellent credit into additional monthly income. Your journey to put
              your strong credit to work starts with a single click.
            </motion.p>
            <motion.div variants={ctaItem} className="mt-6 flex flex-col items-center sm:mt-7">
              <CtaButton className="px-6 py-3.5 text-sm font-black tracking-[0.08em] sm:px-7 sm:py-3.5" />
              <p className="mt-2.5 text-xs italic tracking-wide text-muted-foreground sm:text-[13px]">
                Earnings vary and may be zero.
              </p>
            </motion.div>
            <motion.div variants={ctaItem} className="cta-trust-strip">
              <div className="grid w-full max-w-3xl grid-cols-1 gap-2.5 sm:grid-cols-3 sm:gap-3">
                <motion.div variants={ctaItem} className="cta-trust-chip">
                  <span className="cta-trust-icon-box">
                    <Wallet aria-hidden />
                  </span>
                  <span className="cta-trust-copy text-left">
                    <span className="cta-trust-title">No Cash Investment</span>
                    <span className="cta-trust-caption">No cash capital required</span>
                  </span>
                </motion.div>
                <motion.div variants={ctaItem} className="cta-trust-chip">
                  <span className="cta-trust-icon-box">
                    <FileSignature aria-hidden />
                  </span>
                  <span className="cta-trust-copy text-left">
                    <span className="cta-trust-title">Written Terms</span>
                    <span className="cta-trust-caption">Responsibilities documented</span>
                  </span>
                </motion.div>
                <motion.div variants={ctaItem} className="cta-trust-chip">
                  <span className="cta-trust-icon-box">
                    <ShieldCheck aria-hidden />
                  </span>
                  <span className="cta-trust-copy text-left">
                    <span className="cta-trust-title">Credit Protections</span>
                    <span className="cta-trust-caption">Safeguards outlined above</span>
                  </span>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        </div>
        <Reveal className="relative z-10 mt-8">
          <div className="rounded-xl border-l-4 border-disclosure-border bg-disclosure p-6 text-sm leading-relaxed text-foreground">
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-disclosure-border">
              IMPORTANT DISCLOSURE
            </p>
            <p>
              Earnings and funding results are not guaranteed. Earnings vary and may be zero. Any
              earnings amounts shown are estimates based on the Credit Partner compensation
              structure and potential funding activity and are not promises of individual results.
              Matching, lender approval, funding amounts and timing are not guaranteed.
              Participation involves financial and credit risk. See our{" "}
              <Link className="font-semibold underline" to="/how-we-estimate-potential-earnings">
                Earnings Estimate Disclosure
              </Link>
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

function Footer() {
  const useful = [
    ["Home", "#top"],
    ["How This Works", "#work"],
    ["What You Get", "#why"],
    ["Referral Program", "/referral-program"],
    ["How We Estimate Potential Earnings", "/how-we-estimate-potential-earnings"],
  ];
  const legal = [
    ["Support", "/support"],
    ["FTC Disclosures", "/ftc-disclosures"],
    ["Privacy Policy", "/privacy-policy"],
    ["Dispute Resolution", "/dispute-resolution"],
    ["Terms of Use", "/terms-of-use"],
  ];
  return (
    <footer className="border-t border-border bg-muted">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div>
          <img
            src={LOGO_URL}
            alt="Credit Partner Pro"
            className="h-12 w-auto object-contain"
            loading="lazy"
          />
          <p className="mt-4 text-left text-sm leading-relaxed text-muted-foreground">
            Connecting credit partners with entrepreneurs through structured, responsible
            partnerships.
          </p>
        </div>
        {[
          ["Useful Links", useful],
          ["Legal", legal],
        ].map(([h, links]) => (
          <div key={h as string}>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-navy">{h as string}</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {(links as string[][]).map(([l, href]) => (
                <li key={l}>
                  {href === "/referral-program" ? (
                    <Link
                      to="/referral-program"
                      className="text-muted-foreground transition-colors hover:text-primary"
                    >
                      {l}
                    </Link>
                  ) : href === "/how-we-estimate-potential-earnings" ? (
                    <Link
                      to="/how-we-estimate-potential-earnings"
                      className="text-muted-foreground transition-colors hover:text-primary"
                    >
                      {l}
                    </Link>
                  ) : href === "/support" ? (
                    <Link
                      to="/support"
                      className="text-muted-foreground transition-colors hover:text-primary"
                    >
                      {l}
                    </Link>
                  ) : href === "/ftc-disclosures" ? (
                    <Link
                      to="/ftc-disclosures"
                      className="text-muted-foreground transition-colors hover:text-primary"
                    >
                      {l}
                    </Link>
                  ) : href === "/privacy-policy" ? (
                    <Link
                      to="/privacy-policy"
                      className="text-muted-foreground transition-colors hover:text-primary"
                    >
                      {l}
                    </Link>
                  ) : href === "/dispute-resolution" ? (
                    <Link
                      to="/dispute-resolution"
                      className="text-muted-foreground transition-colors hover:text-primary"
                    >
                      {l}
                    </Link>
                  ) : href === "/terms-of-use" ? (
                    <Link
                      to="/terms-of-use"
                      className="text-muted-foreground transition-colors hover:text-primary"
                    >
                      {l}
                    </Link>
                  ) : (
                    <a
                      href={href}
                      className="text-muted-foreground transition-colors hover:text-primary"
                    >
                      {l}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-navy">Contact Us</p>
          <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
            <li className="flex gap-2">
              <Phone className="size-4 shrink-0 text-primary" aria-hidden /> (720) 310-2748
            </li>
            <li className="flex gap-2">
              <Mail className="size-4 shrink-0 text-primary" aria-hidden />{" "}
              Support@CreditPartnerPro.com
            </li>
            <li className="flex gap-2">
              <MapPin className="size-4 shrink-0 text-primary" aria-hidden /> 5500 Greenwood Plaza
              Blvd, Suite 130 Greenwood Village, CO 80111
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
