import React from "react";
import { createPortal } from "react-dom";
import { Phone, FileText } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { BrandLogo } from "@/components/ui/brand-logo";
import { MenuToggleIcon } from "@/components/ui/menu-toggle-icon";
import { useScroll } from "@/hooks/use-scroll";
import { cn } from "@/lib/utils";

/**
 * Adapted from 21st.dev Header 1 (@shaban/components/header-1, id 8964)
 * Sticky glass header with scroll elevation, animated MenuToggleIcon, and direct phone CTA.
 */

const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Avis", href: "#avis" },
  { label: "Contact", href: "#contact" },
];

export function Header() {
  const [open, setOpen] = React.useState(false);
  const scrolled = useScroll(12);

  React.useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  React.useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b transition-[color,background-color,border-color,box-shadow] duration-300",
        scrolled
          ? "border-slate-200/90 bg-white/92 shadow-xs backdrop-blur-lg"
          : "border-slate-100 bg-white/95 backdrop-blur-sm"
      )}
    >
      <nav
        aria-label="Navigation principale"
        className="mx-auto flex h-[68px] w-full max-w-7xl items-center justify-between gap-2 px-3.5 sm:px-6 lg:px-8"
      >
        <a
          href="#top"
          className="rounded-lg py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          aria-label="SMB Électricité — Retour en haut de page"
        >
          <BrandLogo compactOnMobile />
        </a>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className={cn(
                buttonVariants({ variant: "ghost", size: "sm" }),
                "px-3.5 text-sm font-medium text-slate-700 hover:bg-slate-100/80 hover:text-primary"
              )}
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Desktop direct call CTA */}
        <div className="hidden items-center gap-3 md:flex">
          <a
            href="#contact"
            className={cn(
              buttonVariants({ variant: "outline", size: "sm" }),
              "h-10 rounded-xl px-4 text-sm font-semibold text-foreground"
            )}
          >
            Devis gratuit
          </a>
          <a
            href="tel:+33678714920"
            className={cn(
              buttonVariants({ variant: "default", size: "sm" }),
              "h-10 rounded-xl px-4 text-sm font-semibold shadow-sm shadow-primary/20"
            )}
            aria-label="Appeler SMB Électricité au 06 78 71 49 20"
          >
            <span className="relative flex size-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-300 opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
            </span>
            <Phone className="size-4" aria-hidden="true" />
            <span>06 78 71 49 20</span>
          </a>
        </div>

        {/* Mobile quick phone + toggle */}
        <div className="flex shrink-0 items-center gap-1.5 md:hidden">
          <a
            href="tel:+33678714920"
            className={cn(
              buttonVariants({ variant: "default", size: "sm" }),
              "h-9 gap-1.5 rounded-lg px-2.5 text-xs font-semibold shadow-xs"
            )}
            aria-label="Appeler le 06 78 71 49 20"
          >
            <Phone className="size-3.5 shrink-0" aria-hidden="true" />
            <span>06 78 71 49 20</span>
          </a>
          <Button
            size="icon"
            variant="outline"
            onClick={() => setOpen((prev) => !prev)}
            className="size-9 rounded-lg"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          >
            <MenuToggleIcon open={open} className="size-5" duration={300} />
          </Button>
        </div>
      </nav>

      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </header>
  );
}

function MobileMenu({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  if (!open || typeof window === "undefined") return null;

  return createPortal(
    <div
      id="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Menu mobile"
      className="fixed inset-x-0 top-[68px] bottom-0 z-40 flex flex-col justify-between border-t border-slate-200 bg-white/98 p-6 backdrop-blur-xl md:hidden"
    >
      <div className="flex flex-col gap-1.5">
        {NAV_LINKS.map((link) => (
          <a
            key={link.label}
            href={link.href}
            onClick={onClose}
            className="flex items-center justify-between rounded-xl px-4 py-3.5 text-base font-semibold text-foreground transition-colors hover:bg-slate-50 hover:text-primary"
          >
            <span>{link.label}</span>
            <span className="text-slate-300" aria-hidden="true">
              →
            </span>
          </a>
        ))}
      </div>

      <div className="flex flex-col gap-3 border-t border-slate-100 pt-5">
        <a
          href="tel:+33678714920"
          onClick={onClose}
          className={cn(
            buttonVariants({ variant: "default", size: "lg" }),
            "w-full rounded-xl text-base shadow-sm"
          )}
        >
          <Phone className="size-4" aria-hidden="true" />
          Appeler le 06 78 71 49 20
        </a>
        <a
          href="#contact"
          onClick={onClose}
          className={cn(
            buttonVariants({ variant: "outline", size: "lg" }),
            "w-full rounded-xl text-base"
          )}
        >
          <FileText className="size-4" aria-hidden="true" />
          Demander un devis gratuit
        </a>
        <p className="text-center text-xs text-muted-foreground">
          Lun – Sam · 07h30 – 19h30 · Paris 20e &amp; proche banlieue
        </p>
      </div>
    </div>,
    document.body
  );
}
