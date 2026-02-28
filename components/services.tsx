import { Scissors, Home, Crown, Sparkles, User } from "lucide-react"

const WHATSAPP_URL =
  "https://wa.me/573001234567?text=Hola%2C%20quiero%20agendar%20una%20cita%20en%20la%20barber%C3%ADa"

const services = [
  {
    icon: Scissors,
    name: "Corte",
    description:
      "Corte personalizado con las \u00faltimas tendencias. Incluye lavado y secado.",
    price: "$25.000",
  },
  {
    icon: Home,
    name: "Corte a Domicilio",
    description:
      "Llevamos la experiencia premium hasta tu puerta. Misma calidad, tu comodidad.",
    price: "$45.000",
  },
  {
    icon: Crown,
    name: "Corte VIP",
    description:
      "Experiencia completa: corte premium, mascarilla facial y limpieza profunda.",
    price: "$55.000",
  },
  {
    icon: Sparkles,
    name: "Solo Mascarilla",
    description:
      "Tratamiento facial revitalizante con productos de alta gama para tu piel.",
    price: "$20.000",
  },
  {
    icon: User,
    name: "Barba",
    description:
      "Perfilado y dise\u00f1o de barba con navaja. Incluye toalla caliente y aceite.",
    price: "$15.000",
  },
]

export function Services() {
  return (
    <section id="servicios" className="bg-secondary py-24">
      <div className="mx-auto max-w-6xl px-4 lg:px-8">
        {/* Section heading */}
        <div className="mb-16 text-center">
          <p className="mb-2 text-sm uppercase tracking-[0.3em] text-primary">
            Lo que ofrecemos
          </p>
          <h2 className="font-serif text-4xl font-bold text-foreground md:text-5xl text-balance">
            Servicios & Precios
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-muted-foreground leading-relaxed">
            {"Cada servicio est\u00e1 dise\u00f1ado para brindarte la mejor experiencia. Calidad premium a precios justos."}
          </p>
        </div>

        {/* Services grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = service.icon
            return (
              <div
                key={service.name}
                className="group flex flex-col justify-between rounded-xl border border-border bg-card p-6 transition-colors hover:border-primary/50"
              >
                <div>
                  <div className="mb-4 flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <span className="font-serif text-2xl font-bold text-primary">
                      {service.price}
                    </span>
                  </div>
                  <h3 className="mb-2 text-lg font-bold text-foreground">
                    {service.name}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {service.description}
                  </p>
                </div>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 block rounded-lg border border-border py-2.5 text-center text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  Reservar
                </a>
              </div>
            )
          })}
        </div>

        {/* CTA after services */}
        <div className="mt-12 text-center">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-8 py-4 text-base font-semibold text-primary-foreground transition-opacity hover:opacity-90"
          >
            <WhatsAppIcon />
            {"Reservar ahora por WhatsApp"}
          </a>
        </div>
      </div>
    </section>
  )
}

function WhatsAppIcon() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  )
}
