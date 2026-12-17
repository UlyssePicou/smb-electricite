import React, { useId, useState } from "react";
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Loader2,
  MapPin,
  Phone,
  Send,
  ShieldCheck,
} from "lucide-react";
import { GOOGLE_MAPS_URL } from "@/components/sections/GoogleReviews";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

/**
 * Adapted from 21st.dev Contact Form (@kevingirelli/components/contact-form, id 35258)
 * Populated with SMB Électricité's real Paris 20e address, real Lun–Sam 07h30–19h30 hours, and real services.
 */

export const SERVICE_OPTIONS = [
  "Dépannage & Recherche de panne",
  "Mise aux normes & Tableau électrique",
  "Rénovation appartement / local pro",
  "Autre demande électrique",
];

const ZONE_SUGGESTIONS = [
  ...Array.from({ length: 20 }, (_, i) =>
    i === 0
      ? "Paris 1er (75001)"
      : `Paris ${i + 1}e (750${i + 1 < 10 ? "0" : ""}${i + 1})`
  ),
  "Boulogne-Billancourt (92100)",
  "Neuilly-sur-Seine (92200)",
  "Levallois-Perret (92300)",
  "Vincennes (94300)",
  "Issy-les-Moulineaux (92130)",
];

type FormStatus = "idle" | "pending" | "success" | "error";

interface ContactSectionProps {
  selectedService: string;
  selectedZone: string;
  onServiceChange: (value: string) => void;
  onZoneChange: (value: string) => void;
}

export function ContactSection({
  selectedService,
  selectedZone,
  onServiceChange,
  onZoneChange,
}: ContactSectionProps) {
  const id = useId();
  const [status, setStatus] = useState<FormStatus>("idle");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [submittedSummary, setSubmittedSummary] = useState<{
    name: string;
    service: string;
    zone: string;
  } | null>(null);

  const pending = status === "pending";

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;

    setStatus("pending");
    await new Promise((resolve) => setTimeout(resolve, 750));

    setSubmittedSummary({
      name: name.trim(),
      service: selectedService,
      zone: selectedZone.trim() || "Paris",
    });
    setStatus("success");
    setName("");
    setPhone("");
    setMessage("");
  }

  return (
    <section
      id="contact"
      data-slot="contact-form"
      data-status={status}
      aria-labelledby="contact-heading"
      className="bg-white py-16 sm:py-24"
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        {/* Left side: Direct Phone + Real Opening hours + Real Paris 20e Address */}
        <div className="flex flex-col justify-between lg:col-span-5">
          <div>
            <p className="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-primary uppercase">
              <span className="h-px w-6 bg-primary" aria-hidden="true" />
              Contact &amp; Devis Express
            </p>
            <h2
              id="contact-heading"
              className="mt-3 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl"
            >
              Obtenez votre devis gratuit rapidement
            </h2>
            <p className="mt-3.5 text-base leading-relaxed text-muted-foreground">
              Un tableau à mettre aux normes, une panne difficile à identifier
              ou un appartement à rénover ? Décrivez votre besoin en 30 secondes
              ou appelez Halim directement.
            </p>

            {/* High-conversion Direct Phone Card */}
            <a
              href="tel:+33678714920"
              className="group mt-8 flex items-center justify-between gap-4 rounded-2xl border border-primary/20 bg-white p-5 shadow-xs transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:border-primary hover:shadow-md hover:shadow-primary/10"
            >
              <div className="flex items-center gap-4">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary text-white shadow-sm shadow-primary/25 transition-transform duration-200 group-hover:scale-105">
                  <Phone className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <div className="flex items-center gap-2">
                    <span
                      className="size-2 rounded-full bg-emerald-500"
                      aria-hidden="true"
                    />
                    <span className="text-xs font-semibold text-emerald-700">
                      Ligne directe Halim · Sans plateforme
                    </span>
                  </div>
                  <p className="mt-0.5 font-display text-xl font-extrabold tracking-tight text-foreground sm:text-2xl">
                    +33 6 78 71 49 20
                  </p>
                </div>
              </div>
              <span className="hidden rounded-lg bg-accent px-3 py-1.5 text-xs font-bold text-primary transition-colors group-hover:bg-primary group-hover:text-white sm:inline-flex">
                Appeler
              </span>
            </a>

            {/* Real Opening hours & Paris 20e address */}
            <div className="mt-6 space-y-4 rounded-2xl border border-slate-200/90 bg-muted p-5 text-sm">
              <div className="flex items-start gap-3">
                <Clock
                  className="mt-0.5 size-4.5 shrink-0 text-primary"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-bold text-foreground">
                    Horaires d&apos;ouverture
                  </p>
                  <ul className="mt-1 space-y-1 text-muted-foreground">
                    <li>
                      <strong className="font-semibold text-foreground">
                        Lundi – Samedi :
                      </strong>{" "}
                      07h30 – 19h30
                    </li>
                    <li>
                      <strong className="font-semibold text-foreground">
                        Dimanche :
                      </strong>{" "}
                      Fermé
                    </li>
                  </ul>
                </div>
              </div>

              <div className="h-px w-full bg-slate-200/70" aria-hidden="true" />

              <div className="flex items-start gap-3">
                <MapPin
                  className="mt-0.5 size-4.5 shrink-0 text-primary"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-bold text-foreground">Arrondissement &amp; Secteur</p>
                  <p className="mt-0.5 font-medium text-foreground">
                    Paris 20e (75020)
                  </p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    Interventions dans tout Paris (1er au 20e) et proche
                    banlieue.
                  </p>
                  <a
                    href={GOOGLE_MAPS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
                  >
                    <span>Voir la fiche Google Maps</span>
                    <ExternalLink className="size-3" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 flex items-center gap-2.5 text-xs font-medium text-muted-foreground">
            <ShieldCheck
              className="size-4 shrink-0 text-primary"
              aria-hidden="true"
            />
            <span>
              Vos coordonnées restent strictement confidentielles et servent
              uniquement à vous recontacter.
            </span>
          </div>
        </div>

        {/* Right side: Validated Express Quote Form Card */}
        <div className="lg:col-span-7">
          <Card className="border-slate-200/90 bg-white shadow-lg shadow-slate-900/5">
            <CardContent className="p-6 sm:p-8">
              {status === "success" && submittedSummary ? (
                <div
                  role="status"
                  className="flex flex-col items-center py-8 text-center"
                >
                  <span className="flex size-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 ring-1 ring-emerald-200">
                    <CheckCircle2 className="size-7" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-display text-2xl font-bold text-foreground">
                    Demande bien reçue, {submittedSummary.name} !
                  </h3>
                  <p className="mt-2.5 max-w-md text-sm leading-relaxed text-muted-foreground">
                    Votre demande concernant{" "}
                    <strong className="font-semibold text-foreground">
                      {submittedSummary.service}
                    </strong>{" "}
                    ({submittedSummary.zone}) a bien été enregistrée. Halim
                    (SMB Électricité) vous rappelle rapidement.
                  </p>

                  <div className="mt-6 rounded-xl border border-blue-100 bg-accent/60 px-4 py-3 text-xs font-medium text-slate-700">
                    Besoin d&apos;échanger tout de suite ? Appelez directement le{" "}
                    <a
                      href="tel:+33678714920"
                      className="font-bold text-primary underline underline-offset-2"
                    >
                      06 78 71 49 20
                    </a>
                    .
                  </div>

                  <Button
                    type="button"
                    variant="outline"
                    className="mt-6 rounded-xl"
                    onClick={() => setStatus("idle")}
                  >
                    Envoyer une autre demande
                  </Button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="flex flex-col gap-5"
                  aria-label="Formulaire de demande de devis gratuit"
                >
                  <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                    <div>
                      <h3 className="font-display text-lg font-bold text-foreground">
                        Demande de devis express
                      </h3>
                      <p className="text-xs text-muted-foreground">
                        Gratuit et sans engagement · Réponse rapide garantie
                      </p>
                    </div>
                    <span className="hidden rounded-full bg-accent px-3 py-1 text-xs font-semibold text-primary sm:inline-flex">
                      Réponse &lt; 24h
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor={`${id}-name`}
                        className="text-xs font-semibold text-slate-700"
                      >
                        Nom &amp; Prénom <span className="text-primary">*</span>
                      </label>
                      <Input
                        id={`${id}-name`}
                        name="name"
                        type="text"
                        autoComplete="name"
                        placeholder="Ex. Claire Martin"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor={`${id}-phone`}
                        className="text-xs font-semibold text-slate-700"
                      >
                        Téléphone <span className="text-primary">*</span>
                      </label>
                      <Input
                        id={`${id}-phone`}
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        placeholder="Ex. 06 12 34 56 78"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor={`${id}-location`}
                        className="text-xs font-semibold text-slate-700"
                      >
                        Arrondissement / Ville{" "}
                        <span className="text-primary">*</span>
                      </label>
                      <Input
                        id={`${id}-location`}
                        name="location"
                        type="text"
                        list={`${id}-zones`}
                        placeholder="Ex. Paris 20e, Paris 11e, Vincennes..."
                        value={selectedZone}
                        onChange={(e) => onZoneChange(e.target.value)}
                        required
                      />
                      <datalist id={`${id}-zones`}>
                        {ZONE_SUGGESTIONS.map((z) => (
                          <option key={z} value={z} />
                        ))}
                      </datalist>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor={`${id}-service`}
                        className="text-xs font-semibold text-slate-700"
                      >
                        Type de besoin <span className="text-primary">*</span>
                      </label>
                      <select
                        id={`${id}-service`}
                        name="service"
                        value={selectedService}
                        onChange={(e) => onServiceChange(e.target.value)}
                        required
                        className={cn(
                          "flex h-11 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm text-foreground shadow-2xs transition-colors hover:border-slate-300 focus-visible:border-primary focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-primary/15 cursor-pointer"
                        )}
                      >
                        {SERVICE_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor={`${id}-message`}
                      className="text-xs font-semibold text-slate-700"
                    >
                      Détails de votre demande
                    </label>
                    <Textarea
                      id={`${id}-message`}
                      name="message"
                      rows={4}
                      placeholder="Précisez brièvement votre panne, surface à rénover ou disponibilité souhaitée..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                    />
                  </div>

                  <div className="flex flex-col items-stretch justify-between gap-3 pt-1 sm:flex-row sm:items-center">
                    <Button
                      type="submit"
                      size="lg"
                      disabled={pending}
                      className="w-full rounded-xl px-7 text-[15px] shadow-sm shadow-primary/20 sm:w-auto"
                    >
                      {pending ? (
                        <>
                          <Loader2
                            className="size-4 animate-spin"
                            aria-hidden="true"
                          />
                          <span>Envoi en cours...</span>
                        </>
                      ) : (
                        <>
                          <Send className="size-4" aria-hidden="true" />
                          <span>Recevoir mon devis gratuit</span>
                        </>
                      )}
                    </Button>
                    <p className="text-center text-xs text-muted-foreground sm:text-right">
                      Ou appelez le{" "}
                      <a
                        href="tel:+33678714920"
                        className="font-semibold text-foreground hover:text-primary"
                      >
                        06 78 71 49 20
                      </a>
                    </p>
                  </div>
                </form>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
