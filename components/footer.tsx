import { Scissors } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t border-border bg-background py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-4 text-center lg:px-8">
        <a href="#inicio" className="flex items-center gap-2">
          <Scissors className="h-5 w-5 text-primary" />
          <span className="font-serif text-lg font-bold text-foreground">
            {"Corte & Cobre"}
          </span>
        </a>
        <p className="text-sm text-muted-foreground">
          {"Parque de Aranjuez, Medell\u00edn, Antioquia"}
        </p>
        <p className="text-xs text-muted-foreground">
          {"\u00a9 2026 Corte & Cobre. Todos los derechos reservados."}
        </p>
      </div>
    </footer>
  )
}
