import Image from "next/image"
import { MapPin, Clock } from "lucide-react"

const schedule = [
  { day: "Lunes a Viernes", hours: "9:00 AM \u2013 8:00 PM" },
  { day: "S\u00e1bados", hours: "8:00 AM \u2013 6:00 PM" },
  { day: "Domingos", hours: "10:00 AM \u2013 3:00 PM" },
]

export function Local() {
  return (
    <section id="local" className="bg-background py-24">
      <div className="mx-auto max-w-6xl px-4 lg:px-8">
        {/* Section heading */}
        <div className="mb-16 text-center">
          <p className="mb-2 text-sm uppercase tracking-[0.3em] text-primary">
            {"Vis\u00edtanos"}
          </p>
          <h2 className="font-serif text-4xl font-bold text-foreground md:text-5xl text-balance">
            Nuestro Local
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-muted-foreground leading-relaxed">
            {"Un espacio dise\u00f1ado para que te sientas como en casa. Ambiente urbano, m\u00fasica buena y la mejor atenci\u00f3n."}
          </p>
        </div>

        {/* Content grid */}
        <div className="grid gap-8 lg:grid-cols-2">
          {/* Image */}
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-border">
            <Image
              src="/images/local-barbershop.jpg"
              alt="Local de la barberia Corte y Cobre en Medellin"
              fill
              className="object-cover"
            />
          </div>

          {/* Info */}
          <div className="flex flex-col justify-center">
            <h3 className="font-serif text-2xl font-bold text-foreground">
              {"El lugar donde nace tu estilo"}
            </h3>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              {"Ubicados en el coraz\u00f3n de Aranjuez, nuestro local combina la calidez paisa con un dise\u00f1o moderno. Sillas de cuero, iluminaci\u00f3n c\u00e1lida y los mejores productos del mercado te esperan."}
            </p>

            {/* Location */}
            <div className="mt-8 flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                <MapPin className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="font-semibold text-foreground">
                  {"Ubicaci\u00f3n"}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {"Parque de Aranjuez, Medell\u00edn, Antioquia"}
                </p>
              </div>
            </div>

            {/* Schedule */}
            <div className="mt-6 flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                <Clock className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="font-semibold text-foreground">
                  {"Horario de atenci\u00f3n"}
                </p>
                <ul className="mt-2 space-y-1">
                  {schedule.map((item) => (
                    <li
                      key={item.day}
                      className="flex items-center justify-between gap-6 text-sm text-muted-foreground"
                    >
                      <span>{item.day}</span>
                      <span className="text-foreground">{item.hours}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
