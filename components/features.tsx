import {
  ShoppingCart,
  Boxes,
  BarChart3,
  Users,
  Store,
  Cloud,
} from "lucide-react"

const features = [
  {
    icon: ShoppingCart,
    title: "Punto de venta ágil",
    description:
      "Cobra en segundos con una interfaz simple. Acepta efectivo, tarjeta y pagos mixtos sin complicaciones.",
  },
  {
    icon: Boxes,
    title: "Control de inventario",
    description:
      "Registra entradas y salidas, recibe alertas de stock bajo y mantén tu almacén siempre al día.",
  },
  {
    icon: BarChart3,
    title: "Reportes y estadísticas",
    description:
      "Visualiza ventas, productos más vendidos y ganancias con reportes claros que ayudan a decidir mejor.",
  },
  {
    icon: Users,
    title: "Clientes y créditos",
    description:
      "Administra tu cartera de clientes, historial de compras y cuentas por cobrar en un solo lugar.",
  },
  {
    icon: Store,
    title: "Multi-sucursal",
    description:
      "Gestiona varios puntos de venta y sucursales de forma centralizada, con permisos por usuario.",
  },
  {
    icon: Cloud,
    title: "Local o en la nube",
    description:
      "Trabaja instalado en tu equipo o accede desde cualquier lugar con la versión en la nube.",
  },
]

export function Features() {
  return (
    <section id="funciones" className="border-t border-border bg-secondary/40">
      <div className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-primary">
            Funciones
          </span>
          <h2 className="mt-3 text-balance font-display text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Impulsa tu negocio con el plan ideal
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
            Uplink reúne las herramientas esenciales para vender, controlar y hacer
            crecer tu negocio sin depender de varios programas.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group rounded-2xl border border-border bg-card p-6 transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <feature.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 font-display text-lg font-semibold text-foreground">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
