"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"
import { WhatsAppLeadDialog } from "@/components/whatsapp-lead-dialog"

const plans = [
  {
    name: "Avanzado",
    price: "$35",
    priceNote: "USD",
    description: "El comienzo perfecto para vender más en línea.",
    features: [
      "Instalación, configuración y capacitación inicial",
      "Licencia renovable cada 30 días",
      "Disponible solo en red local",
    ],
    cta: "Elegir Avanzado",
    featured: false,
  },
  {
    name: "Elite",
    price: "$200",
    priceNote: "USD",
    description: "Máximo control y personalización.",
    features: [
      "Instalación local con licencia por 1 año",
      "Licencia renovable cada 365 días",
      "Instalación, configuración y capacitación inicial",
      "Puntos de venta ilimitados",
    ],
    cta: "Elegir Elite",
    featured: true,
  },
  {
    name: "Premium",
    price: "$250",
    priceNote: "USD",
    description: "Automatiza y optimiza tu negocio.",
    features: [
      "Instalación, configuración y capacitación inicial",
      "Uso ilimitado y permanente de la licencia",
      "Puntos de venta ilimitados",
      "Disponible desde cualquier lugar",
    ],
    cta: "Elegir Premium",
    featured: false,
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
            Impulsa tu negocio con el plan ideal
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
            Planes flexibles diseñados para cada etapa de tu negocio. Activa tu punto
            de venta hoy, paga solo por lo que necesitas y escala cuando estés listo.
          </p>
        </div>

        <div className="mx-auto mt-14 grid max-w-5xl items-start gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {plans.map((plan) => {
            const content = (
              <>
                {plan.featured && (
                  <span className="absolute -top-3 left-8 z-10 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
                    Más recomendado
                  </span>
                )}

                <div className="flex h-full flex-col">
                  <h3 className="font-display text-xl font-bold text-foreground">
                    {plan.name}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {plan.description}
                  </p>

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
                      <li
                        key={feature}
                        className="flex items-start gap-3 text-sm text-foreground"
                      >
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
                      setSelectedPlan({
                        name: plan.name,
                        price: plan.price,
                        currency: plan.priceNote,
                      })
                    }
                  >
                    {plan.cta}
                  </Button>
                </div>
              </>
            )

            if (plan.featured) {
              return (
                <div
                  key={plan.name}
                  className="edge-lighting relative rounded-2xl p-[2px] shadow-xl shadow-primary/10"
                >
                  <span className="absolute -top-3 left-8 z-10 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
                    Más recomendado
                  </span>
                  <div className="relative flex h-full flex-col rounded-[1.2rem] bg-card p-6 sm:p-8">
                    <div className="flex h-full flex-col">
                      <h3 className="font-display text-xl font-bold text-foreground">
                        {plan.name}
                      </h3>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {plan.description}
                      </p>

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
                          <li
                            key={feature}
                            className="flex items-start gap-3 text-sm text-foreground"
                          >
                            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                              <Check className="h-3 w-3" />
                            </span>
                            <span className="leading-relaxed">{feature}</span>
                          </li>
                        ))}
                      </ul>

                      <Button
                        size="lg"
                        variant="default"
                        className="mt-8 w-full"
                        onClick={() =>
                          setSelectedPlan({
                            name: plan.name,
                            price: plan.price,
                            currency: plan.priceNote,
                          })
                        }
                      >
                        {plan.cta}
                      </Button>
                    </div>
                  </div>
                </div>
              )
            }

            return (
              <div
                key={plan.name}
                className="relative flex flex-col rounded-2xl border border-border bg-card p-6 sm:p-8"
              >
                {content}
              </div>
            )
          })}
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
