import Image from "next/image"
import { MapPin, Clock, Phone, AtSign } from "lucide-react"

export function InfoSection() {
  const items = [
    {
      icon: <Clock className="h-5 w-5" />,
      titulo: "Abierto 24 horas",
      texto: "Todos los días del año, de día y de noche.",
    },
    {
      icon: <MapPin className="h-5 w-5" />,
      titulo: "Soacha - Cundinamarca",
      texto: "Fácil acceso y parqueadero disponible.",
    },
    {
      icon: <Phone className="h-5 w-5" />,
      titulo: "Reservas por WhatsApp",
      texto: "Confirma o consulta tu reserva al instante.",
    },
  ]
  return (
    <section id="info" className="border-t border-border">
      <div className="mx-auto grid max-w-6xl gap-4 px-4 py-16 sm:px-6 md:grid-cols-3">
        {items.map((i) => (
          <div
            key={i.titulo}
            className="flex items-start gap-4 rounded-xl border border-border bg-card p-5"
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
              {i.icon}
            </span>
            <div>
              <p className="font-heading font-bold text-foreground">{i.titulo}</p>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                {i.texto}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-secondary/40">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-4 py-10 text-center sm:px-6">
        <Image
          src="/logo-bombonera.png"
          alt="Logo La Bombonera"
          width={64}
          height={64}
          className="h-16 w-16 rounded-full object-contain"
        />
        <div>
          <p className="font-heading text-lg font-bold text-foreground">
            La Bombonera
          </p>
          <p className="text-sm text-muted-foreground">
            Cancha Sintética · Soacha - Cundinamarca · Since 2025
          </p>
        </div>
        <a
          href="#"
          className="flex items-center gap-2 text-sm font-medium text-primary transition-colors hover:text-primary/80"
        >
          <AtSign className="h-4 w-4" />
          @labombonera.soacha
        </a>
        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} La Bombonera. Todos los derechos
          reservados.
        </p>
      </div>
    </footer>
  )
}
