import { CANCHAS, formatPrecio } from "@/lib/canchas"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Users, Sparkles } from "lucide-react"

export function CanchasSection() {
  return (
    <section id="canchas" className="border-t border-border bg-secondary/40">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="mb-8 flex flex-col gap-2">
          <Badge variant="secondary" className="w-fit gap-1.5">
            <Sparkles className="h-3 w-3" />
            Nuestras canchas
          </Badge>
          <h2 className="font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            4 canchas para todos los partidos
          </h2>
          <p className="max-w-xl text-pretty leading-relaxed text-muted-foreground">
            Grama sintética de alta calidad, iluminación profesional y
            mantenimiento permanente.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CANCHAS.map((c) => (
            <Card
              key={c.id}
              className="flex flex-col gap-3 border-border p-5 transition-all hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <Badge className="bg-primary/10 text-primary hover:bg-primary/10">
                  {c.tipo}
                </Badge>
                <span className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Users className="h-3.5 w-3.5" />
                  {c.jugadores}
                </span>
              </div>
              <h3 className="font-heading text-lg font-bold leading-tight text-foreground">
                {c.nombre}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {c.superficie}
              </p>
              <div className="mt-auto border-t border-border pt-3">
                <p className="font-heading text-xl font-bold text-primary">
                  {formatPrecio(c.precioHora)}
                  <span className="text-sm font-normal text-muted-foreground">
                    {" "}
                    / hora
                  </span>
                </p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
