import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Clock, CalendarCheck, Trophy, MapPin } from "lucide-react"

export function Hero() {
  return (
    <section id="inicio" className="relative isolate overflow-hidden">
      <div className="absolute inset-0 -z-10" style={{ backgroundColor: "#0f241a" }}>
        <Image
          src="/cancha-bombonera.png"
          alt="Vista aérea de la cancha sintética La Bombonera en Soacha, Cundinamarca"
          fill
          priority
          unoptimized
          sizes="100vw"
          className="object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to right, rgba(8,26,18,0.65) 0%, rgba(8,26,18,0.25) 45%, transparent 70%), linear-gradient(to top, rgba(8,26,18,0.95) 0%, rgba(8,26,18,0.75) 35%, rgba(8,26,18,0.35) 65%, transparent 100%)",
          }}
        />
      </div>

      <div className="mx-auto flex min-h-[88svh] max-w-6xl flex-col justify-end gap-8 px-5 pb-14 pt-28 sm:min-h-[80vh] sm:px-6 sm:pb-16 md:pb-20">
        <div className="flex flex-col gap-5">
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium text-white backdrop-blur-md">
            <MapPin className="h-3.5 w-3.5" />
            Soacha · Cundinamarca
          </span>

          <h1 className="max-w-3xl text-balance font-heading text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-5xl md:text-6xl">
            La Bombonera, tu cancha sintética siempre lista para jugar
          </h1>

          <p className="max-w-xl text-pretty text-base leading-relaxed text-white/90 sm:text-lg">
            Consulta la disponibilidad en tiempo real y reserva tu cancha en
            segundos. Abierto las 24 horas, todos los días.
          </p>
        </div>

        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
          <Button
            asChild
            size="lg"
            className="h-12 w-full px-7 text-base shadow-lg shadow-green-950/40 sm:w-auto"
          >
            <a href="#reservas" className="gap-2">
              <CalendarCheck className="h-5 w-5" />
              Reservar ahora
            </a>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="h-12 w-full border-white/30 bg-white/5 px-7 text-base text-white backdrop-blur-md hover:bg-white/15 hover:text-white sm:w-auto"
          >
            <a href="#canchas">Ver canchas y precios</a>
          </Button>
        </div>

        <div className="mt-2 grid grid-cols-3 gap-px overflow-hidden rounded-2xl border border-white/15 bg-white/10 backdrop-blur-md sm:max-w-md">
          <Stat icon={<Clock className="h-5 w-5" />} value="24/7" label="Disponibilidad" />
          <Stat icon={<Trophy className="h-5 w-5" />} value="4" label="Canchas" />
          <Stat icon={<CalendarCheck className="h-5 w-5" />} value="Online" label="Reservas" />
        </div>
      </div>
    </section>
  )
}

function Stat({
  icon,
  value,
  label,
}: {
  icon: React.ReactNode
  value: string
  label: string
}) {
  return (
    <div
      className="flex flex-col items-center gap-1.5 px-3 py-4 text-center sm:flex-row sm:gap-3 sm:text-left"
      style={{ backgroundColor: "rgba(8,26,18,0.7)" }}
    >
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary text-white">
        {icon}
      </span>
      <div className="leading-tight">
        <p className="font-heading text-lg font-bold text-white">{value}</p>
        <p className="text-xs text-white/75">{label}</p>
      </div>
    </div>
  )
}
