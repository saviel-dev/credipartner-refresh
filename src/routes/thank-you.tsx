import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useReducedMotion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { Eyebrow, Reveal, VideoFrame } from "@/components/landing/shared";

const SITE = "https://creditpartnerpro.com";

export const Route = createFileRoute("/thank-you")({
  head: () => ({
    meta: [
      { title: "Thank You — Credit Partner Pro" },
      { name: "description", content: "Continue to the next step in your Credit Partner Pro application." },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:title", content: "Thank You — Credit Partner Pro" },
      { property: "og:description", content: "Continue to the next step in your Credit Partner Pro application." },
      { property: "og:url", content: `${SITE}/thank-you` },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Thank You — Credit Partner Pro" },
      { name: "twitter:description", content: "Continue to the next step in your Credit Partner Pro application." },
    ],
    links: [{ rel: "canonical", href: `${SITE}/thank-you` }],
  }),
  component: ThankYou,
});

function ThankYou() {
  const reduce = useReducedMotion();
  return (
    <main className="min-h-screen bg-slate-fade px-4 py-20">
      <div className="mx-auto max-w-4xl text-center">
        <motion.div
          initial={reduce ? false : { scale: 0, rotate: -90 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 0.55, type: "spring" }}
          className="mx-auto mb-6 inline-flex size-16 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-cta"
        >
          <CheckCircle2 className="size-8" aria-hidden />
        </motion.div>
        <Reveal>
          <Eyebrow>Next step</Eyebrow>
          <h1 className="mt-3 font-hero text-4xl font-extrabold uppercase tracking-tight text-navy sm:text-5xl">Book Welcome Call</h1>
        </Reveal>
        <Reveal delay={0.15} className="mt-10"><VideoFrame /></Reveal>
        <Link to="/" className="mt-10 inline-block text-sm font-semibold text-navy underline-offset-4 hover:underline">Home</Link>
      </div>
    </main>
  );
}
