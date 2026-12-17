import { Home, ShieldAlert, SlidersHorizontal } from "lucide-react";
import depannageImg from "@/assets/images/service-depannage.jpg";
import tableauImg from "@/assets/images/service-tableau.jpg";
import renovationImg from "@/assets/images/service-renovation.jpg";
import { BentoCard, BentoGrid } from "@/components/ui/bento-grid";

interface ServicesBentoProps {
  onSelectService: (serviceValue: string) => void;
}

export function ServicesBento({ onSelectService }: ServicesBentoProps) {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="bg-white py-14 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-primary uppercase">
            <span className="h-px w-6 bg-primary" aria-hidden="true" />
            Nos Services
          </p>
          <h2
            id="services-heading"
            className="mt-3 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl"
          >
            Des prestations électriques complètes, durables et aux tarifs justes
          </h2>
          <p className="mt-3.5 text-base leading-relaxed text-muted-foreground sm:text-lg">
            De la recherche de panne complexe à la rénovation complète
            d&apos;appartements et locaux commerciaux, chaque chantier est suivi
            avec soin et transparence.
          </p>
        </div>

        {/* 3 balanced service cards — no EV/domotique, no cursor spotlight */}
        <div className="mt-10 sm:mt-12">
          <BentoGrid columns={3}>
            <BentoCard
              colSpan={1}
              badge="Diagnostic précis · Lun–Sam"
              icon={<ShieldAlert className="size-5" aria-hidden="true" />}
              title="Dépannage & Recherche de panne"
              description="Recherche de panne complexe, court-circuit, disjoncteur qui saute ou remplacement de chauffe-eau en urgence. Diagnostic honnête pour réparer uniquement la pièce défectueuse."
              tags={["Recherche de panne", "Chauffe-eau"]}
              cta="Demander un dépannage"
              onClick={() => onSelectService("Dépannage & Recherche de panne")}
              visual={
                <img
                  src={depannageImg}
                  alt="Diagnostic électrique de précision dans un appartement parisien"
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              }
            />

            <BentoCard
              colSpan={1}
              badge="Norme NF C 15-100"
              icon={<SlidersHorizontal className="size-5" aria-hidden="true" />}
              title="Mise aux normes & Tableaux électriques"
              description="Mise en conformité de compteurs et tableaux électriques anciens, pose de différentiels 30 mA et sécurisation complète de votre installation."
              tags={["Tableau & compteur", "Sécurité"]}
              cta="Chiffrer mon tableau"
              onClick={() =>
                onSelectService("Mise aux normes & Tableau électrique")
              }
              visual={
                <img
                  src={tableauImg}
                  alt="Tableau électrique résidentiel neuf aux normes NF C 15-100"
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              }
            />

            <BentoCard
              colSpan={1}
              badge="Particuliers & Pros"
              icon={<Home className="size-5" aria-hidden="true" />}
              title="Rénovation d'appartements & Locaux commerciaux"
              description="Refonte électrique intégrale d'appartements et commerces, éclairages architecturaux, miroirs lumineux et conseils d'aménagement — délais d'emménagement tenus."
              tags={["Appartement", "Local commercial"]}
              cta="Estimer ma rénovation"
              onClick={() =>
                onSelectService("Rénovation appartement / local pro")
              }
              visual={
                <img
                  src={renovationImg}
                  alt="Salon parisien haussmannien rénové avec éclairage architectural LED"
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              }
            />
          </BentoGrid>
        </div>
      </div>
    </section>
  );
}
