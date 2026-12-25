import type { Kind } from './career'

export type ColumnId =
  | 'netcheck'
  | 'cajaRural'
  | 'myVirtualAcademy'
  | 'gigManager'
  | 'ahorrosApp'
  | 'thisSite'
  | 'training'

export const columns: readonly ColumnId[] = [
  'netcheck',
  'cajaRural',
  'myVirtualAcademy',
  'gigManager',
  'ahorrosApp',
  'thisSite',
  'training',
]

/** Palabras que cambian con el idioma. El resto de celdas son nombres propios. */
export type StackWord = 'yes' | 'master' | 'database'

export type Cell = { kind: Kind } & ({ word: StackWord } | { text: string })

export type TechId =
  | 'dotnet'
  | 'aspnet'
  | 'efcore'
  | 'nhibernate'
  | 'sqlserver'
  | 'angular'
  | 'vue'
  | 'react'
  | 'typescript'
  | 'xunit'
  | 'actions'
  | 'azure'
  | 'aws'

const work = (text?: string): Cell =>
  text ? { kind: 'work', text } : { kind: 'work', word: 'yes' }
const project = (text?: string): Cell =>
  text ? { kind: 'project', text } : { kind: 'project', word: 'yes' }
const master: Cell = { kind: 'study', word: 'master' }

export const stack: ReadonlyArray<{ id: TechId; cells: Partial<Record<ColumnId, Cell>> }> = [
  {
    id: 'dotnet',
    cells: {
      netcheck: work('.NET 8'),
      cajaRural: work(),
      myVirtualAcademy: project('.NET 9'),
      gigManager: project('.NET 10'),
      training: master,
    },
  },
  { id: 'aspnet', cells: { netcheck: work(), myVirtualAcademy: project() } },
  { id: 'efcore', cells: { netcheck: work(), myVirtualAcademy: project() } },
  { id: 'nhibernate', cells: { cajaRural: work() } },
  { id: 'sqlserver', cells: { cajaRural: work(), myVirtualAcademy: project('Azure SQL') } },
  { id: 'angular', cells: { netcheck: work('Angular 19'), training: master } },
  { id: 'vue', cells: { myVirtualAcademy: project(), training: master } },
  {
    id: 'react',
    cells: { ahorrosApp: project('React'), thisSite: project('Next.js 16'), training: master },
  },
  {
    id: 'typescript',
    cells: {
      netcheck: work(),
      myVirtualAcademy: project(),
      ahorrosApp: project(),
      thisSite: project(),
    },
  },
  {
    id: 'xunit',
    cells: {
      netcheck: work(),
      myVirtualAcademy: project('9 tests'),
      gigManager: project('22 tests'),
    },
  },
  {
    id: 'actions',
    cells: {
      netcheck: work(),
      myVirtualAcademy: project(),
      gigManager: project(),
      thisSite: project(),
    },
  },
  {
    id: 'azure',
    cells: {
      myVirtualAcademy: { kind: 'project', word: 'database' },
      training: { kind: 'cert', text: 'AZ-204' },
    },
  },
  { id: 'aws', cells: { training: { kind: 'cert', text: 'DVA-C02' } } },
]
