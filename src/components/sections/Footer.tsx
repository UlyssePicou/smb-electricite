import { Clock, ExternalLink, MapPin, Phone, ShieldCheck } from "lucide-react";
import { GOOGLE_MAPS_URL } from "@/components/sections/GoogleReviews";
import { BrandLogo } from "@/components/ui/brand-logo";

/**
 * Adapted from 21st.dev Minimal Footer (@shaban/components/minimal-footer, id 7264)
 * Displays only the arrondissement (Paris 20e), no street address, no EV/domotique mentions.
 */

const FACEBOOK_URL = "https://www.facebook.com/profile.php?id=61550646241015";

interface FooterProps {
  onOpenLegal: () => void;
}

const QUICK_LINKS = [
  { label: "Nos services", href: "#services" },
  { label: "Avis Google (5,0★)", href: "#avis" },
  { label: "Devis gratuit", href: "#contact" },
];

export function Footer({ onOpenLegal }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-[#eef4f9] pb-20 md:pb-0">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 py-10 md:grid-cols-12 md:py-12">
          {/* Brand column */}
          <div className="flex flex-col gap-4 md:col-span-5">
            <a
              href="#top"
              className="w-fit rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              <BrandLogo />
            </a>
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
              Service d&apos;installation électrique basé à Paris 20e. Dépannage,
              recherche de panne, mise aux normes NF C 15-100 et rénovation
              complète d&apos;appartements &amp; locaux commerciaux.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="tel:+33678714920"
                className="inline-flex items-center gap-2 rounded-xl border border-primary/20 bg-white px-3.5 py-2 text-sm font-bold text-primary shadow-2xs transition-colors hover:bg-primary hover:text-white"
              >
                <Phone className="size-4" aria-hidden="true" />
                <span>06 78 71 49 20</span>
              </a>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                <ShieldCheck className="size-4 text-primary" aria-hidden="true" />
                Garantie décennale
              </span>
            </div>
          </div>

          {/* Navigation column */}
          <div className="md:col-span-3">
            <h2 className="text-xs font-bold tracking-wider text-slate-500 uppercase">
              Navigation
            </h2>
            <ul className="mt-3.5 space-y-2.5 text-sm">
              {QUICK_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="font-medium text-slate-700 transition-colors hover:text-primary"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={GOOGLE_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium text-slate-700 transition-colors hover:text-primary"
                >
                  <span>Fiche Google Maps</span>
                  <ExternalLink className="size-3" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={FACEBOOK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium text-slate-700 transition-colors hover:text-primary"
                >
                  <span>Page Facebook</span>
                  <ExternalLink className="size-3" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>

          {/* Arrondissement & Horaires column */}
          <div className="md:col-span-4">
            <h2 className="text-xs font-bold tracking-wider text-slate-500 uppercase">
              Localisation &amp; Horaires
            </h2>
            <div className="mt-3.5 space-y-3 text-sm text-muted-foreground">
              <p className="flex items-start gap-2 font-medium text-foreground">
                <MapPin
                  className="mt-0.5 size-4 shrink-0 text-primary"
                  aria-hidden="true"
                />
                <span>
                  Paris 20e (75020)
                  <span className="mt-0.5 block text-xs font-normal text-muted-foreground">
                    Interventions Paris (1er–20e) &amp; Île-de-France
                  </span>
                </span>
              </p>
              <p className="flex items-start gap-2">
                <Clock
                  className="mt-0.5 size-4 shrink-0 text-primary"
                  aria-hidden="true"
                />
                <span>
                  Lundi – Samedi : 07h30 – 19h30
                  <span className="block text-xs">Dimanche : Fermé</span>
                </span>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom legal bar */}
        <div className="flex flex-col items-center justify-between gap-3 border-t border-[#d4e2ee] py-6 text-xs text-muted-foreground sm:flex-row">
          <p>
            &copy; {year} SMB Électricité — Paris 20e. Tous droits réservés.
          </p>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={onOpenLegal}
              className="font-medium text-slate-600 underline-offset-4 transition-colors hover:text-primary hover:underline cursor-pointer"
            >
              Mentions légales
            </button>
            <button
              type="button"
              onClick={onOpenLegal}
              className="font-medium text-slate-600 underline-offset-4 transition-colors hover:text-primary hover:underline cursor-pointer"
            >
              Politique de confidentialité
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
