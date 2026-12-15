import { createFileRoute, Link } from "@tanstack/react-router";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  type Variants,
} from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  Clock,
  Copy,
  Headphones,
  HelpCircle,
  Mail,
  MapPin,
  MessageCircle,
  Minus,
  Navigation,
  Phone,
  Plus,
  Search,
  X,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { LOGO_URL, Reveal } from "@/components/landing/shared";

const SITE = "https://creditpartnerpro.com";
const PAGE_TITLE = "Support | Credit Partner Pro";
const PAGE_DESCRIPTION =
  "We're here to help. Contact the Credit Partner Pro support team by phone, email, or WhatsApp, or explore frequently asked questions about the Credit Partner Program.";
const SOCIAL_IMAGE = `${SITE}/images/og-credit-partner-pro.png`;

export const Route = createFileRoute("/support")({
  head: () => ({
    meta: [
      { title: PAGE_TITLE },
      { name: "description", content: PAGE_DESCRIPTION },
      { property: "og:title", content: PAGE_TITLE },
      { property: "og:description", content: PAGE_DESCRIPTION },
      { property: "og:url", content: `${SITE}/support/` },
      { property: "og:type", content: "website" },
      { property: "og:image", content: SOCIAL_IMAGE },
      { property: "og:image:secure_url", content: SOCIAL_IMAGE },
      { property: "og:image:type", content: "image/png" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Credit Partner Pro — Support" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: PAGE_TITLE },
      { name: "twitter:description", content: PAGE_DESCRIPTION },
      { name: "twitter:image", content: SOCIAL_IMAGE },
      { name: "twitter:image:alt", content: "Credit Partner Pro — Support" },
    ],
    links: [{ rel: "canonical", href: `${SITE}/support/` }],
  }),
  component: SupportPage,
});

const ease = [0.22, 1, 0.36, 1] as const;
const springSnappy = { type: "spring", stiffness: 380, damping: 28 } as const;

function useSupportHoursStatus() {
  const [isOpen, setIsOpen] = useState<boolean | null>(null);

  useEffect(() => {
    try {
      const now = new Date();
      const formatter = new Intl.DateTimeFormat("en-US", {
        timeZone: "America/New_York",
        weekday: "short",
        hour: "numeric",
        hour12: false,
      });
      const parts = formatter.formatToParts(now);
      const weekday = parts.find((p) => p.type === "weekday")?.value ?? "";
      const hour = Number(parts.find((p) => p.type === "hour")?.value ?? -1);
      const isWeekday = ["Mon", "Tue", "Wed", "Thu", "Fri"].includes(weekday);
      setIsOpen(isWeekday && hour >= 9 && hour < 17);
    } catch {
      setIsOpen(null);
    }
  }, []);

  return isOpen;
}

function SupportPage() {
  const [activeSection, setActiveSection] = useState<string>("top");

  useEffect(() => {
    const ids = ["top", "contact", "faq", "book-call"];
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
      <SupportNav activeSection={activeSection} />
      <main>
        <SupportHero />
        <ContactMethodsSection />
        <FaqSection />
        <StillHaveQuestionsCta />
        <ImportantDisclosure />
      </main>
      <SupportFooter />
    </div>
  );
}

function SupportNav({ activeSection }: { activeSection: string }) {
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
    { id: "contact", label: "Contact Team" },
    { id: "faq", label: "FAQs" },
    { id: "book-call", label: "Book Call" },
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
            aria-label="Support page sections"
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
                      {...(reduce ? {} : { layoutId: "support-active-nav" })}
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

function SupportHero() {
  const reduce = useReducedMotion();
  const isOpen = useSupportHoursStatus();

  const container: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } };
  const item: Variants = reduce
    ? { hidden: { opacity: 1 }, show: { opacity: 1 } }
    : { hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0, transition: { duration: 0.45, ease } } };

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b-4 border-primary bg-navy pt-32 pb-10 text-white md:pt-[130px] md:pb-12 lg:pt-[136px] lg:pb-14"
    >
      {/* Flat architectural grid & geometric rings (zero blur, zero gradients) */}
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
              <Headphones className="size-3.5" aria-hidden />
              Credit Partner Support
            </span>
          </motion.div>

          <motion.h1
            variants={item}
            className="mt-3.5 font-hero text-3xl font-extrabold uppercase leading-[1.06] tracking-tight text-white sm:text-4xl lg:text-[2.75rem]"
          >
            We&apos;re Here to{" "}
            <span className="inline-block border-b-4 border-primary pb-0.5 text-white">Help</span>
          </motion.h1>

          <motion.p variants={item} className="mt-3.5 max-w-xl text-sm leading-relaxed text-white/85 sm:text-base">
            Our team is here to answer your questions about the program
          </motion.p>

          <motion.div variants={item} className="mt-5 flex flex-wrap items-center gap-3">
            <motion.a
              href="#contact"
              whileHover={reduce ? {} : { y: -2 }}
              whileTap={reduce ? {} : { scale: 0.98 }}
              transition={springSnappy}
              className="group inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-5 py-2.5 font-heading text-xs font-extrabold uppercase tracking-wider text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:text-sm"
            >
              Contact Support
              <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden />
            </motion.a>
            <a
              href="#faq"
              className="inline-flex items-center justify-center rounded-lg border-2 border-white/30 px-4 py-2 font-heading text-xs font-bold uppercase tracking-wider text-white transition-colors hover:border-white hover:bg-white hover:text-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:text-sm"
            >
              Browse FAQs
            </a>
          </motion.div>
        </div>

        {/* Neo-Flat Support Status & Quick Channels Card */}
        <motion.div variants={item} className="relative lg:pl-2">
          <div aria-hidden className="absolute inset-0 translate-x-2 translate-y-2 rounded-2xl bg-primary" />

          <div className="relative overflow-hidden rounded-2xl border-2 border-navy bg-white text-navy">
            <div className="flex items-center justify-between border-b-2 border-navy/10 bg-primary px-4 py-2.5 text-primary-foreground">
              <span className="flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[0.16em]">
                <Clock className="size-3.5" aria-hidden />
                Support Hours
              </span>
              <span className="inline-flex items-center gap-1.5 rounded bg-navy px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-white">
                <span
                  aria-hidden
                  className={`size-1.5 rounded-full ${isOpen === false ? "bg-amber-400" : "bg-emerald-400"}`}
                />
                {isOpen === null ? "Mon–Fri ET" : isOpen ? "Available Now" : "Opens 9am ET"}
              </span>
            </div>

            <div className="p-4 sm:p-5">
              <p className="font-heading text-lg font-black tracking-tight text-navy sm:text-xl">
                9am to 5pm ET, Mon to Fri
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                Direct access to our credit partnership specialists across three channels.
              </p>

              <div className="mt-3.5 space-y-2">
                <a
                  href="tel:+17203102748"
                  className="flex items-center justify-between rounded-lg border-2 border-border bg-muted/50 px-3 py-2 text-xs font-bold text-navy transition-colors hover:border-primary hover:bg-primary/[0.06]"
                >
                  <span className="inline-flex items-center gap-2">
                    <Phone className="size-3.5 text-primary" aria-hidden />
                    (720) 310-2748
                  </span>
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-primary">Call</span>
                </a>
                <a
                  href="mailto:Support@CreditPartnerPro.com"
                  className="flex items-center justify-between rounded-lg border-2 border-border bg-muted/50 px-3 py-2 text-xs font-bold text-navy transition-colors hover:border-navy hover:bg-navy/[0.05]"
                >
                  <span className="inline-flex items-center gap-2 truncate">
                    <Mail className="size-3.5 shrink-0 text-navy" aria-hidden />
                    <span className="truncate">Support@CreditPartnerPro.com</span>
                  </span>
                  <span className="ml-2 shrink-0 text-[10px] font-extrabold uppercase tracking-wider text-navy">
                    Email
                  </span>
                </a>
                <a
                  href="https://wa.me/17205980685"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-lg border-2 border-border bg-muted/50 px-3 py-2 text-xs font-bold text-navy transition-colors hover:border-primary hover:bg-primary/[0.06]"
                >
                  <span className="inline-flex items-center gap-2">
                    <MessageCircle className="size-3.5 text-primary" aria-hidden />
                    (720) 598-0685
                  </span>
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-primary">WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}

function ContactMethodsSection() {
  const reduce = useReducedMotion();
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const channels = [
    {
      id: "phone",
      title: "Phone Support",
      description: "Speak directly with our credit partnership specialists",
      ctaLabel: "Call (720) 310-2748",
      href: "tel:+17203102748",
      copyValue: "(720) 310-2748",
      hours: "9am to 5pm ET, Mon to Fri.",
      tag: "Voice",
      accent: "navy" as const,
      external: false,
      Icon: Phone,
    },
    {
      id: "email",
      title: "Email Support",
      description: "Send us your questions and get detailed responses",
      ctaLabel: "Support@CreditPartnerPro.com",
      href: "mailto:Support@CreditPartnerPro.com",
      copyValue: "Support@CreditPartnerPro.com",
      hours: "9am to 5pm ET, Mon to Fri.",
      tag: "Email",
      accent: "primary" as const,
      external: false,
      Icon: Mail,
    },
    {
      id: "whatsapp",
      title: "WhatsApp Chat",
      description: "Get instant answers to your partnership questions",
      ctaLabel: "Chat on (720) 598-0685",
      href: "https://wa.me/17205980685",
      copyValue: "(720) 598-0685",
      hours: "9am to 5pm ET, Mon to Fri.",
      tag: "Instant Chat",
      accent: "primary" as const,
      external: true,
      Icon: MessageCircle,
    },
  ];

  async function handleCopy(id: string, value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 2000);
    } catch {
      setCopiedId(null);
    }
  }

  return (
    <section id="contact" className="bg-muted py-12 lg:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-md bg-primary/12 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
            Direct Channels
          </span>
          <h2 className="mt-2.5 font-hero text-2xl font-extrabold uppercase tracking-tight text-navy sm:text-3xl">
            Contact Our Support Team
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground sm:text-base">
            Choose the support method that works best for you. Our team is ready to help you succeed.
          </p>
        </Reveal>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {channels.map(({ id, title, description, ctaLabel, href, copyValue, hours, tag, accent, external, Icon }, i) => {
            const isPrimary = accent === "primary";
            const isCopied = copiedId === id;
            const initialOffset = reduce
              ? { opacity: 1, x: 0, y: 0 }
              : i === 0
                ? { opacity: 0, x: -20, y: 10 }
                : i === 2
                  ? { opacity: 0, x: 20, y: 10 }
                  : { opacity: 0, x: 0, y: 20 };

            return (
              <motion.div
                key={id}
                initial={initialOffset}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                whileHover={reduce ? {} : { y: -4 }}
                transition={{ duration: 0.45, delay: i * 0.08, ease }}
                className={`group relative flex h-full flex-col overflow-hidden rounded-xl border-2 bg-white p-5 transition-colors duration-200 ${
                  isPrimary ? "border-border hover:border-primary" : "border-border hover:border-navy"
                }`}
              >
                <div aria-hidden className={`absolute inset-x-0 top-0 h-1.5 ${isPrimary ? "bg-primary" : "bg-navy"}`} />

                <div className="flex items-center justify-between gap-2 pt-1">
                  <span
                    className={`inline-flex size-11 shrink-0 items-center justify-center rounded-lg transition-transform duration-200 group-hover:scale-105 ${
                      isPrimary ? "bg-primary text-primary-foreground" : "bg-navy text-navy-foreground"
                    }`}
                  >
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <div className="flex items-center gap-1.5">
                    <span
                      className={`rounded px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.12em] ${
                        isPrimary ? "bg-primary/12 text-primary" : "bg-navy/10 text-navy"
                      }`}
                    >
                      {tag}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopy(id, copyValue)}
                      aria-label={`Copy ${title} contact`}
                      className="inline-flex size-7 cursor-pointer items-center justify-center rounded border border-border bg-muted/60 text-navy/70 transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground"
                    >
                      {isCopied ? <Check className="size-3.5" aria-hidden /> : <Copy className="size-3.5" aria-hidden />}
                    </button>
                  </div>
                </div>

                <h3 className="mt-4 font-heading text-lg font-bold text-navy">{title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground sm:text-[13px]">{description}</p>

                <div className="mt-auto pt-4">
                  <a
                    href={href}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className={`inline-flex w-full items-center justify-center gap-1.5 rounded-lg px-3.5 py-2.5 text-center font-heading text-xs font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${
                      isPrimary
                        ? "bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground"
                        : "bg-navy/10 text-navy hover:bg-navy hover:text-navy-foreground"
                    }`}
                  >
                    <span className="truncate">{ctaLabel}</span>
                  </a>

                  <p className="mt-2.5 flex items-center justify-center gap-1.5 text-[11px] font-medium text-muted-foreground">
                    <Clock className="size-3 shrink-0 text-primary" aria-hidden />
                    <span>{hours}</span>
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: string;
  linkTo?: "/how-we-estimate-potential-earnings";
  linkLabel?: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    id: "credit-score",
    question: "What credit score do I need to qualify?",
    answer:
      "You need a minimum credit score of 680 to qualify for the Credit Partner Program. A stronger credit profile may expand the range of opportunities available, but eligibility and matching are not guaranteed.",
    category: "Eligibility",
  },
  {
    id: "monthly-earnings",
    question: "How much can I expect to earn monthly?",
    answer:
      "The $2,500–$6,000 monthly earnings range displayed on this website is an estimate based on our Credit Partner compensation structure and potential funding activity. Actual earnings vary substantially and may be less than $2,500, more than $6,000, or zero during any particular month. Earnings and funding results are not guaranteed.",
    category: "Earnings",
    linkTo: "/how-we-estimate-potential-earnings",
    linkLabel: "Read our Earnings Estimate Disclosure",
  },
  {
    id: "upfront-cost",
    question: "Is there any upfront cost to join?",
    answer:
      "No. There is zero upfront cash investment and $0 in startup costs or charges required to join the Credit Partner Program.",
    category: "Costs",
  },
  {
    id: "time-required",
    question: "How much time does participation require?",
    answer:
      "Participation is flexible and requires approximately 1–2 hours per week. Credit Partners do not manage day-to-day business operations, make operational decisions, or engage in sales or cold calling.",
    category: "Time",
  },
  {
    id: "entrepreneurs-vetted",
    question: "How are entrepreneurs vetted?",
    answer:
      "Entrepreneurs are reviewed for program eligibility prior to being matched. Before moving forward, candidates also meet with a matched entrepreneur during a Zoom Match Meeting and review the written partnership terms.",
    category: "Process",
  },
  {
    id: "legal-protection",
    question: "What kind of legal protection do I have?",
    answer:
      "Every partnership is structured around 9 Levels of Protection, including written partnership agreements, full financial indemnification for covered losses, a security interest over designated company assets, the right to terminate with 30 days’ written notice, limited liability, private binding arbitration, an optional financial reserve account, protection against unauthorized credit use, confidentiality provisions, and federal FCRA rights.",
    category: "Protection",
  },
  {
    id: "compensation",
    question: "How are Credit Partners compensated?",
    answer:
      "Qualified Credit Partners may earn monthly semi-passive compensation according to written partnership terms, based on the Credit Partner compensation structure and successfully funded transactions. Matching, lender approval, funding amounts, timing, and earnings are not guaranteed.",
    category: "Earnings",
  },
];

function FaqSection() {
  const reduce = useReducedMotion();
  const [openIds, setOpenIds] = useState<string[]>(["credit-score"]);
  const [query, setQuery] = useState("");

  const filteredFaqs = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return FAQ_ITEMS;
    return FAQ_ITEMS.filter(
      (item) =>
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q),
    );
  }, [query]);

  function toggleItem(id: string) {
    setOpenIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  }

  const allExpanded = filteredFaqs.length > 0 && filteredFaqs.every((item) => openIds.includes(item.id));

  function toggleAll() {
    if (allExpanded) {
      setOpenIds([]);
    } else {
      setOpenIds(filteredFaqs.map((item) => item.id));
    }
  }

  return (
    <section id="faq" className="border-t-2 border-border bg-white py-12 lg:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-md bg-navy/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-navy">
            <HelpCircle className="size-3.5 text-primary" aria-hidden />
            Knowledge Base
          </span>
          <h2 className="mt-2.5 font-hero text-2xl font-extrabold uppercase tracking-tight text-navy sm:text-3xl">
            Frequently Asked Questions
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
            Find quick answers to common questions about our credit partnership program.
          </p>
        </Reveal>

        {/* Flat interactive FAQ filter & expand controls */}
        <div className="mt-7 flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter questions (e.g. 680, earnings, legal, time)..."
              aria-label="Filter frequently asked questions"
              className="w-full rounded-lg border-2 border-border bg-muted/40 py-2 pl-9 pr-9 text-xs text-foreground transition-colors placeholder:text-muted-foreground/70 focus:border-primary focus:bg-white focus:outline-none sm:text-sm"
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

          <button
            type="button"
            onClick={toggleAll}
            className="shrink-0 cursor-pointer rounded-lg border-2 border-border bg-white px-3.5 py-2 font-heading text-xs font-bold uppercase tracking-wider text-navy transition-colors hover:border-navy hover:bg-navy hover:text-white"
          >
            {allExpanded ? "Collapse All" : "Expand All"}
          </button>
        </div>

        <div className="mt-5 space-y-2.5">
          {filteredFaqs.length === 0 ? (
            <div className="rounded-xl border-2 border-border bg-muted/40 p-6 text-center">
              <p className="text-sm font-semibold text-navy">No matching questions found for &ldquo;{query}&rdquo;.</p>
              <button
                type="button"
                onClick={() => setQuery("")}
                className="mt-2 cursor-pointer text-xs font-bold text-primary underline underline-offset-4 hover:text-navy"
              >
                Show all questions
              </button>
            </div>
          ) : (
            filteredFaqs.map((item, i) => {
              const isOpen = openIds.includes(item.id);
              const panelId = `faq-panel-${item.id}`;
              const buttonId = `faq-btn-${item.id}`;

              return (
                <motion.div
                  key={item.id}
                  initial={reduce ? { opacity: 1 } : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: i * 0.04, ease }}
                  className={`overflow-hidden rounded-xl border-2 transition-colors duration-200 ${
                    isOpen ? "border-primary bg-white" : "border-border bg-white hover:border-navy/40"
                  }`}
                >
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleItem(item.id)}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 px-4 py-3.5 text-left sm:px-5 sm:py-4"
                    >
                      <span className="flex items-center gap-3">
                        <span
                          className={`inline-flex size-7 shrink-0 items-center justify-center rounded-md transition-colors duration-200 ${
                            isOpen ? "bg-primary text-primary-foreground" : "bg-muted text-navy"
                          }`}
                        >
                          {isOpen ? <Minus className="size-4" aria-hidden /> : <Plus className="size-4" aria-hidden />}
                        </span>
                        <span className="font-heading text-sm font-bold leading-snug text-navy sm:text-[15px]">
                          {item.question}
                        </span>
                      </span>
                      <span
                        className={`hidden shrink-0 rounded px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.12em] sm:inline-block ${
                          isOpen ? "bg-primary/12 text-primary" : "bg-muted text-muted-foreground"
                        }`}
                      >
                        {item.category}
                      </span>
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        initial={reduce ? false : { height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.24, ease }}
                        className="overflow-hidden"
                      >
                        <div className="border-t-2 border-muted bg-muted/30 px-4 py-3.5 pl-14 text-xs leading-relaxed text-foreground/85 sm:px-5 sm:py-4 sm:pl-[3.75rem] sm:text-sm">
                          <p>{item.answer}</p>
                          {item.linkTo && item.linkLabel && (
                            <Link
                              to={item.linkTo}
                              className="mt-2.5 inline-flex items-center gap-1 text-xs font-bold text-primary underline underline-offset-4 hover:text-navy"
                            >
                              {item.linkLabel}
                              <ArrowRight className="size-3.5" aria-hidden />
                            </Link>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })
          )}
        </div>
      </div>
    </section>
  );
}

function StillHaveQuestionsCta() {
  const reduce = useReducedMotion();

  return (
    <section
      id="book-call"
      className="relative overflow-hidden border-y-4 border-navy bg-primary py-12 text-primary-foreground lg:py-14"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-12 -top-12 size-44 rounded-full border-2 border-white/15" />
        <div className="absolute -bottom-16 -right-12 size-56 rounded-full border-2 border-white/15" />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <Reveal>
          <span className="inline-flex items-center gap-1.5 rounded-md bg-navy px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.18em] text-white">
            <Calendar className="size-3.5" aria-hidden />
            Talk With an Advisor
          </span>
          <h2 className="mt-3 font-hero text-2xl font-extrabold uppercase tracking-tight text-white sm:text-3xl">
            Still Have Questions?
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-white/90 sm:text-base">
            Our credit partnership advisors are standing by to help you get started.
          </p>

          <div className="mt-6">
            <motion.div
              className="inline-block"
              whileHover={reduce ? {} : { y: -2 }}
              whileTap={reduce ? {} : { scale: 0.98 }}
              transition={springSnappy}
            >
              <Link
                to="/quick-credit-verification"
                className="group inline-flex items-center justify-center gap-2 rounded-lg border-2 border-white bg-white px-7 py-3 font-heading text-xs font-extrabold uppercase tracking-wider text-navy transition-colors hover:bg-navy hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:text-sm"
              >
                Book Welcome Call!
                <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden />
              </Link>
            </motion.div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function ImportantDisclosure() {
  return (
    <section className="bg-white py-10 md:py-12">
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

function SupportFooter() {
  return (
    <footer className="border-t-2 border-border bg-muted">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div>
          <img src={LOGO_URL} alt="Credit Partner Pro" className="h-12 w-auto object-contain" loading="lazy" />
          <p className="mt-4 text-left text-sm leading-relaxed text-muted-foreground">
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
              <Link to="/support" className="font-semibold text-primary transition-colors hover:text-primary">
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
