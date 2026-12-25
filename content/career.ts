import { from, OPEN_END, until } from '@/lib/timeline'

export type Kind = 'work' | 'study' | 'cert' | 'project'

export type TrackId = 'development' | 'sound' | 'studies' | 'certificates' | 'projects'

/** Filas de la mesa. Dos seguidas con el mismo id son una pista partida en dos. */
export const rows: readonly TrackId[] = [
  'development',
  'sound',
  'studies',
  'studies',
  'certificates',
  'projects',
  'projects',
]

export type CareerId =
  | 'netcheck'
  | 'cajaRural'
  | 'amarti'
  | 'unir'
  | 'bigSchool'
  | 'tajamar'
  | 'daw'
  | 'smr'
  | 'aws'
  | 'azure'
  | 'gigManager'
  | 'ahorrosApp'
  | 'myVirtualAcademy'

export type CareerEntry = {
  id: CareerId
  kind: Kind
  /** Índice en `rows`. */
  row: number
  spans: ReadonlyArray<readonly [start: number, end: number | 'today']>
  /** Dónde va el nombre cuando no cabe dentro del bloque. */
  label?: 'before' | 'after'
  stack?: readonly string[]
  credential?: string
}

/**
 * Orden de lectura de la lista: por tipo y, dentro de cada uno, de lo más
 * reciente a lo más antiguo.
 */
export const career: readonly CareerEntry[] = [
  {
    id: 'netcheck',
    kind: 'work',
    row: 0,
    spans: [[from(2025, 9), until(2026, 4)]],
    stack: ['.NET 8', 'Angular 19', 'NGXS', 'PrimeNG', 'xUnit', 'GitHub Actions'],
  },
  {
    id: 'cajaRural',
    kind: 'work',
    row: 0,
    spans: [[from(2024, 4), until(2024, 6)]],
    label: 'after',
    stack: ['C#', 'NHibernate', 'SQL Server'],
  },
  {
    id: 'amarti',
    kind: 'work',
    row: 1,
    spans: [2023, 2024, 2025, 2026].map((year) => [from(year, 4), until(year, 10)] as const),
  },
  {
    id: 'unir',
    kind: 'study',
    row: 2,
    spans: [[from(2026, 9), OPEN_END]],
    label: 'before',
  },
  // Terminado en 2026; los meses exactos están por confirmar.
  { id: 'bigSchool', kind: 'study', row: 3, spans: [[2026.23, 2026.7]] },
  {
    id: 'tajamar',
    kind: 'study',
    row: 2,
    spans: [[from(2024, 10), until(2025, 5)]],
    stack: ['Angular', 'React', 'Vue', '.NET', 'Azure', 'AWS'],
  },
  // De los ciclos solo se dan los años; el bloque sigue el curso escolar.
  {
    id: 'daw',
    kind: 'study',
    row: 2,
    spans: [[from(2022, 9), until(2024, 6)]],
    stack: ['JavaScript', 'React'],
  },
  { id: 'smr', kind: 'study', row: 2, spans: [[from(2020, 9), until(2022, 6)]] },
  // Un certificado es una fecha, no un periodo: el ancho solo deja sitio al nombre.
  {
    id: 'aws',
    kind: 'cert',
    row: 4,
    spans: [[2025.69, 2026.04]],
    credential: 'https://www.credly.com/badges/b5d21eab-d66a-4bb8-bb49-faee26783f7c',
  },
  // 2025, sin mes confirmado.
  { id: 'azure', kind: 'cert', row: 4, spans: [[2025.3, 2025.62]] },
  {
    id: 'ahorrosApp',
    kind: 'project',
    row: 6,
    spans: [[from(2026, 11), 'today']],
    label: 'before',
    stack: ['React', 'TypeScript', 'Vite', 'Supabase', 'Cloudflare Workers'],
  },
  {
    id: 'gigManager',
    kind: 'project',
    row: 5,
    spans: [[from(2026, 11), until(2026, 11)]],
    label: 'before',
    stack: ['C#', '.NET 10', 'WPF', 'xUnit'],
  },
  {
    id: 'myVirtualAcademy',
    kind: 'project',
    row: 5,
    spans: [[2026.29, 2026.4]],
    label: 'before',
    stack: ['Vue 3', 'ASP.NET Core 9', 'Azure SQL'],
  },
]
