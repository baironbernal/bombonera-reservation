import Image from "next/image"
import { MapPin, Clock } from "lucide-react"

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/60 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a href="#inicio" className="flex items-center gap-3">
          <Image
            src="/logo-bombonera.png"
            alt="Logo La Bombonera Cancha Sintética"
            width={44}
            height={44}
            className="h-11 w-11 rounded-full object-contain"
            priority
          />
          <div className="leading-tight">
            <p className="font-heading text-base font-bold tracking-tight text-foreground">
              La Bombonera
            </p>
            <p className="text-xs text-muted-foreground">Cancha Sintética</p>
          </div>
        </a>

        <nav className="hidden items-center gap-6 text-sm font-medium text-muted-foreground md:flex">
          <a href="#reservas" className="transition-colors hover:text-foreground">
            Disponibilidad
          </a>
          <a href="#canchas" className="transition-colors hover:text-foreground">
            Canchas
          </a>
          <a href="#info" className="transition-colors hover:text-foreground">
            Información
          </a>
        </nav>

        <div className="hidden items-center gap-4 text-xs text-muted-foreground sm:flex">
          <span className="flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 text-primary" />
            Abierto 24h
          </span>
          <span className="flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-primary" />
            Soacha
          </span>
        </div>
      </div>
    </header>
  )
}
