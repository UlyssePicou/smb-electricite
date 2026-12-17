import React from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";

interface LegalModalProps {
  open: boolean;
  onClose: () => void;
}

export function LegalModal({ open, onClose }: LegalModalProps) {
  React.useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <h2
              id="legal-modal-title"
              className="font-display text-xl font-bold text-foreground"
            >
              Mentions légales &amp; Confidentialité
            </h2>
            <p className="mt-1 text-xs text-muted-foreground">
              SMB Électricité — Paris &amp; Île-de-France
            </p>
          </div>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={onClose}
            aria-label="Fermer les mentions légales"
          >
            <X className="size-4" />
          </Button>
        </div>

        <div className="mt-5 space-y-5 text-sm leading-relaxed text-slate-600">
          <section>
            <h3 className="font-display text-sm font-bold text-foreground">
              1. Éditeur du site
            </h3>
            <p className="mt-1">
              <strong>SMB Électricité</strong> — Service d&apos;installation
              électrique basé à <strong>Paris 20e (75020)</strong>, intervenant
              à Paris et en Île-de-France.
              <br />
              Téléphone :{" "}
              <a
                href="tel:+33678714920"
                className="font-semibold text-primary hover:underline"
              >
                +33 6 78 71 49 20
              </a>
              <br />
              Adresse complète du siège, SIRET &amp; forme juridique : à
              compléter lors de la mise en ligne définitive.
            </p>
          </section>

          <section>
            <h3 className="font-display text-sm font-bold text-foreground">
              2. Hébergement
            </h3>
            <p className="mt-1">
              Ce site est hébergé par <strong>Hostinger International Ltd.</strong>,
              61 Lordou Vironos Street, 6023 Larnaca, Chypre.
            </p>
          </section>

          <section>
            <h3 className="font-display text-sm font-bold text-foreground">
              3. Données personnelles (RGPD)
            </h3>
            <p className="mt-1">
              Les informations recueillies via le formulaire de devis express
              (nom, téléphone, localisation et description du besoin) sont
              strictement destinées à SMB Électricité afin de traiter votre
              demande de devis ou d&apos;intervention. Elles ne sont jamais cédées ni
              vendues à des tiers. Conformément au RGPD, vous disposez d&apos;un
              droit d&apos;accès, de rectification et de suppression de vos données
              sur simple demande.
            </p>
          </section>

          <section>
            <h3 className="font-display text-sm font-bold text-foreground">
              4. Assurances &amp; Normes
            </h3>
            <p className="mt-1">
              Interventions couvertes par une assurance Responsabilité Civile
              Professionnelle et Garantie Décennale. Travaux réalisés dans le
              respect de la norme française NF C 15-100 en vigueur.
            </p>
          </section>
        </div>

        <div className="mt-6 flex justify-end border-t border-slate-100 pt-4">
          <Button type="button" onClick={onClose} className="rounded-xl">
            Fermer
          </Button>
        </div>
      </div>
    </div>
  );
}
