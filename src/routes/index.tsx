import { createFileRoute } from "@tanstack/react-router";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import {
  Ban, BadgeCheck, Briefcase, Building2, Check, Clock, CreditCard, FileSignature, Gavel, KeyRound, Landmark,
  Lock, Mail, MapPin, Phone, PiggyBank, Scale, ShieldCheck, Users, Wallet, XCircle, Zap,
} from "lucide-react";
import { CtaButton, Disclaimer, Eyebrow, LOGO_URL, Reveal, VideoFrame } from "@/components/landing/shared";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Credit Partner Pro — Turn Your Credit Into Monthly Income" },
      { name: "description", content: "If your credit score is 680 or higher, we may match you with an entrepreneur reviewed for program eligibility." },
      { property: "og:title", content: "Credit Partner Pro — Turn Your Credit Into Monthly Income" },
      { property: "og:description", content: "Connecting credit partners with entrepreneurs through structured, responsible partnerships." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const SITE = "https://creditpartnerpro.com";
const ease = [0.22, 1, 0.36, 1] as const;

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
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border/70 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a href="#top" className="shrink-0"><img src={LOGO_URL} alt="Credit Partner Pro" className="h-9 w-auto" /></a>
        <nav className="hidden items-center gap-7 text-sm font-semibold text-navy md:flex">
          <a href="#work" className="transition-colors hover:text-primary">How This Works</a>
          <a href="#why" className="transition-colors hover:text-primary">What You Get</a>
          <a href="#protection" className="transition-colors hover:text-primary">Protection</a>
        </nav>
        <CtaButton className="px-5 py-2.5 text-xs" />
      </div>
    </header>
  );
}

function Hero() {
  const reduce = useReducedMotion();
  const container: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } };
  const item: Variants = reduce
    ? { hidden: { opacity: 1 }, show: { opacity: 1 } }
    : { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } } };
  const tags = [
    { label: "Zero Fees", Icon: Wallet, cls: "-left-4 top-6 animate-float-a", d: 1.1 },
    { label: "680+ Credit", Icon: CreditCard, cls: "-right-4 top-1/3 animate-float-b", d: 1.3 },
    { label: "1–2 Business Days", Icon: Clock, cls: "left-8 -bottom-5 animate-float-a", d: 1.5 },
  ];
  return (
    <section id="top" className="relative overflow-hidden pt-28 pb-24 lg:pt-36">
      <div aria-hidden className="pointer-events-none absolute -top-32 right-0 size-[520px] rounded-full bg-primary/10 blur-3xl" />
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.div variants={item}><Eyebrow>Credit Partner Program</Eyebrow></motion.div>
          <motion.h1 variants={item} className="mt-4 font-hero text-4xl font-extrabold uppercase leading-[1.05] tracking-tight text-navy sm:text-5xl xl:text-6xl">
            Turn Your Credit Into a <span className="text-primary">$2,500 – $6,000</span> Monthly Income
          </motion.h1>
          <motion.div variants={item}><Disclaimer className="mt-3" /></motion.div>
          <motion.p variants={item} className="mt-5 max-w-xl text-lg leading-relaxed text-hero-body">
            If your credit score is 680 or higher, we may match you with an entrepreneur who has been reviewed for program eligibility.
          </motion.p>
          <motion.ul variants={item} className="mt-6 space-y-3">
            {["Zero upfront investment required", "No sales pressure or cold calling", "Initial Eligibility Review: Approximately 1–2 Business Days"].map((t) => (
              <li key={t} className="flex items-start gap-3 text-foreground">
                <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary"><Check className="size-3.5" aria-hidden /></span>
                <span className="font-medium">{t}</span>
              </li>
            ))}
          </motion.ul>
          <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-5">
            <CtaButton />
            <a href={`${SITE}/how-we-estimate-potential-earnings/`} className="text-sm font-semibold text-navy underline-offset-4 hover:underline">How We Estimate Potential Earnings</a>
          </motion.div>
          <motion.div variants={item} className="mt-10 grid max-w-md grid-cols-2 gap-6 border-t border-border pt-6">
            {[["680+", "Your Credit Score"], ["$2,500", "Limited Time Offer"]].map(([v, l]) => (
              <div key={l}>
                <motion.p
                  initial={reduce ? false : { clipPath: "inset(0 100% 0 0)" }}
                  animate={{ clipPath: "inset(0 0% 0 0)" }}
                  transition={{ duration: 0.9, delay: 0.6, ease }}
                  className="font-heading text-3xl font-extrabold text-navy"
                >{v}</motion.p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-[0.15em] text-hero-muted">{l}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>

        <div className="relative">
          <div aria-hidden className="absolute inset-x-8 -top-8 -bottom-12 overflow-hidden rounded-3xl bg-primary">
            <svg viewBox="0 0 400 60" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-16 w-full">
              <path d="M0 30 Q100 0 200 30 T400 30 V60 H0Z" className="fill-background stroke-primary" strokeWidth="2" />
            </svg>
          </div>
          <motion.div
            className="relative"
            initial={reduce ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease }}
          >
            <VideoFrame />
          </motion.div>
          {tags.map(({ label, Icon, cls, d }) => (
            <motion.div
              key={label}
              aria-hidden
              initial={reduce ? false : { opacity: 0, scale: 0.7, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 18, delay: d }}
              className={`absolute ${cls.split(" ").slice(0, 2).join(" ")} hidden sm:block`}
            >
              <div className={`${cls.split(" ")[2]} flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-bold text-navy shadow-lift`}>
                <Icon className="size-4 text-primary" /> {label}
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
    { t: "Credit Only", d: "No cash investment required", Icon: CreditCard },
    { t: "Stress-Free", d: "No sales or cold calling", Icon: Ban },
    { t: "Zero Fees", d: "No startup costs or charges", Icon: Wallet },
    { t: "Flexible", d: "approximately 1–2 hours per week", Icon: Clock },
  ];
  return (
    <section id="why" className="bg-slate-fade py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-3xl text-center">
          <Eyebrow>What You Get</Eyebrow>
          <h2 className="mt-3 font-hero text-3xl font-extrabold uppercase tracking-tight text-navy sm:text-4xl">Why Choose Credit Partnership?</h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">Experience the simplest way to turn your excellent credit into potential monthly earnings.</p>
        </Reveal>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map(({ t, d, Icon }, i) => (
            <motion.div
              key={t}
              initial={reduce ? { opacity: 1 } : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6, delay: i * 0.16, ease }}
              className="group relative overflow-hidden rounded-2xl border border-border bg-card p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
            >
              <div aria-hidden className={`absolute inset-x-0 top-0 h-1 ${i % 2 ? "bg-accent-navy" : "bg-accent-green"}`} />
              <span aria-hidden className="absolute right-5 top-3 font-heading text-6xl font-extrabold text-ghost-number">0{i + 1}</span>
              <div className="relative inline-flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary"><Icon className="size-6" aria-hidden /></div>
              <h3 className="relative mt-5 font-heading text-xl font-bold text-navy">{t}</h3>
              <p className="relative mt-2 leading-relaxed text-muted-foreground">{d}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Advances() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center">
          <p className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-primary"><Zap className="size-3.5" aria-hidden /> Limited Time Offer: Receive $2,500 in Advances</p>
          <h2 className="mt-5 font-hero text-3xl font-extrabold uppercase tracking-tight text-navy sm:text-4xl">Get Started Today</h2>
        </Reveal>
        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {[["$500", "Contract Signing Advance"], ["$2,000", "First Funding Advance"]].map(([v, l], i) => (
            <Reveal key={l} delay={i * 0.12}>
              <div className="relative overflow-hidden rounded-2xl border border-border bg-card p-10 text-center shadow-lift">
                <div aria-hidden className={`absolute inset-x-0 top-0 h-1 ${i ? "bg-accent-navy" : "bg-accent-green"}`} />
                <p className="font-heading text-5xl font-extrabold text-primary">{v}</p>
                <p className="mt-3 text-sm font-bold uppercase tracking-[0.15em] text-navy">{l}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-10 flex flex-col items-center gap-3"><CtaButton /><Disclaimer /></Reveal>
      </div>
    </section>
  );
}

function Process() {
  const reduce = useReducedMotion();
  const steps = [
    { t: "Book Welcome Call", Icon: Phone },
    { t: "Quick Credit Verification", Icon: BadgeCheck },
    { t: "eSign Agreement", Icon: FileSignature },
    { t: "Welcome Call", Icon: Users },
    { t: "Qualification Confirmed", Icon: ShieldCheck },
    { t: "Zoom Match Meeting", Icon: Briefcase },
    { t: "Funding Process Support", Icon: Landmark },
  ];
  const container: Variants = { hidden: reduce ? {} : { opacity: 0, y: 32 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, staggerChildren: 0.14 } } };
  const item: Variants = reduce ? { hidden: {}, show: {} } : { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease } } };
  return (
    <section id="work" className="bg-navy py-24 text-navy-foreground">
      <motion.div variants={container} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.05, margin: "-40px" }} className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div variants={item} className="mx-auto max-w-3xl text-center">
          <Eyebrow className="text-primary-foreground/70">How This Works</Eyebrow>
          <h2 className="mt-3 font-hero text-3xl font-extrabold uppercase tracking-tight sm:text-4xl">How the Credit Partner Process Works</h2>
          <p className="mt-4 text-lg leading-relaxed text-navy-foreground/80">The process is designed to ensure that each candidate understands the opportunity, completes the required verification steps, and reviews the partnership structure before moving forward.</p>
        </motion.div>
        <ol className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(({ t, Icon }, i) => (
            <motion.li key={t} variants={item} className="rounded-2xl border border-navy-foreground/15 bg-navy-foreground/5 p-6 transition-colors hover:bg-navy-foreground/10">
              <div className="flex items-center justify-between">
                <span className="inline-flex size-11 items-center justify-center rounded-xl bg-primary text-primary-foreground"><Icon className="size-5" aria-hidden /></span>
                <span className="font-heading text-4xl font-extrabold text-navy-foreground/20">{i + 1}</span>
              </div>
              <h3 className="mt-5 font-heading text-lg font-bold">{t}</h3>
            </motion.li>
          ))}
        </ol>
        <motion.p variants={item} className="mt-10 text-center text-sm italic text-navy-foreground/70">Matching, lender approval and funding timelines vary.</motion.p>
      </motion.div>
    </section>
  );
}

function Asset() {
  const reduce = useReducedMotion();
  const points = [
    { t: "Monthly Semi-Passive Compensation", d: "Qualified Credit Partners may earn monthly compensation according to written partnership terms.", Icon: PiggyBank },
    { t: "No Cash Investment Required", d: "The opportunity does not require you to invest cash capital into the business.", Icon: Wallet },
    { t: "No Business Operations", d: "Credit Partners do not manage day-to-day operations or make business decisions.", Icon: Building2 },
    { t: "Structured Written Terms", d: "Responsibilities, compensation, and protections are governed by written partnership terms", Icon: FileSignature },
    { t: "Professional Partnership Model", d: "This is a structured business model—not an informal arrangement or casual referral relationship.", Icon: Briefcase },
    { t: "Designed for People With Strong Credit", d: "The opportunity is specifically intended for candidates with a strong credit profile", Icon: CreditCard },
  ];
  const container: Variants = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { delayChildren: 0.08, staggerChildren: 0.1 } } };
  const item: Variants = reduce ? { hidden: { opacity: 1 }, show: { opacity: 1 } } : { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } } };
  return (
    <section className="relative overflow-hidden py-24">
      <div aria-hidden className="pointer-events-none absolute -left-40 top-20 size-[420px] rounded-full bg-navy/10 blur-3xl" />
      <motion.div variants={container} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.1 }} className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div variants={item} className="max-w-3xl">
          <Eyebrow>The Asset</Eyebrow>
          <h2 className="mt-3 font-hero text-3xl font-extrabold uppercase tracking-tight text-navy sm:text-4xl">Your Credit Profile Can Be a Business Asset</h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">Most people only think of credit as something used to apply for personal financing. Credit Partner Pro presents a different approach: for qualified candidates, a strong credit profile may become a valuable asset within a structured business partnership.</p>
        </motion.div>
        <div className="mt-12 grid gap-x-10 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
          {points.map(({ t, d, Icon }) => (
            <motion.div key={t} variants={item} className="flex gap-4">
              <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary"><Icon className="size-5" aria-hidden /></span>
              <div className="min-w-0">
                <h3 className="font-heading text-lg font-bold text-navy">{t}</h3>
                <p className="mt-1.5 leading-relaxed text-muted-foreground">{d}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

function Protection() {
  const items = [
    { t: "Full Financial Indemnification", d: "Your Entrepreneur is contractually obligated to reimburse you for covered financial losses resulting from defaults on personally guaranteed accounts.", Icon: ShieldCheck },
    { t: "Security Interest Over Company Assets", d: "You receive a security interest in designated business assets, providing an additional avenue for recovering losses, subject to applicable creditor priorities.", Icon: Lock },
    { t: "Right to Terminate", d: "If your Entrepreneur fails to meet their obligations, you can terminate the partnership with 30 days’ written notice while retaining your contractual protections.", Icon: XCircle },
    { t: "Limited Liability", d: "Your responsibilities are limited to the guarantees you expressly accept; your Entrepreneur assumes the business’s operational and financial responsibilities under the agreement.", Icon: Scale },
    { t: "Private Binding Arbitration", d: "Contractual disputes can be resolved through private, binding arbitration, potentially avoiding lengthy and expensive court proceedings.", Icon: Gavel },
    { t: "Optional Financial Reserve Account", d: "A dedicated reserve account may be established to help cover loan payments during temporary financial difficulties and protect your credit history.", Icon: PiggyBank },
    { t: "Protection Against Unauthorized Credit Use", d: "Your credit profile may only be used with your authorization, and unauthorized use gives you contractual rights to seek remedies.", Icon: KeyRound },
    { t: "Confidentiality Protection", d: "Your personal and financial information is protected by contractual confidentiality provisions and our Privacy Policy.", Icon: Lock },
    { t: "Federal FCRA Protection", d: "The Fair Credit Reporting Act gives you the right to dispute inaccurate or unauthorized credit reporting and seek corrections or removal when legally justified.", Icon: Landmark },
  ];
  return (
    <section id="protection" className="bg-slate-fade py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-3xl text-center">
          <Eyebrow>Your 9 Levels of Protection</Eyebrow>
          <h2 className="mt-3 font-hero text-3xl font-extrabold uppercase tracking-tight text-navy sm:text-4xl">Your Credit. Your Financial Security. Our Commitment.</h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">At Credit Partner Pro, protecting your credit and financial interests is our top priority. That’s why every partnership is structured around 9 Levels of Protection, combining legally binding agreements, financial safeguards, and federal consumer rights to help minimize risk and give you greater peace of mind.</p>
        </Reveal>
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map(({ t, d, Icon }, i) => (
            <Reveal key={t} delay={(i % 3) * 0.1}>
              <div className="group relative h-full overflow-hidden rounded-2xl border border-border bg-card p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
                <div aria-hidden className={`absolute inset-x-0 top-0 h-1 ${i % 2 ? "bg-accent-navy" : "bg-accent-green"}`} />
                <div className="flex items-center justify-between">
                  <span className="inline-flex size-11 items-center justify-center rounded-xl bg-navy/10 text-navy"><Icon className="size-5" aria-hidden /></span>
                  <span aria-hidden className="font-heading text-5xl font-extrabold text-ghost-number">{i + 1}</span>
                </div>
                <h3 className="mt-4 font-heading text-lg font-bold text-navy">{i + 1}. {t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-primary px-6 py-16 text-center text-primary-foreground shadow-cta sm:px-12">
            <div aria-hidden className="pointer-events-none absolute -right-20 -top-20 size-72 rounded-full bg-primary-foreground/10 blur-2xl" />
            <h2 className="relative font-hero text-3xl font-extrabold uppercase tracking-tight sm:text-4xl">Ready to Put Your Strong Credit to Work?</h2>
            <p className="relative mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-primary-foreground/90">Transform your excellent credit into additional monthly income. Your journey to put your strong credit to work starts with a single click.</p>
            <div className="relative mt-8 flex flex-col items-center gap-3">
              <CtaButton className="bg-background text-navy hover:bg-background/90" />
              <p className="text-xs italic text-primary-foreground/80">Earnings vary and may be zero.</p>
            </div>
          </div>
        </Reveal>
        <Reveal className="mt-10">
          <div className="rounded-xl border-l-4 border-disclosure-border bg-disclosure p-6 text-sm leading-relaxed text-foreground">
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-disclosure-border">Important Disclosure</p>
            <p>Earnings and funding results are not guaranteed. Earnings vary and may be zero. Any earnings amounts shown are estimates based on the Credit Partner compensation structure and potential funding activity and are not promises of individual results. Matching, lender approval, funding amounts and timing are not guaranteed. Participation involves financial and credit risk. See our{" "}
              <a className="font-semibold underline" href={`${SITE}/how-we-estimate-potential-earnings/`}>Earnings Estimate Disclosure</a>,{" "}
              <a className="font-semibold underline" href={`${SITE}/ftc-disclosures/`}>FTC Disclosure</a> and{" "}
              <a className="font-semibold underline" href={`${SITE}/terms-of-use/`}>Terms of Use</a> for additional information.</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  const useful = [["Home", "#top"], ["How This Works", "#work"], ["What You Get", "#why"], ["Referral Program", `${SITE}/referral-program`], ["How We Estimate Potential Earnings", `${SITE}/how-we-estimate-potential-earnings/`]];
  const legal = [["Support", `${SITE}/support`], ["FTC Disclosures", `${SITE}/ftc-disclosures/`], ["Privacy Policy", `${SITE}/privacy-policy/`], ["Dispute Resolution", `${SITE}/dispute-resolution-process/`], ["Terms of Use", `${SITE}/terms-of-use/`]];
  return (
    <footer className="border-t border-border bg-muted">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div>
          <img src={LOGO_URL} alt="Credit Partner Pro" className="h-10 w-auto" loading="lazy" />
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">Connecting credit partners with entrepreneurs through structured, responsible partnerships.</p>
        </div>
        {[["Useful Links", useful], ["Legal", legal]].map(([h, links]) => (
          <div key={h as string}>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-navy">{h as string}</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {(links as string[][]).map(([l, href]) => <li key={l}><a href={href} className="text-muted-foreground transition-colors hover:text-primary">{l}</a></li>)}
            </ul>
          </div>
        ))}
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-navy">Contact Us</p>
          <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
            <li className="flex gap-2"><Phone className="size-4 shrink-0 text-primary" aria-hidden /> (720) 310-2748</li>
            <li className="flex gap-2"><Mail className="size-4 shrink-0 text-primary" aria-hidden /> Support@CreditPartnerPro.com</li>
            <li className="flex gap-2"><MapPin className="size-4 shrink-0 text-primary" aria-hidden /> 5500 Greenwood Plaza Blvd, Suite 130 Greenwood Village, CO 80111</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-6 text-xs text-muted-foreground sm:flex-row sm:justify-between sm:px-6 lg:px-8">
          <p>Copyright © 2026 CreditPartnerPro.com All rights reserved.</p>
          <p><a href={`${SITE}/communications-compliance`} className="hover:text-primary">Communications Compliance Statement</a> | <a href={`${SITE}/business-license`} className="hover:text-primary">See our Business License and Due-Diligence Documents</a></p>
        </div>
      </div>
    </footer>
  );
}
