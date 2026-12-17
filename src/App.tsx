import { useState } from "react";
import { FileText, Phone } from "lucide-react";
import { Header } from "@/components/sections/Header";
import { HeroSection } from "@/components/sections/HeroSection";
import { TrustStrip } from "@/components/sections/TrustStrip";
import { ServicesBento } from "@/components/sections/ServicesBento";
import { GoogleReviews } from "@/components/sections/GoogleReviews";
import {
  ContactSection,
  SERVICE_OPTIONS,
} from "@/components/sections/ContactSection";
import { Footer } from "@/components/sections/Footer";
import { LegalModal } from "@/components/sections/LegalModal";
import { WaveDivider } from "@/components/ui/wave-divider";

export function App() {
  const [selectedService, setSelectedService] = useState<string>(
    SERVICE_OPTIONS[0]
  );
  const [selectedZone, setSelectedZone] = useState<string>("");
  const [legalOpen, setLegalOpen] = useState(false);

  const handleSelectService = (serviceLabel: string) => {
    setSelectedService(serviceLabel);
    const el = document.getElementById("contact");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="min-h-screen bg-white text-foreground">
      <Header />

      <main>
        <HeroSection />

        <WaveDivider
          topColor="#ffffff"
          bottomColor="#eef4f9"
          accentBack="#cfe1f0"
          accentMid="#dfecf6"
          variant="gentle"
        />

        <TrustStrip />

        <WaveDivider
          topColor="#eef4f9"
          bottomColor="#ffffff"
          accentBack="#cfe1f0"
          accentMid="#dfecf6"
          variant="calm"
          flip
        />

        <ServicesBento onSelectService={handleSelectService} />

        <WaveDivider
          topColor="#ffffff"
          bottomColor="#e9f1f8"
          accentBack="#c7dced"
          accentMid="#dae8f4"
          variant="sweeping"
        />

        <GoogleReviews />

        <WaveDivider
          topColor="#e9f1f8"
          bottomColor="#ffffff"
          accentBack="#c7dced"
          accentMid="#dae8f4"
          variant="gentle"
          flip
        />

        <ContactSection
          selectedService={selectedService}
          selectedZone={selectedZone}
          onServiceChange={setSelectedService}
          onZoneChange={setSelectedZone}
        />

        <WaveDivider
          topColor="#ffffff"
          bottomColor="#eef4f9"
          accentBack="#cfe1f0"
          accentMid="#dfecf6"
          variant="closing"
        />
      </main>

      <Footer onOpenLegal={() => setLegalOpen(true)} />

      <LegalModal open={legalOpen} onClose={() => setLegalOpen(false)} />

      {/* Mobile-first sticky bottom quick-conversion bar */}
      <div
        aria-label="Actions rapides"
        className="fixed inset-x-0 bottom-0 z-40 flex items-center gap-2 border-t border-slate-200/90 bg-white/95 p-2.5 shadow-[0_-4px_20px_rgba(15,23,42,0.06)] backdrop-blur-lg md:hidden"
      >
        <a
          href="tel:+33678714920"
          className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-primary px-3 py-3 text-sm font-bold text-white shadow-xs active:scale-[0.98]"
        >
          <Phone className="size-4" aria-hidden="true" />
          <span>06 78 71 49 20</span>
        </a>
        <a
          href="#contact"
          className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm font-bold text-foreground active:scale-[0.98]"
        >
          <FileText className="size-4 text-primary" aria-hidden="true" />
          <span>Devis gratuit</span>
        </a>
      </div>
    </div>
  );
}

export default App;
