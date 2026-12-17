import { Clock, MapPin, Phone, ShieldCheck } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import heroElectricianImg from "@/assets/images/hero-electrician.jpg";
import { buttonVariants } from "@/components/ui/button";
import { GoogleGIcon, StarRating } from "@/components/ui/brand-logo";
import { MotionButton } from "@/components/ui/motion-button";
import { cn } from "@/lib/utils";

/**
 * Adapted from 21st.dev Hero Section (@ravikatiyar162/components/hero-section-2, id 5260)
 * Tailored with SMB Électricité's real Google Maps data (5,0/5 on 49 reviews, Paris 20e, Lun–Sam 07h30–19h30).
 */

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function HeroSection() {
  const reduce = useReducedMotion();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: reduce ? 0 : 0.1,
        delayChildren: reduce ? 0 : 0.05,
      },
    },
  };

  const itemVariants = {
    hidden: { y: reduce ? 0 : 18, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: reduce ? 0.01 : 0.5, ease: EASE_OUT },
    },
  };

  return (
    <motion.section
      id="top"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-white"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      {/* Subtle architectural slate-blue glow strictly along top-left margin */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -left-32 size-[460px] rounded-full bg-[radial-gradient(circle,rgba(42,86,126,0.06)_0%,rgba(93,137,176,0.02)_45%,transparent_72%)]"
      />

      <div className="mx-auto flex w-full max-w-7xl flex-col lg:min-h-[640px] lg:flex-row">
        {/* Left side: Conversion copy & dual CTA */}
        <div className="relative z-10 flex w-full flex-col justify-between px-4 pt-10 pb-10 sm:px-6 sm:pt-14 sm:pb-12 lg:w-[57%] lg:py-16 lg:pr-12 lg:pl-8">
          <div>
            {/* Real Trust Badge: Google 5,0/5 · 49 avis */}
            <motion.div variants={itemVariants}>
              <a
                href="#avis"
                className="group inline-flex items-center gap-2.5 rounded-full border border-slate-200/90 bg-slate-50/90 px-3.5 py-1.5 shadow-2xs transition-[color,background-color,border-color] duration-200 hover:border-primary/30 hover:bg-accent/60"
              >
                <GoogleGIcon className="size-4" />
                <StarRating count={5} />
                <span className="text-xs font-bold text-foreground sm:text-sm">
                  5,0/5
                </span>
                <span className="h-3.5 w-px bg-slate-200" aria-hidden="true" />
                <span className="text-xs font-medium whitespace-nowrap text-muted-foreground group-hover:text-primary">
                  49 avis Google
                  <span className="hidden sm:inline"> · 100 % 5★</span>
                </span>
              </a>
            </motion.div>

            {/* Main headline */}
            <motion.h1
              id="hero-heading"
              variants={itemVariants}
              className="mt-6 text-4xl font-extrabold leading-[1.08] tracking-tight text-foreground sm:text-5xl lg:text-[54px]"
            >
              Votre électricien de confiance{" "}
              <span className="text-primary">à Paris</span>
            </motion.h1>

            {/* Signature accent bar from 21st.dev hero-section-2 */}
            <motion.div
              variants={itemVariants}
              className="my-6 h-1 w-20 rounded-full bg-gradient-to-r from-primary to-brand-sky"
              aria-hidden="true"
            />

            {/* Reassuring subtitle tailored to real reviews */}
            <motion.p
              variants={itemVariants}
              className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg"
            >
              Artisan basé à{" "}
              <strong className="font-semibold text-foreground">
                Paris 20e
              </strong>
              , SMB Électricité intervient pour vos dépannages, recherches de
              panne, mises aux normes{" "}
              <strong className="font-semibold text-foreground">
                NF C 15-100
              </strong>{" "}
              et rénovations complètes d&apos;appartements et locaux
              commerciaux.{" "}
              <span className="text-foreground">
                Devis juste, gratuit et délais respectés.
              </span>
            </motion.p>

            {/* Double CTA */}
            <motion.div
              variants={itemVariants}
              className="mt-8 flex flex-col items-stretch gap-3.5 sm:flex-row sm:items-center"
            >
              <MotionButton
                label="Demander un devis gratuit"
                href="#contact"
                className="w-full sm:w-auto"
              />

              <a
                href="tel:+33678714920"
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "h-[54px] rounded-full border-slate-200 px-6 text-sm font-semibold text-foreground shadow-2xs hover:border-primary/40 hover:bg-accent hover:text-primary"
                )}
              >
                <Phone className="size-4 text-primary" aria-hidden="true" />
                <span>Appeler le 06 78 71 49 20</span>
              </a>
            </motion.div>
          </div>

          {/* Bottom quick facts row with real location & hours */}
          <motion.div
            variants={itemVariants}
            className="mt-10 grid grid-cols-1 gap-3 border-t border-slate-100 pt-6 text-xs font-medium text-slate-600 sm:grid-cols-3 sm:gap-4"
          >
            <div className="flex items-center gap-2.5">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-accent text-primary">
                <Clock className="size-4" aria-hidden="true" />
              </span>
              <span>Lun – Sam · 07h30 – 19h30</span>
            </div>
            <div className="flex items-center gap-2.5">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-accent text-primary">
                <MapPin className="size-4" aria-hidden="true" />
              </span>
              <span>Basé à Paris 20e</span>
            </div>
            <div className="flex items-center gap-2.5">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-accent text-primary">
                <ShieldCheck className="size-4" aria-hidden="true" />
              </span>
              <span>Garantie décennale &amp; NF C 15-100</span>
            </div>
          </motion.div>
        </div>

        {/* Right side: Editorial NanoBanana3 visual with diagonal clip-path animation on desktop */}
        <div className="relative px-4 pb-10 sm:px-6 lg:w-[43%] lg:px-0 lg:pb-0">
          {/* Mobile / tablet clean framed card: portrait framing showing face + hands + wall outlet unobstructed */}
          <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-md lg:hidden">
            <img
              src={heroElectricianImg}
              alt="Électricien SMB Électricité en intervention sur une prise dans un appartement haussmannien parisien"
              className="aspect-[4/5] w-full object-cover object-[center_60%]"
              loading="eager"
            />
            <div className="flex items-center justify-between border-t border-slate-100 bg-white px-4 py-3">
              <div>
                <p className="text-xs font-bold text-foreground">
                  Halim · Artisan électricien à Paris 20e
                </p>
                <p className="text-[11px] text-muted-foreground">
                  Diagnostic honnête · Tarifs justes · Délais tenus
                </p>
              </div>
              <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                <ShieldCheck className="size-4" aria-hidden="true" />
              </span>
            </div>
          </div>

          {/* Desktop split-screen diagonal clip-path hero visual */}
          <motion.div
            className="relative hidden h-full min-h-[620px] w-full overflow-hidden lg:block"
            initial={
              reduce
                ? { clipPath: "polygon(12% 0, 100% 0, 100% 100%, 0% 100%)" }
                : { clipPath: "polygon(100% 0, 100% 0, 100% 100%, 100% 100%)" }
            }
            animate={{
              clipPath: "polygon(12% 0, 100% 0, 100% 100%, 0% 100%)",
            }}
            transition={{ duration: reduce ? 0.01 : 0.95, ease: EASE_OUT }}
          >
            <img
              src={heroElectricianImg}
              alt="Électricien SMB Électricité effectuant un contrôle électrique dans un appartement parisien moderne"
              className="h-full w-full object-cover object-top"
              loading="eager"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/35 via-transparent to-transparent"
            />
            <div className="absolute right-6 bottom-6 left-14 flex items-center justify-between rounded-2xl border border-white/70 bg-white/94 px-4 py-3 shadow-lg shadow-slate-900/10 backdrop-blur-md">
              <div>
                <p className="text-xs font-bold text-foreground">
                  Halim · Artisan électricien à Paris 20e
                </p>
                <p className="mt-0.5 text-[11px] text-muted-foreground">
                  Diagnostic honnête · Tarifs justes · Délais tenus
                </p>
              </div>
              <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary text-white shadow-xs">
                <ShieldCheck className="size-4.5" aria-hidden="true" />
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}
