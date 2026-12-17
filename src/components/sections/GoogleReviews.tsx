import { ExternalLink } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { GoogleGIcon, StarRating } from "@/components/ui/brand-logo";
import { cn } from "@/lib/utils";

/**
 * Compact Google Reviews section displaying 2 real Google Maps reviews from SMB Électricité (5,0/5 · 49 avis).
 */

export const GOOGLE_MAPS_URL =
  "https://www.google.com/maps/place/SMB+%C3%89lectricit%C3%A9/@48.8669381,2.3941059,17z/data=!4m16!1m9!3m8!1s0x47e66de11a64bcab:0x91ca6c1f45bb5579!2zU01CIMOJbGVjdHJpY2l0w6k!8m2!3d48.8669381!4d2.3941059!9m1!1b1!16s%2Fg%2F11l6snqmkk!3m5!1s0x47e66de11a64bcab:0x91ca6c1f45bb5579!8m2!3d48.8669381!4d2.3941059!16s%2Fg%2F11l6snqmkk?entry=ttu";

interface RealGoogleReview {
  name: string;
  initials: string;
  meta: string;
  date: string;
  service: string;
  quote: string;
  avatarBg: string;
}

const FEATURED_REVIEWS: RealGoogleReview[] = [
  {
    name: "Émilie M",
    initials: "EM",
    meta: "8 avis · Visité en mai",
    date: "Il y a 1 mois",
    service: "Mise aux normes & Chauffe-eau",
    quote:
      "Super artisan ! Je l'ai contacté une première fois pour mettre mon compteur aux normes, travail impeccable. Bons conseils. Intervention rapide. Il m'a dépannée une seconde fois pour le changement d'un chauffe-eau en urgence. Si vous cherchez un artisan sérieux et honnête, c'est lui !",
    avatarBg: "bg-[#dce8f3] text-[#2a567e]",
  },
  {
    name: "Amel BERRICHE",
    initials: "AB",
    meta: "Local Guide · 48 avis",
    date: "Avis Google",
    service: "Rénovation d'appartement",
    quote:
      "Nous avons acheté un appartement avec toute l'électricité à refaire et à mettre aux normes. Halim a pris le chantier en main et nous a donné beaucoup d'idées et d'astuces. Devis raisonnable et délais respectés. Nous avons pu emménager dans les temps. On recommande les yeux fermés !",
    avatarBg: "bg-[#e3edf6] text-[#2a567e]",
  },
];

export function GoogleReviews() {
  const reduce = useReducedMotion();

  return (
    <section
      id="avis"
      aria-labelledby="avis-heading"
      className="bg-[#e9f1f8] py-10 sm:py-14"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Compact top header + Google 5,0/5 summary pill */}
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
          <div>
            <p className="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-primary uppercase">
              <span className="h-px w-6 bg-primary" aria-hidden="true" />
              Avis Clients Google
            </p>
            <h2
              id="avis-heading"
              className="mt-2 text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl"
            >
              Noté 5,0/5 sur Google par nos clients
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4 rounded-2xl border border-[#d3e2ef] bg-white px-4 py-3 shadow-xs">
            <div className="flex items-center gap-2.5">
              <GoogleGIcon className="size-6" />
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="font-display text-lg font-extrabold text-foreground">
                    5,0/5
                  </span>
                  <StarRating count={5} />
                </div>
                <p className="text-xs text-muted-foreground">
                  49 avis · 100 % 5★
                </p>
              </div>
            </div>
            <span
              className="hidden h-8 w-px bg-slate-200 sm:block"
              aria-hidden="true"
            />
            <a
              href={GOOGLE_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-3 py-1.5 text-xs font-semibold text-primary transition-colors hover:bg-primary hover:text-white"
            >
              <span>Voir les 49 avis</span>
              <ExternalLink className="size-3" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* 2 compact real review cards side-by-side */}
        <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-2">
          {FEATURED_REVIEWS.map((review, index) => (
            <motion.figure
              key={review.name}
              initial={{ opacity: 0, y: reduce ? 0 : 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: reduce ? 0.01 : 0.4,
                delay: reduce ? 0 : index * 0.08,
              }}
              className="flex flex-col justify-between rounded-2xl border border-[#d6e4f0] bg-white p-5 shadow-xs transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-0.5 hover:border-primary/35 hover:shadow-md hover:shadow-slate-900/5"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <StarRating count={5} />
                    <span className="rounded-md bg-accent px-2 py-0.5 text-[11px] font-semibold text-primary">
                      {review.service}
                    </span>
                  </div>
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-medium text-slate-400">
                    <span>{review.date}</span>
                    <GoogleGIcon className="size-3.5" />
                  </div>
                </div>

                <blockquote className="mt-3">
                  <p className="text-sm leading-relaxed text-slate-700">
                    &laquo;&nbsp;{review.quote}&nbsp;&raquo;
                  </p>
                </blockquote>
              </div>

              <figcaption className="mt-4 flex items-center gap-3 border-t border-slate-100 pt-3.5">
                <Avatar className="size-8 ring-2 ring-slate-100">
                  <AvatarFallback
                    className={cn("text-xs font-bold", review.avatarBg)}
                  >
                    {review.initials}
                  </AvatarFallback>
                </Avatar>
                <div className="leading-tight">
                  <cite className="block text-sm font-bold text-foreground not-italic">
                    {review.name}
                  </cite>
                  <span className="text-xs font-medium text-muted-foreground">
                    {review.meta}
                  </span>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
