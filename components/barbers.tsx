import Image from "next/image"

const barbers = [
  {
    name: "Daniel",
    image: "/images/barber-1.jpg",
    specialty: "Fade & Dise\u00f1o",
    description:
      "Especialista en degradados de precisi\u00f3n y dise\u00f1os art\u00edsticos. M\u00e1s de 8 a\u00f1os perfeccionando el arte del fade.",
  },
  {
    name: "Giovanny",
    image: "/images/barber-2.jpg",
    specialty: "Barba & Corte Cl\u00e1sico",
    description:
      "Maestro del corte cl\u00e1sico y el perfilado de barba. Combina t\u00e9cnicas tradicionales con tendencias actuales.",
  },
]

export function Barbers() {
  return (
    <section id="barberos" className="bg-background py-24">
      <div className="mx-auto max-w-6xl px-4 lg:px-8">
        {/* Section heading */}
        <div className="mb-16 text-center">
          <p className="mb-2 text-sm uppercase tracking-[0.3em] text-primary">
            Nuestro equipo
          </p>
          <h2 className="font-serif text-4xl font-bold text-foreground md:text-5xl text-balance">
            Nuestros Barberos
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-muted-foreground leading-relaxed">
            {"Profesionales apasionados por su oficio. Cada corte es una obra de arte."}
          </p>
        </div>

        {/* Barber cards */}
        <div className="grid gap-8 md:grid-cols-2">
          {barbers.map((barber) => (
            <div
              key={barber.name}
              className="group overflow-hidden rounded-xl border border-border bg-card transition-colors hover:border-primary/50"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image
                  src={barber.image}
                  alt={`Barbero ${barber.name}`}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
              </div>
              <div className="relative -mt-20 z-10 px-6 pb-6">
                <span className="mb-2 inline-block rounded-md bg-primary px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary-foreground">
                  {barber.specialty}
                </span>
                <h3 className="mt-2 font-serif text-2xl font-bold text-foreground">
                  {barber.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {barber.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
