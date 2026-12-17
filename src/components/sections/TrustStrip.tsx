import { BadgeCheck, Clock, FileCheck2, ShieldCheck } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

/**
 * Bandeau de réassurance — 4 garanties alignées sur les points forts réels de SMB Électricité
 */

const REASSURANCE_ITEMS = [
  {
    icon: Clock,
    title: "Intervention rapide à Paris",
    description:
      "Disponible du lundi au samedi, de 07h30 à 19h30, à Paris et en proche banlieue.",
  },
  {
    icon: BadgeCheck,
    title: "Diagnostic juste & honnête",
    description:
      "Devis gratuit et transparent : nous ne remplaçons que ce qui est nécessaire.",
  },
  {
    icon: ShieldCheck,
    title: "Garantie décennale",
    description:
      "Travaux d'installation et de rénovation couverts par notre assurance décennale.",
  },
  {
    icon: FileCheck2,
    title: "Certifié NF C 15-100",
    description:
      "Tableaux, compteurs et installations mis en conformité selon la norme en vigueur.",
  },
];

export function TrustStrip() {
  const reduce = useReducedMotion();

  return (
    <section
      aria-label="Nos engagements qualité"
      className="bg-[#eef4f9]"
    >
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-[#cfe0ee]">
          {REASSURANCE_ITEMS.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: reduce ? 0 : 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: reduce ? 0.01 : 0.4,
                  delay: reduce ? 0 : index * 0.06,
                }}
                className="flex items-start gap-3.5 lg:px-6 first:lg:pl-0 last:lg:pr-0"
              >
                <div className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-slate-200/90 bg-white text-primary shadow-2xs">
                  <Icon className="size-5" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="font-display text-[15px] font-bold tracking-tight text-foreground">
                    {item.title}
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground sm:text-[13px]">
                    {item.description}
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
