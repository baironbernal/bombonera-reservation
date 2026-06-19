"use client"

import { useMemo, useState } from "react"
import { toast } from "sonner"
import { Check, Clock, Lock, Loader2 } from "lucide-react"
import {
  CANCHAS,
  HORAS,
  formatHora,
  formatPrecio,
  ocupadoPorDefecto,
} from "@/lib/canchas"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog"
import { cn } from "@/lib/utils"

type Reserva = {
  cancha: string
  fecha: string
  hora: string
  nombre: string
  telefono: string
}

function fechaISO(d: Date) {
  return d.toISOString().split("T")[0]
}

function generarDias(cantidad: number) {
  const hoy = new Date()
  return Array.from({ length: cantidad }, (_, i) => {
    const d = new Date(hoy)
    d.setDate(hoy.getDate() + i)
    return d
  })
}

const DIAS_SEMANA = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"]
const MESES = [
  "Ene", "Feb", "Mar", "Abr", "May", "Jun",
  "Jul", "Ago", "Sep", "Oct", "Nov", "Dic",
]

export function BookingSystem() {
  const dias = useMemo(() => generarDias(7), [])
  const [canchaId, setCanchaId] = useState(CANCHAS[0].id)
  const [fecha, setFecha] = useState(fechaISO(dias[0]))
  const [reservas, setReservas] = useState<Reserva[]>([])

  const [slotActivo, setSlotActivo] = useState<string | null>(null)
  const [nombre, setNombre] = useState("")
  const [telefono, setTelefono] = useState("")
  const [enviando, setEnviando] = useState(false)

  const cancha = CANCHAS.find((c) => c.id === canchaId)!

  const estaReservado = (hora: string) =>
    reservas.some(
      (r) => r.cancha === canchaId && r.fecha === fecha && r.hora === hora,
    )

  const estaOcupado = (hora: string) =>
    estaReservado(hora) || ocupadoPorDefecto(canchaId, fecha, hora)

  const horaPasada = (hora: string) => {
    const ahora = new Date()
    if (fecha !== fechaISO(ahora)) return false
    return Number(hora.split(":")[0]) <= ahora.getHours()
  }

  const abrirReserva = (hora: string) => {
    setSlotActivo(hora)
  }

  const confirmar = () => {
    if (!slotActivo) return
    if (nombre.trim().length < 3) {
      toast.error("Ingresa un nombre válido")
      return
    }
    if (telefono.trim().length < 7) {
      toast.error("Ingresa un teléfono válido")
      return
    }
    setEnviando(true)
    // Simula el guardado de la reserva (sin base de datos por ahora).
    setTimeout(() => {
      setReservas((prev) => [
        ...prev,
        {
          cancha: canchaId,
          fecha,
          hora: slotActivo,
          nombre: nombre.trim(),
          telefono: telefono.trim(),
        },
      ])
      setEnviando(false)
      setSlotActivo(null)
      setNombre("")
      setTelefono("")
      toast.success("¡Reserva confirmada!", {
        description: `${cancha.nombre} · ${formatHora(slotActivo)}`,
      })
    }, 700)
  }

  const disponiblesHoy = HORAS.filter(
    (h) => !estaOcupado(h) && !horaPasada(h),
  ).length

  return (
    <section id="reservas" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <div className="mb-8 flex flex-col gap-2">
        <Badge variant="secondary" className="w-fit gap-1.5">
          <Clock className="h-3 w-3" />
          Disponibilidad en vivo
        </Badge>
        <h2 className="font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Reserva tu horario
        </h2>
        <p className="max-w-xl text-pretty leading-relaxed text-muted-foreground">
          Elige la cancha, el día y el horario disponible. Confirma tu reserva
          en segundos.
        </p>
      </div>

      {/* Selector de canchas */}
      <div className="mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {CANCHAS.map((c) => {
          const activa = c.id === canchaId
          return (
            <button
              key={c.id}
              onClick={() => setCanchaId(c.id)}
              className={cn(
                "rounded-xl border p-4 text-left transition-all",
                activa
                  ? "border-primary bg-primary text-primary-foreground shadow-sm"
                  : "border-border bg-card text-card-foreground hover:border-primary/40 hover:bg-accent/40",
              )}
            >
              <p className="font-heading text-sm font-bold leading-tight">
                {c.nombre}
              </p>
              <p
                className={cn(
                  "mt-1 text-xs",
                  activa ? "text-primary-foreground/80" : "text-muted-foreground",
                )}
              >
                {c.tipo} · {c.jugadores}
              </p>
              <p
                className={cn(
                  "mt-2 text-sm font-semibold",
                  activa ? "text-primary-foreground" : "text-primary",
                )}
              >
                {formatPrecio(c.precioHora)}/h
              </p>
            </button>
          )
        })}
      </div>

      {/* Selector de días */}
      <div className="mb-6 flex gap-2 overflow-x-auto pb-2">
        {dias.map((d, i) => {
          const iso = fechaISO(d)
          const activo = iso === fecha
          return (
            <button
              key={iso}
              onClick={() => setFecha(iso)}
              className={cn(
                "flex min-w-16 flex-col items-center rounded-xl border px-3 py-2 transition-all",
                activo
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card text-card-foreground hover:border-primary/40 hover:bg-accent/40",
              )}
            >
              <span className="text-xs font-medium opacity-80">
                {i === 0 ? "Hoy" : DIAS_SEMANA[d.getDay()]}
              </span>
              <span className="font-heading text-lg font-bold leading-none">
                {d.getDate()}
              </span>
              <span className="text-xs opacity-80">{MESES[d.getMonth()]}</span>
            </button>
          )
        })}
      </div>

      {/* Leyenda + resumen */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-sm border border-primary/40 bg-card" />
            Disponible
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-sm bg-primary" />
            Reservado por ti
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-sm bg-muted" />
            No disponible
          </span>
        </div>
        <p className="text-sm font-medium text-foreground">
          {disponiblesHoy} horarios libres
        </p>
      </div>

      {/* Grilla de horarios */}
      <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-6">
        {HORAS.map((hora) => {
          const reservado = estaReservado(hora)
          const ocupado = estaOcupado(hora)
          const pasada = horaPasada(hora)
          const deshabilitado = ocupado || pasada

          return (
            <button
              key={hora}
              disabled={deshabilitado}
              onClick={() => abrirReserva(hora)}
              className={cn(
                "flex flex-col items-center justify-center rounded-lg border py-3 text-sm font-medium transition-all",
                reservado &&
                  "border-primary bg-primary text-primary-foreground",
                !reservado &&
                  deshabilitado &&
                  "cursor-not-allowed border-transparent bg-muted text-muted-foreground/60",
                !deshabilitado &&
                  "border-border bg-card text-card-foreground hover:border-primary hover:bg-accent/50 hover:shadow-sm",
              )}
            >
              <span>{formatHora(hora)}</span>
              {reservado ? (
                <span className="mt-0.5 flex items-center gap-1 text-[10px] font-semibold">
                  <Check className="h-3 w-3" /> Tu reserva
                </span>
              ) : deshabilitado ? (
                <span className="mt-0.5 flex items-center gap-1 text-[10px]">
                  <Lock className="h-3 w-3" /> {pasada ? "Pasó" : "Ocupado"}
                </span>
              ) : (
                <span className="mt-0.5 text-[10px] text-primary">Libre</span>
              )}
            </button>
          )
        })}
      </div>

      {/* Diálogo de confirmación */}
      <Dialog
        open={slotActivo !== null}
        onOpenChange={(o) => !o && setSlotActivo(null)}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="font-heading">Confirmar reserva</DialogTitle>
            <DialogDescription>
              Completa tus datos para asegurar el horario.
            </DialogDescription>
          </DialogHeader>

          {slotActivo && (
            <div className="rounded-lg border border-border bg-muted/40 p-4 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Cancha</span>
                <span className="font-medium text-foreground">{cancha.nombre}</span>
              </div>
              <div className="mt-2 flex items-center justify-between">
                <span className="text-muted-foreground">Horario</span>
                <span className="font-medium text-foreground">
                  {formatHora(slotActivo)} - {formatHora(
                    HORAS[(HORAS.indexOf(slotActivo) + 1) % 24],
                  )}
                </span>
              </div>
              <div className="mt-2 flex items-center justify-between border-t border-border pt-2">
                <span className="text-muted-foreground">Total</span>
                <span className="font-heading text-base font-bold text-primary">
                  {formatPrecio(cancha.precioHora)}
                </span>
              </div>
            </div>
          )}

          <div className="grid gap-3">
            <div className="grid gap-1.5">
              <Label htmlFor="nombre">Nombre completo</Label>
              <Input
                id="nombre"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                placeholder="Ej: Juan Pérez"
              />
            </div>
            <div className="grid gap-1.5">
              <Label htmlFor="telefono">Teléfono / WhatsApp</Label>
              <Input
                id="telefono"
                value={telefono}
                onChange={(e) => setTelefono(e.target.value)}
                placeholder="Ej: 300 123 4567"
                inputMode="tel"
              />
            </div>
          </div>

          <DialogFooter>
            <Button
              variant="ghost"
              onClick={() => setSlotActivo(null)}
              disabled={enviando}
            >
              Cancelar
            </Button>
            <Button onClick={confirmar} disabled={enviando} className="gap-2">
              {enviando ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Confirmando...
                </>
              ) : (
                <>
                  <Check className="h-4 w-4" />
                  Confirmar reserva
                </>
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </section>
  )
}
