"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"
import { WhatsAppLeadDialog } from "@/components/whatsapp-lead-dialog"

const plans = [
  {
    name: "Pago Anual",
    price: "$200",
    priceNote: "un solo pago",
    description: "Instalación local con licencia por 1 año.",
    features: [
      "Instalación local",
      "Uso limitado de 1 año de la licencia",
      "Servicio en la nube: 10 USD mensual",
      "Soporte y actualizaciones: costo adicional",
    ],
    cta: "Elegir Pago Anual",
    featured: false,
  },
  {
    name: "Pago único",
    price: "$250",
    priceNote: "un solo pago",
    description: "Instalación local con licencia permanente.",
    features: [
      "Instalación, configuración y capacitación inicial",
      "Uso ilimitado y permanente de la licencia",
      "Puntos de venta ilimitados",
      "Disponible desde cualquier lugar",
    ],
    cta: "Elegir Pago único",
    featured: true,
  },
]

export function Pricing() {
  const [selectedPlan, setSelectedPlan] = useState<
    { name: string; price: string } | null
  >(null)

  return (
    <section id="precios" className="border-t border-border">
      <div className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-primary">
            Modalidades de pago
          </span>
          <h2 className="mt-3 text-balance font-display text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Elige la modalidad que se adapta a ti
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
            Dos formas simples de comenzar con Uplink. Sin letra pequeña: eliges,
            pagas una vez y empiezas a vender.
          </p>
        </div>

        <div className="mx-auto mt-14 grid max-w-4xl gap-6 md:grid-cols-2">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={
                plan.featured
                  ? "relative flex flex-col rounded-2xl border-2 border-primary bg-card p-8 shadow-xl shadow-primary/10"
                  : "relative flex flex-col rounded-2xl border border-border bg-card p-8"
              }
            >
              {plan.featured && (
                <span className="absolute -top-3 left-8 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
                  Más recomendado
                </span>
              )}

              <h3 className="font-display text-xl font-bold text-foreground">
                {plan.name}
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">{plan.description}</p>

              <div className="mt-6 flex items-end gap-2">
                <span className="font-display text-5xl font-bold tracking-tight text-foreground">
                  {plan.price}
                </span>
                <span className="mb-1 text-sm font-medium text-muted-foreground">
                  {plan.priceNote}
                </span>
              </div>

              <ul className="mt-8 flex flex-col gap-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm text-foreground">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                      <Check className="h-3 w-3" />
                    </span>
                    <span className="leading-relaxed">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button
                size="lg"
                variant={plan.featured ? "default" : "outline"}
                className="mt-8 w-full"
                onClick={() =>
                  setSelectedPlan({ name: plan.name, price: plan.price })
                }
              >
                {plan.cta}
              </Button>
            </div>
          ))}
        </div>
      </div>

      <WhatsAppLeadDialog
        open={selectedPlan !== null}
        planName={selectedPlan?.name ?? null}
        planPrice={selectedPlan?.price}
        onClose={() => setSelectedPlan(null)}
      />
    </section>
  )
}
