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
  ArrowUp,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  CreditCard,
  DollarSign,
  ExternalLink,
  FileCheck2,
  FileText,
  Handshake,
  HelpCircle,
  Loader2,
  Lock,
  Mail,
  MapPin,
  Navigation,
  Phone,
  RotateCcw,
  Shield,
  ShieldCheck,
  Star,
  Upload,
  UserCheck,
  Users,
  Video,
  X,
  Zap,
} from "lucide-react";
import {
  type ChangeEvent,
  type DragEvent,
  type FormEvent,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { LOGO_URL, Reveal, VideoFrame } from "@/components/landing/shared";

const SITE = "https://creditpartnerpro.com";
const IDIQ_URL = "https://www.identityiq.com/";
const PAGE_TITLE = "Quick Credit Verification | Credit Partner Pro";
const PAGE_DESCRIPTION =
  "Step 1 of the Credit Partner Signup Process: Upload proof of your 680+ credit score for a quick, private eligibility review in 1–2 business days. No upfront investment or obligation.";
const SOCIAL_IMAGE = `${SITE}/images/og-credit-partner-pro.png`;

export const Route = createFileRoute("/quick-credit-verification")({
  head: () => ({
    meta: [
      { title: PAGE_TITLE },
      { name: "description", content: PAGE_DESCRIPTION },
      { property: "og:title", content: PAGE_TITLE },
      { property: "og:description", content: PAGE_DESCRIPTION },
      { property: "og:url", content: `${SITE}/quick-credit-verification/` },
      { property: "og:type", content: "website" },
      { property: "og:image", content: SOCIAL_IMAGE },
      { property: "og:image:secure_url", content: SOCIAL_IMAGE },
      { property: "og:image:type", content: "image/png" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Credit Partner Pro — Quick Credit Verification" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: PAGE_TITLE },
      { name: "twitter:description", content: PAGE_DESCRIPTION },
      { name: "twitter:image", content: SOCIAL_IMAGE },
      { name: "twitter:image:alt", content: "Credit Partner Pro — Quick Credit Verification" },
    ],
    links: [{ rel: "canonical", href: `${SITE}/quick-credit-verification/` }],
  }),
  component: QuickCreditVerificationPage,
});

const ease = [0.22, 1, 0.36, 1] as const;
const springSnappy = { type: "spring", stiffness: 380, damping: 28 } as const;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function formatUsPhone(raw: string): string {
  const digits = raw.replace(/\D/g, "").slice(0, 10);
  if (digits.length <= 3) return digits;
  if (digits.length <= 6) return `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
  return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function QuickCreditVerificationPage() {
  const [activeSection, setActiveSection] = useState<string>("top");
  const [stepOneCompleted, setStepOneCompleted] = useState(false);
  const [showFloatingJump, setShowFloatingJump] = useState(false);

  useEffect(() => {
    const ids = ["top", "verification-form", "what-happens-next", "prepare", "timeline"];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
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
      { rootMargin: "-22% 0px -48% 0px", threshold: [0.1, 0.3, 0.6] },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const formEl = document.getElementById("verification-form");
      const formVisible = formEl
        ? formEl.getBoundingClientRect().top < window.innerHeight * 0.72 &&
          formEl.getBoundingClientRect().bottom > 120
        : false;
      setShowFloatingJump(window.scrollY > 520 && !formVisible);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <VerificationNav activeSection={activeSection} />
      <main>
        <SignupProcessHero />
        <VerificationWorkspaceSection
          stepOneCompleted={stepOneCompleted}
          onComplete={() => setStepOneCompleted(true)}
          onReset={() => setStepOneCompleted(false)}
        />
        <WhatHappensNextSection />
        <PreparingForMeetingSection />
        <ExpectedTimelineSection />
        <RemindersAndSupportSection />
        <ImportantDisclosure />
      </main>
      <VerificationFooter />
      <FloatingJumpToForm visible={showFloatingJump} />
    </div>
  );
}

function VerificationNav({ activeSection }: { activeSection: string }) {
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
    { id: "verification-form", label: "Upload Score" },
    { id: "what-happens-next", label: "Next Steps" },
    { id: "prepare", label: "Meeting Prep" },
    { id: "timeline", label: "Timeline" },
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
            className="hidden items-center gap-6 text-sm font-semibold text-navy md:flex"
            aria-label="Quick Credit Verification sections"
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
                      {...(reduce ? {} : { layoutId: "qcv-active-nav" })}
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
            <ArrowLeft
              className="size-3.5 transition-transform duration-200 group-hover:-translate-x-0.5"
              aria-hidden
            />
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

/* ==========================================================================
   1. COMPACT ABOVE-THE-FOLD NAVY SPLIT HERO WITH INTEGRATED 3-STEP STEPPER
   ========================================================================== */
function SignupProcessHero() {
  const reduce = useReducedMotion();
  const container: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.07 } } };
  const item: Variants = reduce
    ? { hidden: { opacity: 1 }, show: { opacity: 1 } }
    : {
        hidden: { opacity: 0, y: 16 },
        show: { opacity: 1, y: 0, transition: { duration: 0.45, ease } },
      };

  const trustItems = ["Secure & Private", "Quick Process", "No Obligation"];

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b-2 border-border bg-gradient-to-br from-primary/[0.11] via-white to-navy/[0.08] pt-32 pb-12 text-foreground md:pt-[124px] md:pb-14 lg:pt-[132px] lg:pb-16"
    >
      {/* Crisp Architectural Flat Background Decoration */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden opacity-55">
        {/* Subtle technical dot grid */}
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              "radial-gradient(color-mix(in oklab, var(--navy) 14%, transparent) 1.2px, transparent 1.2px)",
            backgroundSize: "24px 24px",
            maskImage: "radial-gradient(ellipse 85% 80% at 50% 45%, black 35%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 85% 80% at 50% 45%, black 35%, transparent 100%)",
          }}
        />

        {/* Top-right layered flat geometric rings */}
        <motion.div
          animate={reduce ? {} : { y: [0, -8, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-24 -right-20 size-80 rounded-full border-2 border-primary/15 bg-primary/[0.04]"
        />
        <div className="absolute -top-10 -right-6 size-48 rounded-full border-2 border-navy/10" />

        {/* Bottom-left crisp angled flat band & accent square */}
        <motion.div
          animate={reduce ? {} : { y: [0, 6, 0] }}
          transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -bottom-20 -left-16 size-64 rotate-12 rounded-3xl border-2 border-navy/10 bg-navy/[0.03]"
        />
        <div className="absolute bottom-8 left-8 hidden size-16 -rotate-6 rounded-xl border-2 border-primary/20 lg:block" />

        {/* Subtle geometric crosshairs / diamond ticks */}
        <span className="absolute top-36 left-[6%] hidden size-3 rotate-45 border-2 border-primary/35 lg:block" />
        <span className="absolute right-[48%] bottom-10 hidden size-2.5 rotate-45 bg-primary/30 lg:block" />
        <span className="absolute top-44 right-[5%] hidden size-3.5 rounded-full border-2 border-navy/20 lg:block" />

        {/* Bottom accent hairline gradient */}
        <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-primary/60 via-navy/25 to-primary/60" />
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 mx-auto max-w-6xl px-6 sm:px-8"
      >
        {/* Clean 2-Column Split: Content & Video Take Center Stage */}
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Copy Column */}
          <motion.div variants={item} className="lg:col-span-6">
            <p className="font-heading text-xs font-extrabold uppercase tracking-[0.2em] text-primary">
              Credit Partner Signup Process
            </p>

            <h1 className="mt-2.5 font-hero text-3xl font-extrabold leading-[1.12] tracking-tight text-navy sm:text-4xl lg:text-[40px]">
              Just By Leveraging the Credit You Already Have
            </h1>

            <p className="mt-4 text-sm leading-relaxed text-foreground/80 sm:text-base">
              If your credit score is over 680, we can work with you. We&apos;ll match you with an
              entrepreneur who has been reviewed for program eligibility. You stay in control. No
              investment. No obligation.
            </p>

            {/* Lightweight Inline Trust Indicators */}
            <ul className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-bold text-navy">
              {trustItems.map((label) => (
                <li key={label} className="inline-flex items-center gap-1.5">
                  <Check className="size-4 text-primary" aria-hidden />
                  <span>{label}</span>
                </li>
              ))}
            </ul>

            {/* Clean Action Row */}
            <div className="mt-6 flex flex-wrap items-center gap-5">
              <motion.a
                href="#verification-form"
                whileHover={reduce ? {} : { y: -2 }}
                whileTap={reduce ? {} : { scale: 0.98 }}
                transition={springSnappy}
                className="group inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3.5 font-heading text-xs font-extrabold uppercase tracking-wider text-primary-foreground shadow-cta transition-colors hover:bg-navy sm:text-sm"
              >
                Upload Score Now
                <ArrowRight
                  className="size-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden
                />
              </motion.a>
              <Link
                to="/how-we-estimate-potential-earnings"
                className="text-xs font-bold text-navy underline decoration-primary decoration-2 underline-offset-4 transition-colors hover:text-primary sm:text-[13px]"
              >
                How We Estimate Potential Earnings
              </Link>
            </div>

            <p className="mt-5 text-[11px] leading-relaxed text-muted-foreground">
              Participation involves financial and credit risk. Credit Partner participation may
              involve personally guaranteeing financing obligations.
            </p>
          </motion.div>

          {/* Right Video Column (Clean Focus with Subtle Flat Frame Accent) */}
          <motion.div variants={item} className="relative lg:col-span-6">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 hidden translate-x-3 translate-y-3 rounded-xl border-2 border-primary/12 bg-primary/[0.035] sm:block"
            />
            <div className="relative">
              <VideoFrame
                id="nboyw43q5p"
                seo={false}
                aspect="1.7777777777777777"
                title="Quick Credit Verification video"
              />
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}

/* ==========================================================================
   2. OPTIMIZED 2-COLUMN CONVERSION WORKSPACE (GUIDE RAIL + FORM SIDE-BY-SIDE)
   ========================================================================== */
interface VerificationFormState {
  fullName: string;
  phone: string;
  email: string;
  agreeTerms: boolean;
  agreeContact: boolean;
}

const initialVerificationForm: VerificationFormState = {
  fullName: "",
  phone: "",
  email: "",
  agreeTerms: false,
  agreeContact: false,
};

type FormFieldKey = "fullName" | "phone" | "email" | "proofFile" | "agreeTerms" | "agreeContact";

function VerificationWorkspaceSection({
  stepOneCompleted,
  onComplete,
  onReset,
}: {
  stepOneCompleted: boolean;
  onComplete: () => void;
  onReset: () => void;
}) {
  const reduce = useReducedMotion();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const onboardingSteps = [
    {
      num: "1",
      label: "Step 1: Quick Credit Verification",
      Icon: UserCheck,
      active: !stepOneCompleted,
      done: stepOneCompleted,
    },
    {
      num: "2",
      label: "Step 2: eSign the Service Agreement",
      Icon: FileCheck2,
      active: stepOneCompleted,
      done: false,
    },
    {
      num: "3",
      label: "Step 3: Book your Welcome Call",
      Icon: Calendar,
      active: false,
      done: false,
    },
  ];

  const [values, setValues] = useState<VerificationFormState>(initialVerificationForm);
  const [proofFile, setProofFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [touched, setTouched] = useState<Partial<Record<FormFieldKey, boolean>>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [referenceId, setReferenceId] = useState<string | null>(null);

  useEffect(() => {
    if (!proofFile || !proofFile.type.startsWith("image/")) {
      setPreviewUrl(null);
      return;
    }
    const url = URL.createObjectURL(proofFile);
    setPreviewUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [proofFile]);

  const errors = useMemo(() => {
    const e: Partial<Record<FormFieldKey, string>> = {};
    if (values.fullName.trim().length < 2) e.fullName = "Please enter your full name.";
    if (values.phone.replace(/\D/g, "").length < 10)
      e.phone = "Enter a valid 10-digit phone number.";
    if (!EMAIL_REGEX.test(values.email.trim())) e.email = "Enter a valid email address.";
    if (!proofFile) e.proofFile = "Please upload a screenshot or file showing your credit score.";
    if (!values.agreeTerms)
      e.agreeTerms = "Please accept the legal terms and arbitration agreement.";
    if (!values.agreeContact) e.agreeContact = "Please authorize communications to proceed.";
    return e;
  }, [values, proofFile]);

  const stepChecks = useMemo(
    () => [
      { label: "Name", done: !errors.fullName },
      { label: "Phone", done: !errors.phone },
      { label: "Email", done: !errors.email },
      { label: "Score Proof", done: !errors.proofFile },
      { label: "Consent", done: !errors.agreeTerms && !errors.agreeContact },
    ],
    [errors],
  );

  const completedSteps = stepChecks.filter((s) => s.done).length;

  function handleFileSelected(file: File | undefined) {
    if (!file) return;
    setProofFile(file);
    setTouched((prev) => ({ ...prev, proofFile: true }));
    setFormError(null);
  }

  function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    handleFileSelected(event.target.files?.[0]);
  }

  function handleDrop(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    setIsDragging(false);
    handleFileSelected(event.dataTransfer.files?.[0]);
  }

  function handleClearFile() {
    setProofFile(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setTouched({
      fullName: true,
      phone: true,
      email: true,
      proofFile: true,
      agreeTerms: true,
      agreeContact: true,
    });

    if (Object.keys(errors).length > 0) {
      setFormError("Please complete all required fields and upload your credit score proof.");
      return;
    }

    setFormError(null);
    setIsSubmitting(true);

    window.setTimeout(
      () => {
        setIsSubmitting(false);
        setReferenceId(`CPP-VER-${Math.floor(10000 + Math.random() * 90000)}`);
        onComplete();
      },
      reduce ? 0 : 450,
    );
  }

  function handleStartOver() {
    setReferenceId(null);
    setValues(initialVerificationForm);
    handleClearFile();
    setTouched({});
    setFormError(null);
    onReset();
  }

  const inputClass = (field: FormFieldKey) =>
    `mt-1 block w-full rounded-lg border-2 bg-white px-3 py-2 pr-8 text-xs text-foreground transition-colors placeholder:text-muted-foreground/60 focus:outline-none sm:text-[13px] ${
      touched[field] && errors[field]
        ? "border-destructive focus:border-destructive"
        : !errors[field]
          ? "border-primary/70 focus:border-primary"
          : "border-border focus:border-primary"
    }`;

  return (
    <section id="verification-form" className="scroll-mt-24 border-b-2 border-border bg-white">
      {/* Full-Width Centered Section Header Band with Integrated 5-Step Progress */}
      <div className="border-b-2 border-border bg-muted/60">
        <div className="mx-auto max-w-6xl px-6 py-10 text-center sm:px-10 lg:px-8 lg:py-12">
          <Reveal>
            <ol
              className="mx-auto flex flex-wrap items-center justify-center gap-2 lg:flex-nowrap"
              aria-label="Credit Partner signup steps"
            >
              {onboardingSteps.map((step, idx) => {
                const StepIcon = step.Icon;
                return (
                  <li key={step.num} className="flex items-center gap-2">
                    <span
                      aria-current={step.active ? "step" : undefined}
                      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-md border-2 px-3 py-1.5 text-xs font-bold transition-colors ${
                        step.done
                          ? "border-primary bg-primary text-primary-foreground"
                          : step.active
                            ? "border-navy bg-navy text-white"
                            : "border-border bg-white text-navy/75"
                      }`}
                    >
                      {step.done ? (
                        <Check className="size-3.5 shrink-0" aria-hidden />
                      ) : (
                        <StepIcon
                          className={`size-3.5 shrink-0 ${
                            step.active ? "text-white" : "text-primary"
                          }`}
                          aria-hidden
                        />
                      )}
                      <span>{step.label}</span>
                    </span>
                    {idx < onboardingSteps.length - 1 && (
                      <ArrowRight
                        className="hidden size-3.5 shrink-0 text-navy/35 lg:block"
                        aria-hidden
                      />
                    )}
                  </li>
                );
              })}
            </ol>
            <h2 className="mt-4 font-hero text-2xl font-extrabold uppercase tracking-tight text-navy sm:text-3xl">
              Quick Credit Verification
            </h2>
            <p className="mx-auto mt-2 max-w-2xl text-xs leading-relaxed text-muted-foreground sm:text-sm">
              To move forward with your Quick Credit Verification we just need to see your current
              credit score. It&apos;s quick, safe, and easy — no sensitive information required.
            </p>
          </Reveal>
        </div>
      </div>

      {/* Centered Symmetric 2-Column Section Body */}
      <div className="mx-auto max-w-5xl px-6 py-12 sm:px-10 lg:px-8 lg:py-14">
        <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-12">
          {/* LEFT SECTION COLUMN: Open Guide & Optional IDIQ Strip */}
          <div className="border-b-2 border-border pb-10 lg:border-r-2 lg:border-b-0 lg:pr-12 lg:pb-0">
            <Reveal>
              <div className="flex items-center gap-3">
                <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                  <FileText className="size-5" aria-hidden />
                </span>
                <h3 className="font-heading text-lg font-extrabold text-navy sm:text-xl">
                  Upload Proof of Your Credit Score
                </h3>
              </div>

              <p className="mt-5 font-heading text-xs font-extrabold uppercase tracking-wider text-navy">
                What to upload (just one is enough):
              </p>

              <ul className="mt-3.5 space-y-3 text-xs leading-relaxed text-foreground/85 sm:text-sm">
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <Check className="size-3" aria-hidden />
                  </span>
                  <span>
                    A screenshot of your credit score from any app (Credit Karma, Experian, bank
                    app, credit card app, etc.)
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <Check className="size-3" aria-hidden />
                  </span>
                  <span>
                    OR your credit report (PDF, Word, JPG, or PNG — you may redact any private info
                    if you wish)
                  </span>
                </li>
              </ul>

              <div className="mt-5 flex items-start gap-3 border-l-4 border-navy bg-navy/[0.05] px-4 py-3.5 text-xs font-semibold leading-relaxed text-navy">
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
                <span>
                  Most people simply take a screenshot of their score from an app they already use.
                  That&apos;s more than enough to start!
                </span>
              </div>
            </Reveal>

            {/* Optional IDIQ $1 Trial Band */}
            <Reveal delay={0.05} className="mt-8 border-t-2 border-border pt-8">
              <div className="border-l-4 border-disclosure-border bg-disclosure/85 p-5 sm:p-6">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-md bg-disclosure-border text-white">
                      <Star className="size-4 fill-current" aria-hidden />
                    </span>
                    <div>
                      <span className="block text-[10px] font-extrabold uppercase tracking-[0.16em] text-disclosure-border">
                        Recommended
                      </span>
                      <h4 className="font-heading text-sm font-extrabold text-navy">
                        Don&apos;t have a credit report?
                      </h4>
                    </div>
                  </div>
                  <div className="shrink-0 rounded-md bg-navy px-2.5 py-1 text-right text-white">
                    <span className="block font-heading text-sm font-black leading-none">$1</span>
                    <span className="text-[9px] font-bold uppercase tracking-wider text-white/80">
                      Trial Offer
                    </span>
                  </div>
                </div>

                <p className="mt-2.5 text-xs leading-relaxed text-foreground/90">
                  Get your{" "}
                  <span className="font-bold text-navy">full tri-bureau credit report</span> from{" "}
                  <span className="font-bold text-navy">IDIQ</span> for just{" "}
                  <span className="font-bold">$1</span>. A full tri-bureau report shows all three
                  bureaus at once. Either option is accepted — a screenshot of your score is enough
                  to start.
                </p>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {[
                    { label: "Higher approval rate", Icon: CheckCircle2 },
                    { label: "Full 3-bureau report", Icon: FileCheck2 },
                    { label: "Only $1 to start", Icon: CreditCard },
                  ].map(({ label, Icon }) => (
                    <span
                      key={label}
                      className="inline-flex items-center gap-1 rounded border border-disclosure-border/40 bg-white px-2 py-1 text-[11px] font-bold text-navy"
                    >
                      <Icon className="size-3 text-primary" aria-hidden />
                      {label}
                    </span>
                  ))}
                </div>

                <a
                  href={IDIQ_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3.5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-disclosure-border px-4 py-2.5 font-heading text-xs font-extrabold uppercase tracking-wider text-white transition-colors hover:bg-navy"
                >
                  <Zap className="size-3.5" aria-hidden />
                  Get My IDIQ Report for $1
                  <ExternalLink className="size-3.5" aria-hidden />
                </a>

                <p className="mt-2 text-center text-[11px] font-semibold text-navy/80">
                  You can still upload your report below — this is our top recommendation
                </p>

                <p className="mt-2.5 border-t border-disclosure-border/25 pt-2.5 text-[10.5px] leading-relaxed text-muted-foreground">
                  IDIQ is a third-party credit monitoring service. The $1 charge starts a trial that
                  converts to a recurring monthly subscription of $29.99/mo unless canceled before 7
                  days. You can cancel at any time at +1 (877) 875-4347. Purchasing this report is
                  optional and is not required to apply.
                </p>
              </div>
            </Reveal>
          </div>

          {/* RIGHT SECTION COLUMN: Compact Open Form Workspace */}
          <div>
            <Reveal delay={0.04}>
              {/* Live 5-Step Progress Directly Above Form */}
              <div className="mb-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-navy">
                    Fast Eligibility Check
                  </span>
                  <span className="rounded-md bg-primary px-2.5 py-0.5 font-mono text-[11px] font-black text-primary-foreground">
                    {referenceId ? "5 / 5 Complete" : `${completedSteps} / 5 Ready`}
                  </span>
                </div>

                <div className="mt-2 grid grid-cols-5 gap-1.5">
                  {stepChecks.map((seg) => {
                    const filled = Boolean(referenceId) || seg.done;
                    return (
                      <div key={seg.label} className="space-y-1 text-center">
                        <div className="h-1.5 overflow-hidden rounded-full bg-navy/15">
                          <motion.div
                            className="h-full bg-primary"
                            initial={false}
                            animate={{ width: filled ? "100%" : "0%" }}
                            transition={{ duration: 0.25, ease }}
                          />
                        </div>
                        <span
                          className={`block truncate text-[9px] font-bold uppercase tracking-wider ${
                            filled ? "text-primary" : "text-navy/55"
                          }`}
                        >
                          {seg.label}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="border-b-2 border-border pb-3.5">
                <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-primary">
                  Verification Form
                </p>
                <h3 className="mt-0.5 font-heading text-lg font-extrabold text-navy sm:text-xl">
                  Submit Your Credit Score Proof
                </h3>
                <span className="mt-2 inline-flex items-center gap-1.5 rounded-md bg-muted px-2.5 py-1 text-[11px] font-bold text-navy">
                  <Lock className="size-3 text-primary" aria-hidden />
                  256-Bit Encrypted · Private
                </span>
              </div>

              <div className="mt-4">
                <AnimatePresence mode="wait">
                  {referenceId ? (
                    <motion.div
                      key="verified-success"
                      initial={reduce ? false : { opacity: 0, scale: 0.97, y: 10 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
                      transition={{ duration: 0.35, ease }}
                      className="border-l-4 border-primary bg-primary/[0.06] p-6 text-center"
                    >
                      <motion.span
                        initial={reduce ? false : { scale: 0, rotate: -90 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ type: "spring", stiffness: 280, damping: 18 }}
                        className="mx-auto inline-flex size-14 items-center justify-center rounded-full bg-primary text-primary-foreground"
                      >
                        <CheckCircle2 className="size-7" aria-hidden />
                      </motion.span>
                      <h4 className="mt-3 font-heading text-xl font-extrabold text-navy">
                        Verification Submitted!
                      </h4>
                      <p className="mx-auto mt-1.5 max-w-md text-xs leading-relaxed text-foreground/85 sm:text-sm">
                        Thank you, <span className="font-bold text-navy">{values.fullName}</span>.
                        We received your credit score proof (
                        <span className="font-semibold">{proofFile?.name}</span>). Our team will
                        complete your eligibility review within{" "}
                        <span className="font-bold text-primary">1–2 business days</span>.
                      </p>

                      <div className="mx-auto mt-4 inline-flex items-center gap-3 rounded-lg border-2 border-border bg-white px-4 py-2 text-xs">
                        <span className="font-bold uppercase tracking-wider text-muted-foreground">
                          Ref ID:
                        </span>
                        <span className="font-mono font-extrabold text-navy">{referenceId}</span>
                      </div>

                      <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                        <Link
                          to="/thank-you"
                          className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 font-heading text-xs font-extrabold uppercase tracking-wider text-primary-foreground transition-colors hover:bg-navy"
                        >
                          Continue to Welcome Call Video
                          <ArrowRight className="size-3.5" aria-hidden />
                        </Link>
                        <button
                          type="button"
                          onClick={handleStartOver}
                          className="cursor-pointer rounded-lg border-2 border-border bg-white px-4 py-2 text-xs font-bold text-navy transition-colors hover:border-navy"
                        >
                          Submit Another File
                        </button>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="verification-fields"
                      initial={reduce ? false : { opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      onSubmit={handleSubmit}
                      className="space-y-3.5"
                      noValidate
                    >
                      <AnimatePresence>
                        {formError && (
                          <motion.p
                            role="alert"
                            initial={reduce ? false : { opacity: 0, y: -6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -6 }}
                            className="rounded-lg border-2 border-destructive/40 bg-destructive/10 px-3 py-2 text-xs font-semibold text-destructive"
                          >
                            {formError}
                          </motion.p>
                        )}
                      </AnimatePresence>

                      {/* Name & Phone */}
                      <div className="grid gap-3 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="qcv-full-name"
                            className="block text-xs font-bold text-navy"
                          >
                            Full Name <span className="text-primary">*</span>
                          </label>
                          <div className="relative">
                            <input
                              id="qcv-full-name"
                              type="text"
                              required
                              autoComplete="name"
                              value={values.fullName}
                              onChange={(e) =>
                                setValues((p) => ({ ...p, fullName: e.target.value }))
                              }
                              onBlur={() => setTouched((p) => ({ ...p, fullName: true }))}
                              placeholder="Full Name"
                              className={inputClass("fullName")}
                            />
                            {!errors.fullName && (
                              <Check
                                aria-hidden
                                className="pointer-events-none absolute right-2.5 top-1/2 size-4 -translate-y-1/2 text-primary"
                              />
                            )}
                          </div>
                          {touched.fullName && errors.fullName && (
                            <p className="mt-1 text-[11px] font-medium text-destructive">
                              {errors.fullName}
                            </p>
                          )}
                        </div>

                        <div>
                          <label htmlFor="qcv-phone" className="block text-xs font-bold text-navy">
                            Phone # <span className="text-primary">*</span>
                          </label>
                          <div className="relative">
                            <input
                              id="qcv-phone"
                              type="tel"
                              required
                              autoComplete="tel"
                              value={values.phone}
                              onChange={(e) =>
                                setValues((p) => ({
                                  ...p,
                                  phone: formatUsPhone(e.target.value),
                                }))
                              }
                              onBlur={() => setTouched((p) => ({ ...p, phone: true }))}
                              placeholder="(555) 123-4567"
                              className={inputClass("phone")}
                            />
                            {!errors.phone && (
                              <Check
                                aria-hidden
                                className="pointer-events-none absolute right-2.5 top-1/2 size-4 -translate-y-1/2 text-primary"
                              />
                            )}
                          </div>
                          {touched.phone && errors.phone && (
                            <p className="mt-1 text-[11px] font-medium text-destructive">
                              {errors.phone}
                            </p>
                          )}
                        </div>
                      </div>

                      {/* Email */}
                      <div>
                        <label htmlFor="qcv-email" className="block text-xs font-bold text-navy">
                          Email Address <span className="text-primary">*</span>
                        </label>
                        <div className="relative">
                          <input
                            id="qcv-email"
                            type="email"
                            required
                            autoComplete="email"
                            value={values.email}
                            onChange={(e) => setValues((p) => ({ ...p, email: e.target.value }))}
                            onBlur={() => setTouched((p) => ({ ...p, email: true }))}
                            placeholder="you@example.com"
                            className={inputClass("email")}
                          />
                          {!errors.email && (
                            <Check
                              aria-hidden
                              className="pointer-events-none absolute right-2.5 top-1/2 size-4 -translate-y-1/2 text-primary"
                            />
                          )}
                        </div>
                        {touched.email && errors.email && (
                          <p className="mt-1 text-[11px] font-medium text-destructive">
                            {errors.email}
                          </p>
                        )}
                      </div>

                      {/* Drag & Drop File Upload */}
                      <div>
                        <label
                          htmlFor="qcv-proof-file"
                          className="block text-xs font-bold text-navy"
                        >
                          Credit Score Proof <span className="text-primary">*</span>
                        </label>

                        <input
                          ref={fileInputRef}
                          id="qcv-proof-file"
                          type="file"
                          accept=".pdf,.doc,.docx,.jpg,.jpeg,.png,.webp"
                          onChange={handleFileChange}
                          className="sr-only"
                        />

                        {proofFile ? (
                          <motion.div
                            initial={reduce ? false : { opacity: 0, scale: 0.98 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="mt-1.5 flex items-center justify-between gap-3 rounded-xl border-2 border-primary bg-primary/[0.06] p-3"
                          >
                            <div className="flex min-w-0 items-center gap-3">
                              {previewUrl ? (
                                <img
                                  src={previewUrl}
                                  alt="Credit score proof preview"
                                  className="size-12 shrink-0 rounded-lg border border-border object-cover"
                                />
                              ) : (
                                <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                                  <FileCheck2 className="size-6" aria-hidden />
                                </span>
                              )}
                              <div className="min-w-0">
                                <p className="truncate text-xs font-bold text-navy sm:text-sm">
                                  {proofFile.name}
                                </p>
                                <p className="text-[11px] font-semibold text-primary">
                                  {formatFileSize(proofFile.size)} · Ready to upload
                                </p>
                              </div>
                            </div>

                            <button
                              type="button"
                              onClick={handleClearFile}
                              aria-label="Remove uploaded file"
                              className="inline-flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border-2 border-border bg-white text-navy/70 transition-colors hover:border-destructive hover:text-destructive"
                            >
                              <X className="size-4" aria-hidden />
                            </button>
                          </motion.div>
                        ) : (
                          <div
                            role="button"
                            tabIndex={0}
                            onClick={() => fileInputRef.current?.click()}
                            onKeyDown={(e) => {
                              if (e.key === "Enter" || e.key === " ") {
                                e.preventDefault();
                                fileInputRef.current?.click();
                              }
                            }}
                            onDragOver={(e) => {
                              e.preventDefault();
                              setIsDragging(true);
                            }}
                            onDragLeave={() => setIsDragging(false)}
                            onDrop={handleDrop}
                            className={`mt-1.5 flex cursor-pointer items-center justify-center gap-3.5 rounded-xl border-2 border-dashed px-4 py-4 text-left transition-colors ${
                              isDragging
                                ? "border-primary bg-primary/10"
                                : touched.proofFile && errors.proofFile
                                  ? "border-destructive bg-destructive/[0.04]"
                                  : "border-navy/25 bg-muted/45 hover:border-primary hover:bg-primary/[0.04]"
                            }`}
                          >
                            <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                              <Upload className="size-4" aria-hidden />
                            </span>
                            <div>
                              <p className="text-xs font-bold text-navy sm:text-[13px]">
                                Drag and Drop (or{" "}
                                <span className="text-primary underline underline-offset-2">
                                  Choose Files
                                </span>
                                )
                              </p>
                              <p className="mt-0.5 text-[11px] text-muted-foreground">
                                PDF, Word, JPG, or PNG · Screenshot from any credit app accepted
                              </p>
                            </div>
                          </div>
                        )}

                        {touched.proofFile && errors.proofFile && (
                          <p className="mt-1 text-[11px] font-medium text-destructive">
                            {errors.proofFile}
                          </p>
                        )}
                      </div>

                      {/* eSignature & Consent Fieldset */}
                      <fieldset className="space-y-2.5 rounded-xl border-2 border-border bg-muted/40 p-3.5 sm:p-4">
                        <legend className="px-1.5 text-[11px] font-extrabold text-navy">
                          eSignature &amp; Consent to Communications{" "}
                          <span className="text-primary">*</span>
                        </legend>

                        <label className="flex cursor-pointer items-start gap-2.5 text-[11px] leading-snug text-foreground/85">
                          <input
                            type="checkbox"
                            checked={values.agreeTerms}
                            onChange={(e) =>
                              setValues((p) => ({ ...p, agreeTerms: e.target.checked }))
                            }
                            className="mt-0.5 size-4 shrink-0 cursor-pointer accent-primary"
                          />
                          <span>
                            By submitting this form, you agree to our{" "}
                            <Link
                              to="/terms-of-use"
                              className="font-bold text-navy underline hover:text-primary"
                            >
                              Terms of Use
                            </Link>
                            ,{" "}
                            <Link
                              to="/privacy-policy"
                              className="font-bold text-navy underline hover:text-primary"
                            >
                              Privacy Policy
                            </Link>
                            ,{" "}
                            <Link
                              to="/ftc-disclosures"
                              className="font-bold text-navy underline hover:text-primary"
                            >
                              FTC Disclosures
                            </Link>{" "}
                            and{" "}
                            <Link
                              to="/dispute-resolution"
                              className="font-bold text-navy underline hover:text-primary"
                            >
                              Dispute Resolution Policy
                            </Link>
                            , including final and binding arbitration on an individual basis and a
                            waiver of all class or representative actions, including TCPA and
                            communications-related claims.
                          </span>
                        </label>
                        {touched.agreeTerms && errors.agreeTerms && (
                          <p className="text-[11px] font-medium text-destructive">
                            {errors.agreeTerms}
                          </p>
                        )}

                        <label className="flex cursor-pointer items-start gap-2.5 text-[11px] leading-snug text-foreground/85">
                          <input
                            type="checkbox"
                            checked={values.agreeContact}
                            onChange={(e) =>
                              setValues((p) => ({ ...p, agreeContact: e.target.checked }))
                            }
                            className="mt-0.5 size-4 shrink-0 cursor-pointer accent-primary"
                          />
                          <span>
                            You authorize us and our affiliates, partners, successors, and related
                            brands (present or future) to contact you via any communication channel
                            (phone, SMS, email, WhatsApp, AI or automated systems, prerecorded
                            messages, or similar technologies), to monitor or record calls, and to
                            use AI-assisted agents, regarding this and future matters. Consent is
                            required to engage or transact. SMS opt-out is by replying STOP. This
                            agreement survives any opt-out or termination.
                          </span>
                        </label>
                        {touched.agreeContact && errors.agreeContact && (
                          <p className="text-[11px] font-medium text-destructive">
                            {errors.agreeContact}
                          </p>
                        )}
                      </fieldset>

                      <motion.button
                        type="submit"
                        disabled={isSubmitting}
                        whileHover={reduce || isSubmitting ? {} : { y: -2 }}
                        whileTap={reduce || isSubmitting ? {} : { scale: 0.985 }}
                        transition={springSnappy}
                        className="group inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-primary px-5 py-3 font-heading text-xs font-extrabold uppercase tracking-wider text-primary-foreground transition-colors hover:bg-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-75"
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 className="size-4 animate-spin" aria-hidden />
                            Verifying Submission...
                          </>
                        ) : (
                          <>
                            Complete Verification
                            <ArrowRight
                              className="size-4 transition-transform duration-200 group-hover:translate-x-1"
                              aria-hidden
                            />
                          </>
                        )}
                      </motion.button>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>

              {/* Privacy & Security Assurance Directly Beneath the Form */}
              <div className="mt-6 space-y-4 border-t-2 border-border pt-5">
                <div className="flex items-start gap-3 text-xs leading-relaxed text-foreground/85">
                  <span className="mt-0.5 inline-flex size-8 shrink-0 items-center justify-center rounded-lg bg-navy text-white">
                    <Lock className="size-4" aria-hidden />
                  </span>
                  <div>
                    <p>
                      <span className="font-bold text-navy">Your info stays private.</span> You can
                      cover or blur personal info. We only need to confirm your score so we can
                      match you correctly.
                    </p>
                    <p className="mt-1 italic text-muted-foreground">
                      If you&apos;re not sure what to upload, just take a screenshot of wherever you
                      see your most recent credit score and send it here.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 text-xs leading-relaxed text-foreground/85">
                  <span className="mt-0.5 inline-flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                    <Shield className="size-4" aria-hidden />
                  </span>
                  <div>
                    <p className="font-heading font-extrabold text-navy">Security Assurance</p>
                    <p className="mt-0.5">
                      All information you provide is protected with enterprise-grade encryption.
                      Your sensitive data is never stored in plaintext and access is strictly
                      limited to authorized personnel only.
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ==========================================================================
   3. OPTIMIZED 2x2 BENTO GRID — WHAT HAPPENS NEXT + MATCHING & GUIDED ZOOM
   ========================================================================== */
function WhatHappensNextSection() {
  const reduce = useReducedMotion();
  const steps = [
    {
      num: "01",
      title: "Credit Verification",
      accent: "navy" as const,
      Icon: ShieldCheck,
      description:
        "We review your submitted credit information to confirm that you qualify for the program. This step is strictly about eligibility and alignment. There are no commitments at this stage; it simply determines whether the program is a fit for you.",
      highlight: "Typical review time: 1–2 business days.",
    },
    {
      num: "02",
      title: "Welcome Call",
      accent: "primary" as const,
      Icon: Users,
      description:
        "If approved, we schedule a short welcome call focused on education. We explain how the program works, how partnerships are structured, and how earnings are generated, while answering any questions you have.",
      highlight:
        "This call is for you — to understand the process and decide whether moving forward makes sense. There is no obligation to continue.",
    },
    {
      num: "03",
      title: "Zoom Introduction",
      accent: "navy" as const,
      Icon: Video,
      description:
        "Only if you choose to proceed, we arrange a guided Zoom introduction with a vetted entrepreneur whose needs align with your credit profile and comfort level.",
      highlight:
        "This is a mutual due-diligence conversation. You decide whether a partnership feels right. Nothing moves forward without your approval.",
    },
    {
      num: "04",
      title: "Start Earning",
      accent: "primary" as const,
      Icon: DollarSign,
      description:
        "Once both sides agree, the Entrepreneur and Credit Partner work together to pursue business funding. Compensation depends on successfully funded opportunities and the terms applicable to each participation. Matching, lender approval and funding timelines vary, and earnings vary and may be zero.",
      highlight: "You remain in control throughout the entire process.",
    },
  ];

  return (
    <section id="what-happens-next" className="scroll-mt-24 bg-muted py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col items-center justify-between gap-3 text-center md:flex-row md:text-left">
          <div>
            <span className="inline-block rounded-md bg-primary/12 px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.18em] text-primary">
              Step-by-Step Guide
            </span>
            <h2 className="mt-2 font-hero text-2xl font-extrabold uppercase tracking-tight text-navy sm:text-3xl">
              What Happens Next
            </h2>
          </div>
          <p className="max-w-sm text-sm text-muted-foreground md:text-right">
            Your step-by-step guide to the Credit Partner Program
          </p>
        </Reveal>

        {/* Clean 2x2 Flat Bento Grid (Compact, Scannable, Equal-Height Cards) */}
        <ol className="mt-8 grid gap-5 md:grid-cols-2">
          {steps.map(({ num, title, accent, Icon, description, highlight }, i) => {
            const isPrimary = accent === "primary";
            return (
              <motion.li
                key={title}
                initial={reduce ? { opacity: 1 } : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                whileHover={reduce ? {} : { y: -4 }}
                transition={{ duration: 0.45, delay: i * 0.06, ease }}
                className={`flex flex-col overflow-hidden rounded-2xl border-2 bg-white transition-colors ${
                  isPrimary
                    ? "border-border hover:border-primary"
                    : "border-border hover:border-navy"
                }`}
              >
                <div className={`h-1.5 w-full ${isPrimary ? "bg-primary" : "bg-navy"}`} />
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span
                        className={`inline-flex size-10 shrink-0 items-center justify-center rounded-xl ${
                          isPrimary
                            ? "bg-primary text-primary-foreground"
                            : "bg-navy text-navy-foreground"
                        }`}
                      >
                        <Icon className="size-5" aria-hidden />
                      </span>
                      <h3 className="font-heading text-lg font-extrabold text-navy">{title}</h3>
                    </div>
                    <span className="font-mono text-2xl font-black leading-none text-navy/15">
                      {num}
                    </span>
                  </div>

                  <p className="mt-3.5 text-xs leading-relaxed text-foreground/85 sm:text-sm">
                    {description}
                  </p>

                  <div
                    className={`mt-auto pt-4 text-xs font-bold leading-relaxed ${
                      isPrimary ? "text-primary" : "text-navy"
                    }`}
                  >
                    <div
                      className={`rounded-lg border px-3 py-2 ${
                        isPrimary
                          ? "border-primary/25 bg-primary/[0.06]"
                          : "border-navy/15 bg-navy/[0.04]"
                      }`}
                    >
                      {highlight}
                    </div>
                  </div>
                </div>
              </motion.li>
            );
          })}
        </ol>

        {/* Integrated Matching & Guided Zoom Feature Pair */}
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          <motion.div
            initial={reduce ? { opacity: 1 } : { opacity: 0, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            whileHover={reduce ? {} : { y: -3 }}
            transition={{ duration: 0.45, ease }}
            className="rounded-2xl border-2 border-navy bg-navy p-6 text-white sm:p-7"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="inline-flex size-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                  <Handshake className="size-5" aria-hidden />
                </span>
                <div>
                  <span className="block text-[10px] font-extrabold uppercase tracking-[0.16em] text-primary">
                    Vetted Introductions
                  </span>
                  <h3 className="font-heading text-lg font-extrabold sm:text-xl">
                    Entrepreneur Matching
                  </h3>
                </div>
              </div>
            </div>
            <div className="mt-4 space-y-3 text-xs leading-relaxed text-white/90 sm:text-sm">
              <p>
                We match you with one entrepreneur who has been reviewed for program eligibility and
                whose funding needs align with your credit profile. Matching is not guaranteed, and
                both parties must agree before a match is completed.
              </p>
              <p>
                If the first introduction does not result in a match, we may present you to an
                additional entrepreneur. Matching is not guaranteed, and both the Credit Partner and
                the Entrepreneur must agree before a match is completed.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={reduce ? { opacity: 1 } : { opacity: 0, x: 18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            whileHover={reduce ? {} : { y: -3 }}
            transition={{ duration: 0.45, ease }}
            className="rounded-2xl border-2 border-primary bg-primary p-6 text-primary-foreground sm:p-7"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="inline-flex size-10 items-center justify-center rounded-xl bg-navy text-white">
                  <Video className="size-5" aria-hidden />
                </span>
                <div>
                  <span className="block text-[10px] font-extrabold uppercase tracking-[0.16em] text-white/85">
                    3-Way Guided Call
                  </span>
                  <h3 className="font-heading text-lg font-extrabold sm:text-xl">
                    Guided Zoom Meeting
                  </h3>
                </div>
              </div>
            </div>
            <div className="mt-4 space-y-3 text-xs leading-relaxed text-white/95 sm:text-sm">
              <p>
                CreditPartnerPro will be present during your Zoom meeting to guide both parties and
                ensure the conversation goes as smoothly as possible.
              </p>
              <p>
                Both parties must accept to work with each other for the match to be successful.
                This mutual agreement ensures a strong partnership foundation.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ==========================================================================
   4. INTERACTIVE MEETING PREP HUB WITH LIVE READINESS PROGRESS BAR
   ========================================================================== */
function PreparingForMeetingSection() {
  const reduce = useReducedMotion();
  const [checkedItems, setCheckedItems] = useState<string[]>([]);

  const succeedItems = [
    "Be prepared to explain how you will be cooperative and responsible as a Credit Partner",
    "Demonstrate your commitment to following through on agreements",
    "Show that you understand the importance of maintaining good credit",
    "Express your willingness to communicate regularly and transparently",
  ];

  const questionItems = [
    "What is your specific plan for using the funding, and how will it help the business grow?",
    "How do you plan to ensure timely repayment, even if revenue changes?",
    "What is your business experience and background in this field?",
    "How will you communicate progress and keep updates transparent?",
  ];

  const totalItems = succeedItems.length + questionItems.length;
  const totalChecked = checkedItems.length;
  const readyPct = Math.round((totalChecked / totalItems) * 100);

  function toggleChecked(text: string) {
    setCheckedItems((prev) =>
      prev.includes(text) ? prev.filter((item) => item !== text) : [...prev, text],
    );
  }

  return (
    <section id="prepare" className="scroll-mt-24 border-t-2 border-border bg-white py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 rounded-2xl border-2 border-navy bg-white p-5 sm:flex-row sm:items-center sm:p-6">
            <div>
              <span className="inline-block rounded-md bg-navy/10 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.18em] text-navy">
                Interactive Checklist · Click Items to Check Off
              </span>
              <h2 className="mt-2 font-hero text-2xl font-extrabold uppercase tracking-tight text-navy sm:text-3xl">
                Preparing for Your Meeting
              </h2>
            </div>

            <div className="w-full sm:w-64">
              <div className="flex items-center justify-between text-xs font-extrabold text-navy">
                <span>
                  {totalChecked} / {totalItems} Prepared
                </span>
                <div className="flex items-center gap-2">
                  <span className="text-primary">{readyPct}%</span>
                  {totalChecked > 0 && (
                    <button
                      type="button"
                      onClick={() => setCheckedItems([])}
                      aria-label="Reset checklist"
                      className="inline-flex cursor-pointer items-center gap-1 rounded border border-border px-1.5 py-0.5 text-[10px] font-bold text-muted-foreground transition-colors hover:border-navy hover:text-navy"
                    >
                      <RotateCcw className="size-3" aria-hidden />
                      Reset
                    </button>
                  )}
                </div>
              </div>
              <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-muted">
                <motion.div
                  className="h-full bg-primary"
                  initial={false}
                  animate={{ width: `${readyPct}%` }}
                  transition={{ duration: reduce ? 0 : 0.3, ease }}
                />
              </div>
            </div>
          </div>
        </Reveal>

        <div className="mt-5 grid gap-5 md:grid-cols-2">
          {/* How to Succeed */}
          <Reveal>
            <div className="h-full overflow-hidden rounded-2xl border-2 border-border bg-white">
              <div className="flex items-center justify-between border-b-2 border-border bg-navy px-5 py-3.5 text-white">
                <span className="flex items-center gap-2 font-heading text-sm font-extrabold">
                  <CheckCircle2 className="size-4 text-primary" aria-hidden />
                  How to Succeed
                </span>
                <span className="rounded bg-white/15 px-2 py-0.5 font-mono text-[11px] font-bold">
                  {succeedItems.filter((i) => checkedItems.includes(i)).length}/
                  {succeedItems.length}
                </span>
              </div>
              <ul className="divide-y divide-border/70 p-3 sm:p-4">
                {succeedItems.map((text) => {
                  const checked = checkedItems.includes(text);
                  return (
                    <li key={text}>
                      <button
                        type="button"
                        onClick={() => toggleChecked(text)}
                        aria-pressed={checked}
                        className="flex w-full cursor-pointer items-start gap-3 rounded-lg px-2.5 py-2.5 text-left text-xs leading-relaxed transition-colors hover:bg-muted/70 sm:text-sm"
                      >
                        <span
                          className={`mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded border-2 transition-colors ${
                            checked
                              ? "border-primary bg-primary text-white"
                              : "border-navy/30 bg-white text-navy"
                          }`}
                        >
                          {checked ? (
                            <Check className="size-3" aria-hidden />
                          ) : (
                            <ArrowRight className="size-3" aria-hidden />
                          )}
                        </span>
                        <span
                          className={
                            checked ? "text-muted-foreground line-through" : "text-foreground/90"
                          }
                        >
                          {text}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </Reveal>

          {/* Questions to ask Entrepreneur */}
          <Reveal delay={0.08}>
            <div className="h-full overflow-hidden rounded-2xl border-2 border-border bg-white">
              <div className="flex items-center justify-between border-b-2 border-border bg-primary px-5 py-3.5 text-primary-foreground">
                <span className="flex items-center gap-2 font-heading text-sm font-extrabold">
                  <HelpCircle className="size-4" aria-hidden />
                  Questions to ask Entrepreneur
                </span>
                <span className="rounded bg-white/20 px-2 py-0.5 font-mono text-[11px] font-bold">
                  {questionItems.filter((i) => checkedItems.includes(i)).length}/
                  {questionItems.length}
                </span>
              </div>
              <ul className="divide-y divide-border/70 p-3 sm:p-4">
                {questionItems.map((text) => {
                  const checked = checkedItems.includes(text);
                  return (
                    <li key={text}>
                      <button
                        type="button"
                        onClick={() => toggleChecked(text)}
                        aria-pressed={checked}
                        className="flex w-full cursor-pointer items-start gap-3 rounded-lg px-2.5 py-2.5 text-left text-xs leading-relaxed transition-colors hover:bg-muted/70 sm:text-sm"
                      >
                        <span
                          className={`mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded border-2 transition-colors ${
                            checked
                              ? "border-primary bg-primary text-white"
                              : "border-primary/40 bg-white text-primary"
                          }`}
                        >
                          {checked ? (
                            <Check className="size-3" aria-hidden />
                          ) : (
                            <ArrowRight className="size-3" aria-hidden />
                          )}
                        </span>
                        <span
                          className={
                            checked ? "text-muted-foreground line-through" : "text-foreground/90"
                          }
                        >
                          {text}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ==========================================================================
   5. HORIZONTAL 4-STEP HIGH-CONTRAST ROADMAP — EXPECTED TIMELINE
   ========================================================================== */
function ExpectedTimelineSection() {
  const reduce = useReducedMotion();
  const milestones = [
    {
      badge: "check",
      stage: "Phase 01",
      time: "Today",
      description: "Verification submitted — Upload your credit score to proceed",
      badgeClass: "bg-primary text-primary-foreground",
      accentBar: "bg-primary",
    },
    {
      badge: "2",
      stage: "Phase 02",
      time: "1–2 Business Days",
      description:
        "Welcome Call — Q&A and overview to help you understand the partnership workflow.",
      badgeClass: "bg-navy text-white",
      accentBar: "bg-navy",
    },
    {
      badge: "3",
      stage: "Phase 03",
      time: "Within 1 Week",
      description: "Zoom meeting scheduled with matched entrepreneur",
      badgeClass: "bg-primary text-primary-foreground",
      accentBar: "bg-primary",
    },
    {
      badge: "4",
      stage: "Phase 04",
      time: "Finalize",
      description: "Sign Partnership Agreement — Start earning",
      badgeClass: "bg-disclosure-border text-white",
      accentBar: "bg-disclosure-border",
    },
  ];

  return (
    <section
      id="timeline"
      className="scroll-mt-24 border-y-4 border-primary bg-navy py-16 text-white lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-md bg-primary px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.18em] text-primary-foreground">
            <Calendar className="size-3.5" aria-hidden />
            Typical Schedule
          </span>
          <h2 className="mt-2.5 font-hero text-2xl font-extrabold uppercase tracking-tight text-white sm:text-3xl">
            Expected Timeline
          </h2>
        </Reveal>

        {/* Horizontal 4-Col High-Contrast Solid White Cards with Connecting Track */}
        <div className="relative mt-9">
          <div
            aria-hidden
            className="absolute inset-x-10 top-6 hidden h-1 rounded-full bg-primary/45 lg:block"
          />
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {milestones.map(({ badge, stage, time, description, badgeClass, accentBar }, i) => (
              <motion.li
                key={time}
                initial={reduce ? { opacity: 1 } : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                whileHover={reduce ? {} : { y: -4 }}
                transition={{ duration: 0.45, delay: i * 0.08, ease }}
                className="relative flex flex-col overflow-hidden rounded-2xl border-2 border-white bg-white text-navy"
              >
                <div className={`h-1.5 w-full ${accentBar}`} />
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex size-10 shrink-0 items-center justify-center rounded-xl font-mono text-sm font-black ${badgeClass}`}
                    >
                      {badge === "check" ? <Check className="size-5" aria-hidden /> : badge}
                    </span>
                    <span className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-muted-foreground">
                      {stage}
                    </span>
                  </div>
                  <h3 className="mt-4 font-heading text-base font-extrabold text-navy">{time}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-foreground/85">{description}</p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>

        <p className="mt-6 text-center text-xs italic text-white/80">
          Matching, lender approval and funding timelines vary.
        </p>
      </div>
    </section>
  );
}

/* ==========================================================================
   6. UNIFIED REMINDERS & SUPPORT CONCIERGE SECTION
   ========================================================================== */
function RemindersAndSupportSection() {
  const [copiedPhone, setCopiedPhone] = useState(false);

  const reminders = [
    "Both you and the entrepreneur must mutually agree to work together",
    "Take your time to ask questions and feel comfortable with the partnership",
    "We will guide you through the entire process",
    "There's no obligation to proceed if you're not completely satisfied",
  ];

  async function handleCopyPhone() {
    try {
      await navigator.clipboard.writeText("(720) 310-2748");
      setCopiedPhone(true);
      window.setTimeout(() => setCopiedPhone(false), 2000);
    } catch {
      setCopiedPhone(false);
    }
  }

  return (
    <section className="bg-muted py-14 lg:py-16">
      <div className="mx-auto max-w-6xl space-y-8 px-4 sm:px-6 lg:px-8">
        {/* Compact 4-Column Important Reminders */}
        <Reveal>
          <div className="rounded-2xl border-2 border-disclosure-border/50 bg-disclosure p-5 sm:p-6">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg bg-disclosure-border text-white">
                <ShieldCheck className="size-5" aria-hidden />
              </span>
              <h2 className="font-hero text-xl font-extrabold uppercase tracking-tight text-navy sm:text-2xl">
                Important Reminders
              </h2>
            </div>

            <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {reminders.map((text) => (
                <li
                  key={text}
                  className="flex items-start gap-2.5 rounded-xl border-2 border-disclosure-border/30 bg-white p-3.5 text-xs font-semibold leading-relaxed text-navy"
                >
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
                  <span>{text}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        {/* Sleek Unified Support Banner */}
        <Reveal delay={0.06}>
          <div className="overflow-hidden rounded-2xl border-2 border-navy bg-white">
            <div className="grid lg:grid-cols-12">
              <div className="flex flex-col justify-center bg-navy p-6 text-white sm:p-8 lg:col-span-5">
                <span className="inline-flex w-fit items-center gap-1.5 rounded-md bg-primary px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.18em] text-primary-foreground">
                  <Phone className="size-3" aria-hidden />
                  Advisor Support
                </span>
                <h2 className="mt-3 font-hero text-2xl font-extrabold uppercase tracking-tight text-white">
                  Questions or Concerns?
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-white/85">
                  We&apos;re here to help throughout your entire Credit Partner Journey
                </p>
              </div>

              <div className="grid divide-y-2 divide-border sm:grid-cols-2 sm:divide-x-2 sm:divide-y-0 lg:col-span-7">
                {/* Phone Support */}
                <div className="flex flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center gap-2.5">
                      <span className="inline-flex size-9 items-center justify-center rounded-lg bg-navy text-white">
                        <Phone className="size-4" aria-hidden />
                      </span>
                      <h3 className="font-heading text-base font-extrabold text-navy">
                        Phone Support
                      </h3>
                    </div>
                    <a
                      href="tel:+17203102748"
                      className="mt-3 block font-heading text-2xl font-black tracking-tight text-primary hover:underline"
                    >
                      (720) 310-2748
                    </a>
                    <p className="mt-1 text-xs font-medium text-muted-foreground">
                      9am – 5pm ET, Monday – Friday
                    </p>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={handleCopyPhone}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border-2 border-navy bg-white px-3 py-1.5 text-xs font-bold text-navy transition-colors hover:bg-navy hover:text-white"
                    >
                      {copiedPhone ? (
                        <>
                          <Check className="size-3.5 text-primary" aria-hidden /> Number Copied
                        </>
                      ) : (
                        <>
                          <Copy className="size-3.5" aria-hidden /> Copy Number
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Response Time */}
                <div className="flex flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center gap-2.5">
                      <span className="inline-flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                        <Clock className="size-4" aria-hidden />
                      </span>
                      <h3 className="font-heading text-base font-extrabold text-navy">
                        Response Time
                      </h3>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-foreground/85">
                      We typically respond to all inquiries within 4–6 hours during business hours.
                    </p>
                  </div>

                  <div className="mt-4">
                    <Link
                      to="/support"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-3.5 py-2 font-heading text-xs font-extrabold uppercase tracking-wider text-primary-foreground transition-colors hover:bg-navy"
                    >
                      Visit Support Center
                      <ArrowRight className="size-3.5" aria-hidden />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function FloatingJumpToForm({ visible }: { visible: boolean }) {
  const reduce = useReducedMotion();
  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          href="#verification-form"
          initial={reduce ? { opacity: 1 } : { opacity: 0, y: 20, scale: 0.92 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={reduce ? { opacity: 0 } : { opacity: 0, y: 20, scale: 0.92 }}
          whileHover={reduce ? {} : { y: -2 }}
          whileTap={reduce ? {} : { scale: 0.97 }}
          transition={springSnappy}
          className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full border-2 border-white bg-primary px-4 py-2.5 font-heading text-xs font-extrabold uppercase tracking-wider text-primary-foreground transition-colors hover:bg-navy"
        >
          <Upload className="size-3.5" aria-hidden />
          Upload Credit Score
          <ArrowUp className="size-3.5" aria-hidden />
        </motion.a>
      )}
    </AnimatePresence>
  );
}

function ImportantDisclosure() {
  return (
    <section className="border-t-2 border-border bg-white py-10 md:py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="rounded-xl border-2 border-disclosure-border/35 border-l-4 border-l-disclosure-border bg-disclosure p-5 text-sm leading-relaxed text-foreground sm:p-6">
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

function VerificationFooter() {
  return (
    <footer className="border-t-2 border-border bg-muted">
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

        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-navy">Useful Links</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <Link to="/" className="text-muted-foreground transition-colors hover:text-primary">
                Home
              </Link>
            </li>
            <li>
              <a
                href="/#work"
                className="text-muted-foreground transition-colors hover:text-primary"
              >
                How This Works
              </a>
            </li>
            <li>
              <a
                href="/#why"
                className="text-muted-foreground transition-colors hover:text-primary"
              >
                What You Get
              </a>
            </li>
            <li>
              <Link
                to="/referral-program"
                className="text-muted-foreground transition-colors hover:text-primary"
              >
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
              <Link
                to="/support"
                className="text-muted-foreground transition-colors hover:text-primary"
              >
                Support
              </Link>
            </li>
            <li>
              <Link
                to="/ftc-disclosures"
                className="text-muted-foreground transition-colors hover:text-primary"
              >
                FTC Disclosures
              </Link>
            </li>
            <li>
              <Link
                to="/privacy-policy"
                className="text-muted-foreground transition-colors hover:text-primary"
              >
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link
                to="/dispute-resolution"
                className="text-muted-foreground transition-colors hover:text-primary"
              >
                Dispute Resolution
              </Link>
            </li>
            <li>
              <Link
                to="/terms-of-use"
                className="text-muted-foreground transition-colors hover:text-primary"
              >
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
