export type Cancha = {
  id: string
  nombre: string
  tipo: string
  jugadores: string
  precioHora: number
  superficie: string
}

export const CANCHAS: Cancha[] = [
  {
    id: "cancha-1",
    nombre: "Cancha Gigante - La Principal",
    tipo: "Cancha gigante",
    jugadores: "11 vs 11",
    precioHora: 230000,
    superficie: "Grama sintética FIFA Quality",
  },
  {
    id: "cancha-2",
    nombre: "Cancha Pequeña 1 - El Potrero",
    tipo: "Cancha pequeña",
    jugadores: "5 vs 5",
    precioHora: 130000,
    superficie: "Grama sintética premium",
  },
  {
    id: "cancha-3",
    nombre: "Cancha Pequeña 2 - La Tribuna",
    tipo: "Cancha pequeña",
    jugadores: "5 vs 5",
    precioHora: 130000,
    superficie: "Grama sintética de alto tráfico",
  },
  {
    id: "cancha-4",
    nombre: "Cancha Pequeña 3 - El Bombo",
    tipo: "Cancha pequeña",
    jugadores: "5 vs 5",
    precioHora: 130000,
    superficie: "Grama sintética con iluminación LED",
  },
]

// Horario 24 horas: slots de 1 hora de 00:00 a 23:00
export const HORAS: string[] = Array.from({ length: 24 }, (_, i) => {
  return `${String(i).padStart(2, "0")}:00`
})

export function formatHora(hora: string): string {
  const [h] = hora.split(":").map(Number)
  const periodo = h < 12 ? "a.m." : "p.m."
  const h12 = h % 12 === 0 ? 12 : h % 12
  return `${h12}:00 ${periodo}`
}

export function formatPrecio(valor: number): string {
  return new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0,
  }).format(valor)
}

export type EstadoSlot = "disponible" | "ocupado" | "seleccionado"

// Genera disponibilidad pseudo-aleatoria pero estable por cancha+fecha+hora.
// Así la "disponibilidad de ejemplo" se ve realista sin base de datos.
export function ocupadoPorDefecto(
  canchaId: string,
  fecha: string,
  hora: string,
): boolean {
  const seed = `${canchaId}-${fecha}-${hora}`
  let hash = 0
  for (let i = 0; i < seed.length; i++) {
    hash = (hash << 5) - hash + seed.charCodeAt(i)
    hash |= 0
  }
  const horaNum = Number(hora.split(":")[0])
  // Madrugada (0-5h) casi siempre libre, tardes/noches más ocupadas.
  const factor = horaNum >= 17 && horaNum <= 22 ? 3 : horaNum < 6 ? 9 : 5
  return Math.abs(hash) % factor === 0
}
