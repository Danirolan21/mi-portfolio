import { Archivo } from 'next/font/google'

/** Variable en peso y anchura: la onda del nombre necesita el eje wdth. */
export const archivo = Archivo({
  subsets: ['latin'],
  axes: ['wdth'],
  variable: '--font-archivo',
})
