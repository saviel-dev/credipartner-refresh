import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export const SIGN_UP_URL = "https://creditpartnerpro.com/quick-credit-verification/";
export const LOGO_URL = "https://creditpartnerpro.com/wp-content/uploads/2025/09/CPP-e1759261957999-1-1024x393.png";

export function CtaButton({ children = "Sign Up Now", href = SIGN_UP_URL, className }: { children?: ReactNode; href?: string; className?: string }) {
  return (
    <a
      href={href}
      className={cn(
        "group inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-7 py-3.5 font-heading text-sm font-bold uppercase tracking-wider text-primary-foreground shadow-cta transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary/90 hover:shadow-cta-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
        className,
      )}
    >
      {children}
      <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
    </a>
  );
}

export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? { opacity: 1 } : { opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cn("text-xs font-bold uppercase tracking-[0.2em] text-primary", className)}>{children}</p>;
}

export function Disclaimer({ className }: { className?: string }) {
  return <p className={cn("text-xs italic text-muted-foreground", className)}>Earnings vary and may be zero.</p>;
}

export function VideoFrame({ id = "9nqlr9s389", title = "Credit Partner Pro video" }: { id?: string; title?: string }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-lift">
      <div className="relative aspect-video w-full bg-navy">
        <iframe
          src={`https://fast.wistia.net/embed/iframe/${id}?videoFoam=true&playerColor=1f9d6e`}
          title={title}
          allow="autoplay; fullscreen"
          allowFullScreen
          loading="lazy"
          className="absolute inset-0 size-full"
        />
      </div>
    </div>
  );
}
