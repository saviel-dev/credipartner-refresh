import { createFileRoute, Link } from "@tanstack/react-router";
import {
  animate,
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type Variants,
} from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  DollarSign,
  Info,
  Loader2,
  Mail,
  MapPin,
  Navigation,
  Phone,
  PhoneCall,
  Send,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  UserCheck,
  Users,
} from "lucide-react";
import { type FormEvent, type MouseEvent, useEffect, useMemo, useRef, useState } from "react";
import { Eyebrow, LOGO_URL, Reveal } from "@/components/landing/shared";

const SITE = "https://creditpartnerpro.com";
const PAGE_TITLE = "Referral Program | Credit Partner Pro";
const PAGE_DESCRIPTION =
  "Refer people with great credit and earn $500 per completed match. Referral payments are made only after the referred candidate signs the agreement and is matched with an entrepreneur.";
const SOCIAL_IMAGE = `${SITE}/images/og-credit-partner-pro.png`;

export const Route = createFileRoute("/referral-program")({
  head: () => ({
    meta: [
      { title: PAGE_TITLE },
      { name: "description", content: PAGE_DESCRIPTION },
      { property: "og:title", content: PAGE_TITLE },
      { property: "og:description", content: PAGE_DESCRIPTION },
      { property: "og:url", content: `${SITE}/referral-program/` },
      { property: "og:type", content: "website" },
      { property: "og:image", content: SOCIAL_IMAGE },
      { property: "og:image:secure_url", content: SOCIAL_IMAGE },
      { property: "og:image:type", content: "image/png" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Credit Partner Pro — Referral Program" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: PAGE_TITLE },
      { name: "twitter:description", content: PAGE_DESCRIPTION },
      { name: "twitter:image", content: SOCIAL_IMAGE },
      { name: "twitter:image:alt", content: "Credit Partner Pro — Referral Program" },
    ],
    links: [{ rel: "canonical", href: `${SITE}/referral-program/` }],
  }),
  component: ReferralProgramPage,
});

const ease = [0.22, 1, 0.36, 1] as const;
const springSnappy = { type: "spring", stiffness: 360, damping: 26 } as const;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function formatUsPhone(raw: string): string {
  const digits = raw.replace(/\D/g, "").slice(0, 10);
  if (digits.length <= 3) return digits;
  if (digits.length <= 6) return `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
  return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
}

function isValidPhone(raw: string): boolean {
  return raw.replace(/\D/g, "").length >= 10;
}

function AnimatedDollar({ value }: { value: number }) {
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

function ReferralProgramPage() {
  const [activeSection, setActiveSection] = useState<string>("top");
  const [showFloatingCta, setShowFloatingCta] = useState(false);

  useEffect(() => {
    const ids = ["top", "benefits", "what-happens-next", "join-referral"];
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

  useEffect(() => {
    const onScroll = () => {
      const formEl = document.getElementById("join-referral");
      const formInView = formEl
        ? formEl.getBoundingClientRect().top < window.innerHeight * 0.8 && formEl.getBoundingClientRect().bottom > 80
        : false;
      setShowFloatingCta(window.scrollY > 360 && !formInView);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <ReferralNav activeSection={activeSection} />
      <main>
        <ReferralHero />
        <ReferralBenefits />
        <WhatHappensNext />
        <ReferralFormSection />
        <ImportantDisclosure />
      </main>
      <ReferralFooter />
      <FloatingReferralCta visible={showFloatingCta} />
    </div>
  );
}

function ReferralNav({ activeSection }: { activeSection: string }) {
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
    { id: "benefits", label: "Benefits" },
    { id: "what-happens-next", label: "What Happens Next" },
    { id: "join-referral", label: "Submit Referral" },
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
        className={`site-nav fixed inset-x-0 z-50 border-b border-border/70 bg-background/85 backdrop-blur-md ${isScrolled ? "top-0" : "top-12 md:top-[34px]"}`}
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
            aria-label="Referral program sections"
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
                      {...(reduce ? {} : { layoutId: "referral-active-nav" })}
                      transition={springSnappy}
                      className="absolute inset-x-0 -bottom-1 h-0.5 rounded-full bg-primary"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          <Link
            to="/"
            className="group inline-flex items-center justify-center gap-2 rounded-lg bg-navy px-4 py-2.5 font-heading text-xs font-bold uppercase tracking-wider text-navy-foreground shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-navy/90 hover:shadow-lift focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:px-5"
          >
            <ArrowLeft className="size-3.5 transition-transform duration-300 group-hover:-translate-x-0.5" aria-hidden />
            Back to Home
          </Link>
        </div>

        {/* Scroll-linked reading progress indicator */}
        <motion.div
          aria-hidden
          style={{ scaleX: reduce ? 0 : scaleX }}
          className="h-[2.5px] w-full origin-left bg-gradient-to-r from-navy via-primary to-primary"
        />
      </header>
    </>
  );
}

function ReferralHero() {
  const reduce = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const leftOrbY = useTransform(scrollYProgress, [0, 1], [0, -36]);
  const rightOrbY = useTransform(scrollYProgress, [0, 1], [0, 40]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 18]);

  const container: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } };
  const item: Variants = reduce
    ? { hidden: { opacity: 1 }, show: { opacity: 1 } }
    : { hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease } } };

  const quickPoints = [
    { label: "$500 Per Qualified Match", Icon: DollarSign },
    { label: "No Selling Required", Icon: Users },
    { label: "Weekly Payouts Available", Icon: Clock },
  ];

  return (
    <section
      ref={heroRef}
      id="top"
      className="relative overflow-hidden bg-white pt-32 pb-10 md:pt-[122px] md:pb-12 lg:pt-[130px] lg:pb-14"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-muted/60 via-white to-white"
      >
        <motion.div
          style={reduce ? {} : { y: leftOrbY }}
          className="absolute -left-24 top-8 size-56 rounded-full border border-primary/10 bg-primary/[0.03]"
        />
        <motion.div
          style={reduce ? {} : { y: rightOrbY }}
          className="absolute -bottom-24 -right-24 size-64 rounded-full border border-navy/10 bg-navy/[0.03]"
        />
      </div>

      <motion.div
        style={reduce ? {} : { y: contentY }}
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8"
      >
        <motion.div variants={item} className="inline-flex">
          <div className="cta-eyebrow mb-0">
            <span className="cta-eyebrow-icon">
              <Users aria-hidden />
            </span>
            <span>Credit Partner Referral Program</span>
          </div>
        </motion.div>

        <motion.h1
          variants={item}
          className="mx-auto mt-3 max-w-3xl font-hero text-2xl font-extrabold uppercase leading-[1.08] tracking-tight text-navy sm:text-4xl lg:text-[2.55rem]"
        >
          Refer People With Great Credit.{" "}
          <span className="mt-1 block">
            Earn{" "}
            <span className="text-primary">
              <AnimatedDollar value={500} />
            </span>{" "}
            Per Completed Match.
          </span>
        </motion.h1>

        <motion.p
          variants={item}
          className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-hero-body sm:text-base"
        >
          Referral payments are made only after the referred candidate signs the agreement and is matched with an
          entrepreneur. Not every referral results in a payment.
        </motion.p>

        <motion.div variants={item} className="mt-5 flex flex-wrap items-center justify-center gap-4">
          <motion.a
            href="#join-referral"
            whileHover={reduce ? {} : { y: -2, scale: 1.02 }}
            whileTap={reduce ? {} : { scale: 0.98 }}
            transition={springSnappy}
            className="group inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 font-heading text-xs font-bold uppercase tracking-wider text-primary-foreground shadow-cta transition-colors hover:bg-primary/90 hover:shadow-cta-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:text-sm"
          >
            Join the Referral Program
            <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
          </motion.a>
          <a href="#what-happens-next" className="hero-underline-link text-sm font-semibold text-navy">
            See What Happens Next
          </a>
        </motion.div>

        <motion.div
          variants={item}
          className="mx-auto mt-6 flex max-w-2xl flex-wrap items-center justify-center gap-x-6 gap-y-2 border-t border-border/70 pt-4 text-xs font-semibold text-navy/85"
        >
          {quickPoints.map(({ label, Icon }) => (
            <span key={label} className="inline-flex items-center gap-1.5">
              <Icon className="size-3.5 text-primary" aria-hidden />
              <span>{label}</span>
            </span>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}

const PAYOUT_DETAILS: Record<string, string> = {
  Zelle: "Instant bank-to-bank transfer",
  ACH: "Direct bank deposit",
  PayPal: "Fast digital wallet payout",
};

function FeaturedBenefitCard({
  title,
  description,
  tag,
}: {
  title: string;
  description: string;
  tag: string;
}) {
  const reduce = useReducedMotion();
  const mouseX = useMotionValue(140);
  const mouseY = useMotionValue(80);
  const spotlight = useMotionTemplate`radial-gradient(220px circle at ${mouseX}px ${mouseY}px, rgba(255,255,255,0.16), transparent 72%)`;

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    if (reduce) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  }

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      initial={reduce ? { opacity: 1 } : { opacity: 0, x: -24, y: 12 }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      whileHover={reduce ? {} : { y: -5, scale: 1.015 }}
      whileTap={reduce ? {} : { scale: 0.99 }}
      transition={{ duration: 0.55, ease }}
      className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-primary/40 bg-gradient-to-br from-navy via-navy to-primary/90 p-4 text-white shadow-lift transition-shadow duration-300 hover:shadow-cta-hover sm:p-5"
    >
      {!reduce && (
        <motion.div
          aria-hidden
          style={{ background: spotlight }}
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
      )}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-8 -top-8 size-28 rounded-full bg-primary/25 blur-2xl"
      />
      <div className="relative z-10 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-xl bg-white/15 text-white ring-1 ring-white/25 backdrop-blur-sm transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
            <DollarSign className="size-4" aria-hidden />
          </span>
          <span className="font-heading text-2xl font-black leading-none tracking-tight text-white">$500</span>
        </div>
        <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-[0.14em] text-white ring-1 ring-white/25">
          {tag}
        </span>
      </div>

      <div className="relative z-10 mt-3.5">
        <h3 className="font-heading text-[15px] font-bold leading-snug text-white sm:text-base">{title}</h3>
        <div aria-hidden className="my-2 h-0.5 w-10 rounded-full bg-white/40 transition-all duration-300 group-hover:w-14" />
        <p className="text-xs leading-relaxed text-white/85 sm:text-[13px]">{description}</p>
      </div>

      <DollarSign
        aria-hidden
        className="pointer-events-none absolute -bottom-4 -right-4 size-20 text-white/[0.08] transition-transform duration-500 group-hover:scale-115 group-hover:-rotate-12"
      />
    </motion.div>
  );
}

function ReferralBenefits() {
  const reduce = useReducedMotion();
  const [selectedPayout, setSelectedPayout] = useState<string>("Zelle");
  const benefits = [
    {
      title: "$500 Per Qualified Match",
      description: "Earn for every successful partnership",
      Icon: DollarSign,
      featured: true,
      tag: "Per Match",
      accent: "primary" as const,
    },
    {
      title: "No Selling Required",
      description: "We do all the work",
      Icon: Users,
      featured: false,
      tag: "Hands-Off",
      accent: "navy" as const,
    },
    {
      title: "Paid via Zelle, ACH, or PayPal",
      description: "Fast, secure payments",
      Icon: TrendingUp,
      featured: false,
      tag: "Direct Payout",
      pills: ["Zelle", "ACH", "PayPal"],
      accent: "primary" as const,
    },
    {
      title: "Weekly Payouts Available",
      description: "Get paid regularly",
      Icon: Clock,
      featured: false,
      tag: "Weekly Cycle",
      accent: "navy" as const,
    },
    {
      title: "We Call, Explain, and Guide Them Through the Process",
      description: "Full-service referral handling",
      Icon: UserCheck,
      featured: false,
      tag: "Full Service",
      accent: "primary" as const,
    },
    {
      title: "Simple, Trackable Process",
      description: "Know your referral status",
      Icon: TrendingUp,
      featured: false,
      tag: "Transparent",
      showStatusBars: true,
      accent: "navy" as const,
    },
  ];

  // Directional entrance by column (left -> from -x, center -> from +y, right -> from +x)
  const getInitialOffset = (index: number) => {
    if (reduce) return { opacity: 1, x: 0, y: 0 };
    const col = index % 3;
    if (col === 0) return { opacity: 0, x: -24, y: 12 };
    if (col === 2) return { opacity: 0, x: 24, y: 12 };
    return { opacity: 0, x: 0, y: 26 };
  };

  return (
    <section id="benefits" className="relative overflow-hidden bg-slate-fade py-12 lg:py-14">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 top-20 size-[320px] rounded-full bg-primary/10 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-36 bottom-12 size-[280px] rounded-full bg-navy/10 blur-3xl"
      />
      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Eyebrow>Program Highlights</Eyebrow>
          <h2 className="mt-2 font-hero text-2xl font-extrabold uppercase tracking-tight text-navy sm:text-3xl">
            What are the Benefits
          </h2>
          <div
            aria-hidden
            className="mx-auto mt-3 h-1 w-14 rounded-full bg-gradient-to-r from-primary/40 via-primary to-navy/70"
          />
        </Reveal>

        <div className="mt-8 grid gap-3.5 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
          {benefits.map(({ title, description, Icon, featured, tag, pills, showStatusBars, accent }, i) =>
            featured ? (
              <FeaturedBenefitCard key={title} title={title} description={description} tag={tag} />
            ) : (
              <motion.div
                key={title}
                initial={getInitialOffset(i)}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                whileHover={reduce ? {} : { y: -5, scale: 1.015 }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.08 + Math.floor(i / 3) * 0.08, ease }}
                className={`group relative flex h-full flex-col overflow-hidden rounded-xl border border-border/90 bg-gradient-to-b from-white to-muted/35 p-4 shadow-sm transition-shadow duration-300 hover:shadow-lift sm:p-5 ${
                  accent === "primary" ? "hover:border-primary/50" : "hover:border-navy/40"
                }`}
              >
                <div
                  aria-hidden
                  className={`absolute inset-x-0 top-0 h-1 transition-all duration-300 ${
                    accent === "primary" ? "bg-accent-green" : "bg-accent-navy"
                  }`}
                />

                <div className="relative z-10 flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex size-9 shrink-0 items-center justify-center rounded-xl border transition-all duration-300 group-hover:scale-110 group-hover:-rotate-6 ${
                      accent === "primary"
                        ? "border-primary/25 bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground"
                        : "border-navy/20 bg-navy/10 text-navy group-hover:bg-navy group-hover:text-navy-foreground"
                    }`}
                  >
                    <Icon className="size-4" aria-hidden />
                  </span>
                  <div className="flex items-center gap-1.5">
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.12em] ${
                        accent === "primary" ? "bg-primary/10 text-primary" : "bg-navy/10 text-navy"
                      }`}
                    >
                      {tag}
                    </span>
                    <span className="font-heading text-[11px] font-extrabold text-muted-foreground/60">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                </div>

                <div className="relative z-10 mt-3.5 flex flex-1 flex-col">
                  <h3 className="font-heading text-[15px] font-bold leading-snug text-navy sm:text-base">{title}</h3>
                  <div aria-hidden className="my-2 flex items-center gap-1.5">
                    <span
                      className={`h-[2.5px] w-7 shrink-0 rounded-full transition-all duration-300 group-hover:w-12 ${
                        accent === "primary" ? "bg-primary" : "bg-navy"
                      }`}
                    />
                    <span className="h-px flex-1 bg-border" />
                  </div>
                  <p className="text-xs leading-relaxed text-muted-foreground sm:text-[13px]">{description}</p>

                  {pills && (
                    <div className="mt-auto pt-2.5">
                      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Payment methods">
                        {pills.map((pill) => {
                          const active = selectedPayout === pill;
                          return (
                            <motion.button
                              key={pill}
                              type="button"
                              onClick={() => setSelectedPayout(pill)}
                              whileTap={reduce ? {} : { scale: 0.94 }}
                              className={`cursor-pointer rounded border px-2 py-0.5 text-[10px] font-bold tracking-wide transition-colors ${
                                active
                                  ? "border-primary bg-primary text-primary-foreground shadow-xs"
                                  : "border-primary/20 bg-primary/[0.06] text-navy hover:border-primary/50"
                              }`}
                            >
                              {pill}
                            </motion.button>
                          );
                        })}
                      </div>
                      <AnimatePresence mode="wait">
                        <motion.p
                          key={selectedPayout}
                          initial={reduce ? false : { opacity: 0, y: 4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={reduce ? { opacity: 0 } : { opacity: 0, y: -4 }}
                          transition={{ duration: 0.18 }}
                          className="mt-1.5 text-[10px] font-medium text-primary"
                        >
                          {selectedPayout}: {PAYOUT_DETAILS[selectedPayout]}
                        </motion.p>
                      </AnimatePresence>
                    </div>
                  )}

                  {showStatusBars && (
                    <div aria-hidden className="mt-auto flex items-center gap-1.5 pt-2.5">
                      {[1, 0.72, 0.4].map((opacity, barIdx) => (
                        <motion.span
                          key={barIdx}
                          initial={reduce ? { scaleX: 1 } : { scaleX: 0 }}
                          whileInView={{ scaleX: 1 }}
                          viewport={{ once: true, amount: 0.5 }}
                          transition={{ duration: 0.55, delay: 0.25 + barIdx * 0.14, ease }}
                          style={{ opacity }}
                          className="h-1 flex-1 origin-left rounded-full bg-primary"
                        />
                      ))}
                    </div>
                  )}
                </div>

                <Icon
                  aria-hidden
                  className={`pointer-events-none absolute -bottom-4 -right-4 size-20 opacity-[0.045] transition-transform duration-500 group-hover:scale-115 group-hover:-rotate-12 ${
                    accent === "primary" ? "text-primary" : "text-navy"
                  }`}
                />
              </motion.div>
            ),
          )}
        </div>

        <Reveal delay={0.08} className="mx-auto mt-6 max-w-4xl">
          <div className="flex items-start gap-3 rounded-xl border border-border/80 bg-white/85 px-4 py-3 text-xs leading-relaxed text-muted-foreground shadow-sm">
            <span className="mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-md bg-navy/10 text-navy">
              <Info className="size-3.5" aria-hidden />
            </span>
            <p>
              If you publicly promote this program on social media, in a group, or to an audience you must clearly
              disclose that you are paid for referrals. You may describe the program only in the terms used on this
              website. You may not state or imply guaranteed earnings, guaranteed matching, or guaranteed funding.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function WhatHappensNext() {
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const [hoveredStep, setHoveredStep] = useState<number | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 82%", "end 62%"],
  });
  const lineScaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28 });

  const steps = [
    {
      title: "You Refer Someone With Great Personal Credit",
      description: "Submit their contact information through our referral form",
      Icon: Send,
      isReward: false,
      actionLabel: "Go to referral form",
    },
    {
      title: "We Take Over",
      description: "We call, explain the Credit Partner opportunity, and walk them through it",
      Icon: PhoneCall,
      isReward: false,
      actionLabel: null,
    },
    {
      title: "You Get Paid $500",
      description: "Once your referral signs the agreement and gets matched to an entrepreneur",
      Icon: DollarSign,
      isReward: true,
      actionLabel: "Start earning $500",
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="what-happens-next"
      className="relative overflow-hidden bg-navy py-16 text-navy-foreground lg:py-20"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -left-24 -top-24 size-72 rounded-full bg-primary/20 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-24 -right-24 size-72 rounded-full bg-primary/20 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-3xl text-center">
          <Eyebrow className="text-primary-foreground/75">Simple 3-Step Flow</Eyebrow>
          <h2 className="mt-2 font-hero text-2xl font-extrabold uppercase tracking-tight sm:text-4xl">
            What Happens Next
          </h2>
        </Reveal>

        {/* Scroll-linked progress track across the 3 steps on desktop */}
        <div aria-hidden className="relative mx-auto mt-8 hidden max-w-3xl lg:block">
          <div className="h-1 w-full overflow-hidden rounded-full bg-white/15">
            <motion.div
              style={{ scaleX: reduce ? 1 : lineScaleX }}
              className="h-full w-full origin-left rounded-full bg-gradient-to-r from-primary/80 via-primary to-white"
            />
          </div>
        </div>

        <ol className="relative mt-10 grid gap-6 lg:mt-8 lg:grid-cols-3 lg:gap-8">
          {steps.map(({ title, description, Icon, isReward, actionLabel }, i) => (
            <motion.li
              key={title}
              onMouseEnter={() => setHoveredStep(i)}
              onMouseLeave={() => setHoveredStep(null)}
              initial={reduce ? { opacity: 1 } : { opacity: 0, y: 30, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, delay: i * 0.14, ease }}
              className="group relative flex"
            >
              <motion.div
                whileHover={reduce ? {} : { y: -6, scale: 1.015 }}
                transition={springSnappy}
                className={`relative flex w-full flex-col overflow-hidden rounded-2xl p-6 shadow-xl ${
                  isReward
                    ? "border-2 border-white/25 bg-primary text-primary-foreground shadow-cta"
                    : "border border-border bg-white text-foreground"
                }`}
              >
                <div
                  aria-hidden
                  className={`absolute inset-x-0 top-0 h-1.5 ${
                    isReward ? "bg-white/30" : i === 0 ? "bg-accent-green" : "bg-accent-navy"
                  }`}
                />

                <span
                  aria-hidden
                  className={`pointer-events-none absolute right-5 top-3 select-none font-hero text-6xl font-black leading-none transition-transform duration-300 group-hover:scale-110 ${
                    isReward ? "text-white/15" : "text-navy/[0.07]"
                  }`}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>

                <div className="relative z-10 flex items-center gap-3">
                  <span
                    className={`inline-flex size-11 shrink-0 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3 ${
                      isReward
                        ? "bg-white text-primary shadow-sm"
                        : i === 0
                          ? "bg-primary text-primary-foreground shadow-sm"
                          : "bg-navy text-navy-foreground shadow-sm"
                    }`}
                  >
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <span
                    className={`rounded-full px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.18em] ${
                      isReward
                        ? "bg-white/20 text-white"
                        : i === 0
                          ? "bg-primary/10 text-primary"
                          : "bg-navy/10 text-navy"
                    }`}
                  >
                    Step {i + 1}
                  </span>
                </div>

                <h3
                  className={`relative z-10 mt-5 font-heading text-lg font-bold leading-snug sm:text-xl ${
                    isReward ? "text-white" : "text-navy"
                  }`}
                >
                  {title}
                </h3>

                <div aria-hidden className="relative z-10 my-3 flex items-center gap-1.5">
                  <span
                    className={`h-[3px] w-8 shrink-0 rounded-full transition-all duration-300 group-hover:w-14 ${
                      isReward ? "bg-white/70" : i === 0 ? "bg-primary" : "bg-navy"
                    }`}
                  />
                  <span className={`h-px flex-1 ${isReward ? "bg-white/25" : "bg-border"}`} />
                </div>

                <p
                  className={`relative z-10 text-sm leading-relaxed ${
                    isReward ? "text-white/90" : "text-muted-foreground"
                  }`}
                >
                  {description}
                </p>

                {isReward ? (
                  <div className="relative z-10 mt-auto flex items-center justify-between gap-2 pt-5">
                    <span className="inline-flex items-center gap-1.5 rounded-lg bg-white/20 px-3 py-1.5 text-xs font-bold text-white ring-1 ring-white/30">
                      <CheckCircle2 className="size-3.5 text-white" aria-hidden />
                      Paid Upon Completed Match
                    </span>
                    <a
                      href="#join-referral"
                      className="inline-flex items-center gap-1 text-xs font-bold text-white underline-offset-4 hover:underline"
                    >
                      Refer
                      <ArrowRight className="size-3.5" aria-hidden />
                    </a>
                  </div>
                ) : actionLabel ? (
                  <div className="relative z-10 mt-auto pt-4">
                    <a
                      href="#join-referral"
                      className="inline-flex items-center gap-1 text-xs font-bold text-primary transition-colors hover:text-navy"
                    >
                      {actionLabel}
                      <ArrowRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-1" aria-hidden />
                    </a>
                  </div>
                ) : null}
              </motion.div>

              {i < steps.length - 1 && (
                <motion.span
                  aria-hidden
                  initial={reduce ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.6 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  animate={
                    !reduce && hoveredStep === i
                      ? { x: [0, 4, 0], scale: 1.1 }
                      : { x: 0, scale: 1 }
                  }
                  transition={{ duration: 0.45 }}
                  className="pointer-events-none absolute -right-5 top-1/2 z-20 hidden size-9 -translate-y-1/2 items-center justify-center rounded-full bg-white text-primary shadow-md ring-4 ring-navy lg:inline-flex"
                >
                  <ArrowRight className="size-4" />
                </motion.span>
              )}
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}

interface ReferralFormValues {
  yourFullName: string;
  yourEmail: string;
  yourPhone: string;
  referralFullName: string;
  referralEmail: string;
  referralPhone: string;
}

type FieldName = keyof ReferralFormValues;

interface SubmittedReferral extends ReferralFormValues {
  trackingId: string;
}

const initialFormValues: ReferralFormValues = {
  yourFullName: "",
  yourEmail: "",
  yourPhone: "",
  referralFullName: "",
  referralEmail: "",
  referralPhone: "",
};

function validateField(field: FieldName, value: string, all: ReferralFormValues): string | null {
  const trimmed = value.trim();
  if (!trimmed) return "This field is required.";

  if (field === "yourFullName" || field === "referralFullName") {
    if (trimmed.length < 2) return "Please enter a full name.";
  }

  if (field === "yourEmail" || field === "referralEmail") {
    if (!EMAIL_REGEX.test(trimmed)) return "Enter a valid email address.";
    if (
      field === "referralEmail" &&
      all.yourEmail.trim() &&
      trimmed.toLowerCase() === all.yourEmail.trim().toLowerCase()
    ) {
      return "Must be different from your email.";
    }
  }

  if (field === "yourPhone" || field === "referralPhone") {
    if (!isValidPhone(trimmed)) return "Enter a 10-digit phone number.";
    if (
      field === "referralPhone" &&
      all.yourPhone.trim() &&
      trimmed.replace(/\D/g, "") === all.yourPhone.replace(/\D/g, "")
    ) {
      return "Must be different from your phone.";
    }
  }

  return null;
}

function generateTrackingId(): string {
  const num = Math.floor(1000 + Math.random() * 9000);
  return `CPP-REF-${num}`;
}

function ReferralFormSection() {
  const reduce = useReducedMotion();
  const [values, setValues] = useState<ReferralFormValues>(initialFormValues);
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState<SubmittedReferral | null>(null);
  const [sessionCount, setSessionCount] = useState(0);
  const [copiedId, setCopiedId] = useState(false);

  const fieldErrors = useMemo(() => {
    const errors: Partial<Record<FieldName, string>> = {};
    (Object.keys(values) as FieldName[]).forEach((key) => {
      const err = validateField(key, values[key], values);
      if (err) errors[key] = err;
    });
    return errors;
  }, [values]);

  const validFieldCount = useMemo(
    () => (Object.keys(values) as FieldName[]).filter((key) => !fieldErrors[key]).length,
    [values, fieldErrors],
  );

  const completionPct = Math.round((validFieldCount / 6) * 100);

  function updateField(field: FieldName, rawValue: string) {
    const nextValue = field === "yourPhone" || field === "referralPhone" ? formatUsPhone(rawValue) : rawValue;
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (formError) setFormError(null);
  }

  function handleBlur(field: FieldName) {
    setTouched((prev) => ({ ...prev, [field]: true }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const allTouched: Record<FieldName, boolean> = {
      yourFullName: true,
      yourEmail: true,
      yourPhone: true,
      referralFullName: true,
      referralEmail: true,
      referralPhone: true,
    };
    setTouched(allTouched);

    if (Object.keys(fieldErrors).length > 0) {
      setFormError("Please check the highlighted fields before submitting your referral.");
      return;
    }

    setFormError(null);
    setIsSubmitting(true);

    const payload: SubmittedReferral = {
      yourFullName: values.yourFullName.trim(),
      yourEmail: values.yourEmail.trim(),
      yourPhone: values.yourPhone.trim(),
      referralFullName: values.referralFullName.trim(),
      referralEmail: values.referralEmail.trim(),
      referralPhone: values.referralPhone.trim(),
      trackingId: generateTrackingId(),
    };

    window.setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(payload);
      setSessionCount((c) => c + 1);
      setCopiedId(false);
    }, reduce ? 0 : 450);
  }

  function handleSubmitAnother(keepReferrerInfo: boolean) {
    setSubmitted(null);
    setFormError(null);
    setTouched({});
    setCopiedId(false);
    setValues((prev) =>
      keepReferrerInfo
        ? {
            ...initialFormValues,
            yourFullName: prev.yourFullName,
            yourEmail: prev.yourEmail,
            yourPhone: prev.yourPhone,
          }
        : initialFormValues,
    );
  }

  async function handleCopyTrackingId() {
    if (!submitted) return;
    try {
      await navigator.clipboard.writeText(submitted.trackingId);
      setCopiedId(true);
      window.setTimeout(() => setCopiedId(false), 2000);
    } catch {
      setCopiedId(false);
    }
  }

  function getInputClasses(field: FieldName) {
    const hasError = Boolean(touched[field] && fieldErrors[field]);
    const isValid = Boolean(values[field].trim() && !fieldErrors[field]);
    return `mt-1 block w-full rounded-lg border bg-white px-3 py-2 pr-8 text-xs text-foreground shadow-xs transition-all placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 sm:text-sm ${
      hasError
        ? "border-destructive focus:border-destructive focus:ring-destructive/20"
        : isValid
          ? "border-primary/60 focus:border-primary focus:ring-primary/20"
          : "border-input focus:border-primary focus:ring-primary/20"
    }`;
  }

  function renderFieldStatus(field: FieldName) {
    const isValid = Boolean(values[field].trim() && !fieldErrors[field]);
    if (!isValid) return null;
    return (
      <motion.span
        initial={reduce ? false : { scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={springSnappy}
        aria-hidden
        className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-primary"
      >
        <Check className="size-3.5" />
      </motion.span>
    );
  }

  function renderFieldError(field: FieldName, id: string) {
    const message = touched[field] ? fieldErrors[field] : null;
    return (
      <AnimatePresence initial={false}>
        {message && (
          <motion.p
            id={id}
            role="alert"
            initial={reduce ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: 0.18 }}
            className="mt-1 overflow-hidden text-[11px] font-medium text-destructive"
          >
            {message}
          </motion.p>
        )}
      </AnimatePresence>
    );
  }

  return (
    <section
      id="join-referral"
      className="relative overflow-hidden bg-gradient-to-b from-muted/50 via-white to-white py-12 lg:py-16"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -left-24 top-10 size-56 rounded-full border border-primary/10 bg-primary/[0.025]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-24 -right-24 size-64 rounded-full border border-primary/10 bg-primary/[0.025]"
      />

      <div className="relative z-10 mx-auto max-w-xl px-4 sm:px-6">
        <Reveal>
          <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-lift">
            {/* Live animated completion bar */}
            <div className="h-1.5 w-full bg-muted">
              <motion.div
                className="h-full bg-accent-green"
                initial={{ width: "0%" }}
                animate={{ width: `${submitted ? 100 : completionPct}%` }}
                transition={{ duration: 0.35, ease }}
              />
            </div>

            <div className="p-5 sm:p-7">
              <div className="text-center">
                <Eyebrow>Referral Submission</Eyebrow>
                <h2 className="mt-1.5 font-hero text-xl font-extrabold uppercase tracking-tight text-navy sm:text-2xl">
                  Join &amp; Start Earning
                </h2>
                <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
                  Earn $500 for Every Qualified Credit Partner You Refer
                </p>

                {!submitted && (
                  <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-border bg-muted/60 px-3 py-1 text-[11px] font-semibold text-navy">
                    <span
                      className={`size-2 rounded-full transition-colors ${
                        validFieldCount === 6 ? "bg-primary" : "bg-navy/40"
                      }`}
                    />
                    <span>
                      {validFieldCount === 6
                        ? "Ready to submit"
                        : `${validFieldCount} of 6 fields completed`}
                    </span>
                  </div>
                )}
              </div>

              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="submitted"
                    initial={reduce ? false : { opacity: 0, scale: 0.96, y: 12 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: -10 }}
                    transition={{ duration: 0.35, ease }}
                    className="mt-5 rounded-xl border border-primary/30 bg-primary/[0.04] p-5 text-center sm:p-6"
                  >
                    <motion.span
                      initial={reduce ? false : { scale: 0, rotate: -90 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ type: "spring", stiffness: 280, damping: 18 }}
                      className="mx-auto inline-flex size-12 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-cta"
                    >
                      <CheckCircle2 className="size-6" aria-hidden />
                    </motion.span>

                    <h3 className="mt-3 font-heading text-lg font-bold text-navy">Referral Submitted</h3>
                    <p className="mx-auto mt-1.5 max-w-md text-xs leading-relaxed text-muted-foreground sm:text-sm">
                      Thank you, <span className="font-semibold text-foreground">{submitted.yourFullName}</span>. We
                      have received your referral for{" "}
                      <span className="font-semibold text-foreground">{submitted.referralFullName}</span> (
                      {submitted.referralEmail}). Our team will reach out and guide them through the Credit Partner
                      opportunity.
                    </p>

                    <div className="mx-auto mt-4 flex max-w-xs items-center justify-between rounded-lg border border-border bg-white px-3 py-2 text-xs shadow-xs">
                      <span className="text-left">
                        <span className="block text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                          Reference ID
                        </span>
                        <span className="font-mono font-bold text-navy">{submitted.trackingId}</span>
                      </span>
                      <button
                        type="button"
                        onClick={handleCopyTrackingId}
                        className="inline-flex cursor-pointer items-center gap-1 rounded-md bg-primary/10 px-2.5 py-1 text-[11px] font-bold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
                      >
                        {copiedId ? (
                          <>
                            <Check className="size-3" aria-hidden /> Copied
                          </>
                        ) : (
                          <>
                            <Copy className="size-3" aria-hidden /> Copy
                          </>
                        )}
                      </button>
                    </div>

                    {sessionCount > 0 && (
                      <p className="mt-3 text-[11px] font-medium text-navy/75">
                        Referrals submitted this session: <span className="font-bold text-primary">{sessionCount}</span>
                      </p>
                    )}

                    <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => handleSubmitAnother(true)}
                        className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg bg-primary px-5 py-2.5 font-heading text-xs font-bold uppercase tracking-wider text-primary-foreground shadow-cta transition-all hover:-translate-y-0.5 hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                      >
                        Submit Another Referral
                        <ArrowRight className="size-3.5" aria-hidden />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleSubmitAnother(false)}
                        className="cursor-pointer rounded-lg px-3 py-2 text-xs font-semibold text-muted-foreground transition-colors hover:text-navy"
                      >
                        Clear all fields
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={reduce ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="mt-5 space-y-4"
                    noValidate
                  >
                    <AnimatePresence>
                      {formError && (
                        <motion.p
                          role="alert"
                          initial={reduce ? false : { opacity: 0, y: -6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={reduce ? { opacity: 0 } : { opacity: 0, y: -6 }}
                          className="rounded-lg border border-destructive/30 bg-destructive/10 px-3.5 py-2.5 text-xs font-medium text-destructive"
                        >
                          {formError}
                        </motion.p>
                      )}
                    </AnimatePresence>

                    <fieldset className="space-y-3">
                      <legend className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-primary">
                        <ShieldCheck className="size-3.5" aria-hidden />
                        Your Contact Information
                      </legend>

                      <div>
                        <label htmlFor="your-full-name" className="block text-[11px] font-semibold text-navy">
                          Your Full Name<span className="text-primary">*</span>
                        </label>
                        <div className="relative">
                          <input
                            id="your-full-name"
                            name="yourFullName"
                            type="text"
                            required
                            autoComplete="name"
                            aria-invalid={Boolean(touched.yourFullName && fieldErrors.yourFullName)}
                            aria-describedby="your-full-name-error"
                            value={values.yourFullName}
                            onChange={(e) => updateField("yourFullName", e.target.value)}
                            onBlur={() => handleBlur("yourFullName")}
                            placeholder="Jane Doe"
                            className={getInputClasses("yourFullName")}
                          />
                          {renderFieldStatus("yourFullName")}
                        </div>
                        {renderFieldError("yourFullName", "your-full-name-error")}
                      </div>

                      <div className="grid gap-3 sm:grid-cols-2">
                        <div>
                          <label htmlFor="your-email" className="block text-[11px] font-semibold text-navy">
                            Your Email<span className="text-primary">*</span>
                          </label>
                          <div className="relative">
                            <input
                              id="your-email"
                              name="yourEmail"
                              type="email"
                              required
                              autoComplete="email"
                              aria-invalid={Boolean(touched.yourEmail && fieldErrors.yourEmail)}
                              aria-describedby="your-email-error"
                              value={values.yourEmail}
                              onChange={(e) => updateField("yourEmail", e.target.value)}
                              onBlur={() => handleBlur("yourEmail")}
                              placeholder="you@example.com"
                              className={getInputClasses("yourEmail")}
                            />
                            {renderFieldStatus("yourEmail")}
                          </div>
                          {renderFieldError("yourEmail", "your-email-error")}
                        </div>

                        <div>
                          <label htmlFor="your-phone" className="block text-[11px] font-semibold text-navy">
                            Your Phone<span className="text-primary">*</span>
                          </label>
                          <div className="relative">
                            <input
                              id="your-phone"
                              name="yourPhone"
                              type="tel"
                              required
                              autoComplete="tel"
                              aria-invalid={Boolean(touched.yourPhone && fieldErrors.yourPhone)}
                              aria-describedby="your-phone-error"
                              value={values.yourPhone}
                              onChange={(e) => updateField("yourPhone", e.target.value)}
                              onBlur={() => handleBlur("yourPhone")}
                              placeholder="(555) 123-4567"
                              className={getInputClasses("yourPhone")}
                            />
                            {renderFieldStatus("yourPhone")}
                          </div>
                          {renderFieldError("yourPhone", "your-phone-error")}
                        </div>
                      </div>
                    </fieldset>

                    <div aria-hidden className="h-px w-full bg-border" />

                    <fieldset className="space-y-3">
                      <legend className="flex items-center gap-1.5 font-heading text-xs font-bold uppercase tracking-[0.12em] text-navy">
                        <Users className="size-3.5 text-primary" aria-hidden />
                        Referral Information
                      </legend>

                      <div>
                        <label htmlFor="referral-full-name" className="block text-[11px] font-semibold text-navy">
                          Referral Full Name<span className="text-primary">*</span>
                        </label>
                        <div className="relative">
                          <input
                            id="referral-full-name"
                            name="referralFullName"
                            type="text"
                            required
                            aria-invalid={Boolean(touched.referralFullName && fieldErrors.referralFullName)}
                            aria-describedby="referral-full-name-error"
                            value={values.referralFullName}
                            onChange={(e) => updateField("referralFullName", e.target.value)}
                            onBlur={() => handleBlur("referralFullName")}
                            placeholder="John Smith"
                            className={getInputClasses("referralFullName")}
                          />
                          {renderFieldStatus("referralFullName")}
                        </div>
                        {renderFieldError("referralFullName", "referral-full-name-error")}
                      </div>

                      <div className="grid gap-3 sm:grid-cols-2">
                        <div>
                          <label htmlFor="referral-email" className="block text-[11px] font-semibold text-navy">
                            Referral Email<span className="text-primary">*</span>
                          </label>
                          <div className="relative">
                            <input
                              id="referral-email"
                              name="referralEmail"
                              type="email"
                              required
                              aria-invalid={Boolean(touched.referralEmail && fieldErrors.referralEmail)}
                              aria-describedby="referral-email-error"
                              value={values.referralEmail}
                              onChange={(e) => updateField("referralEmail", e.target.value)}
                              onBlur={() => handleBlur("referralEmail")}
                              placeholder="referral@example.com"
                              className={getInputClasses("referralEmail")}
                            />
                            {renderFieldStatus("referralEmail")}
                          </div>
                          {renderFieldError("referralEmail", "referral-email-error")}
                        </div>

                        <div>
                          <label htmlFor="referral-phone" className="block text-[11px] font-semibold text-navy">
                            Referral Phone<span className="text-primary">*</span>
                          </label>
                          <div className="relative">
                            <input
                              id="referral-phone"
                              name="referralPhone"
                              type="tel"
                              required
                              aria-invalid={Boolean(touched.referralPhone && fieldErrors.referralPhone)}
                              aria-describedby="referral-phone-error"
                              value={values.referralPhone}
                              onChange={(e) => updateField("referralPhone", e.target.value)}
                              onBlur={() => handleBlur("referralPhone")}
                              placeholder="(555) 987-6543"
                              className={getInputClasses("referralPhone")}
                            />
                            {renderFieldStatus("referralPhone")}
                          </div>
                          {renderFieldError("referralPhone", "referral-phone-error")}
                        </div>
                      </div>
                    </fieldset>

                    <p className="text-center text-[11px] leading-relaxed text-muted-foreground">
                      Referral eligibility and payment are based on qualified matches. All referrals must meet approval
                      criteria.
                    </p>

                    <motion.button
                      type="submit"
                      disabled={isSubmitting}
                      whileHover={reduce || isSubmitting ? {} : { y: -2 }}
                      whileTap={reduce || isSubmitting ? {} : { scale: 0.985 }}
                      transition={springSnappy}
                      className="group inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-primary px-6 py-2.5 font-heading text-xs font-bold uppercase tracking-wider text-primary-foreground shadow-cta transition-colors hover:bg-primary/90 hover:shadow-cta-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-75 sm:py-3 sm:text-sm"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="size-4 animate-spin" aria-hidden />
                          Submitting Referral...
                        </>
                      ) : (
                        <>
                          Submit Referral
                          <ArrowRight
                            className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                            aria-hidden
                          />
                        </>
                      )}
                    </motion.button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function FloatingReferralCta({ visible }: { visible: boolean }) {
  const reduce = useReducedMotion();
  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          href="#join-referral"
          initial={reduce ? { opacity: 1 } : { opacity: 0, y: 24, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={reduce ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.9 }}
          whileHover={reduce ? {} : { y: -2, scale: 1.03 }}
          whileTap={reduce ? {} : { scale: 0.97 }}
          transition={springSnappy}
          className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2.5 font-heading text-xs font-bold uppercase tracking-wider text-primary-foreground shadow-cta-hover ring-2 ring-white/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          <Sparkles className="size-3.5" aria-hidden />
          Refer &amp; Earn $500
          <ArrowRight className="size-3.5" aria-hidden />
        </motion.a>
      )}
    </AnimatePresence>
  );
}

function ImportantDisclosure() {
  return (
    <section className="bg-slate-fade py-12 md:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="rounded-xl border-l-4 border-disclosure-border bg-disclosure p-6 text-sm leading-relaxed text-foreground">
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-disclosure-border">
              IMPORTANT DISCLOSURE
            </p>
            <p>
              Earnings and funding results are not guaranteed. Earnings vary and may be zero. Any earnings amounts shown
              are estimates based on the Credit Partner compensation structure and potential funding activity and are
              not promises of individual results. Matching, lender approval, funding amounts and timing are not
              guaranteed. Participation involves financial and credit risk. See our{" "}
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

function ReferralFooter() {
  return (
    <footer className="border-t border-border bg-muted">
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
              <Link to="/referral-program" className="font-semibold text-primary transition-colors hover:text-primary">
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
