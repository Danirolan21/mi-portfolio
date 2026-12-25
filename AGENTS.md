# Guía para agentes

Portfolio de Daniel Rodríguez Lancha, desarrollador full stack .NET. Quien más importa es quien selecciona: entra desde el CV o LinkedIn, muchas veces con el móvil, y decide en menos de un minuto. El repo es público y también forma parte del portfolio.

El README explica cómo está hecha la web. Aquí van las reglas.

## Contenido

- La verdad sobre los datos está en `content/` y en los CV de `public/`. No inventes cifras, tecnologías ni logros: si falta un dato, pregunta.
- Todo texto visible va en `content/es.ts` y `content/en.ts`. El inglés se escribe natural, no se traduce palabra por palabra.
- AZ-204 está retirada por Microsoft: no digas que está vigente.
- AhorrosApp es privada: solo texto, sin enlace ni capturas.
- No publiques el teléfono ni otros datos personales fuera del CV.

## Diseño

- El color significa algo: naranja trabajo, violeta estudios, verde certificados, amarillo proyectos. Lo demás es tinta y gris.
- Los colores salen de los tokens de `app/globals.css`, nunca en hexadecimal dentro de un componente.
- Dos cortes: `md` (dos columnas) y `wide` (pistas y tabla). Por debajo de `wide`, listas.
- Todo tiene que funcionar en claro y oscuro, con teclado y con movimiento reducido.

## Código

- Componentes de servidor por defecto. `'use client'` solo donde haya interacción.
- La lógica que se pueda separar del DOM va en `lib/`, con su test.
- Antes de añadir una dependencia, comprueba que no baste con la plataforma.
- Comprueba con `pnpm format:check`, `pnpm lint`, `pnpm typecheck`, `pnpm build` y `pnpm test`.

## Git

- Conventional Commits, en español y pequeños. Sin líneas de atribución a herramientas ni a asistentes.
- `master` es producción: Vercel la despliega. Nada llega ahí sin el sí expreso de Daniel.
