# danirolan.com

[![CI](https://github.com/Danirolan21/mi-portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/Danirolan21/mi-portfolio/actions/workflows/ci.yml)

Mi portfolio: una carrera contada como una sesión de audio, porque además de desarrollador soy DJ y VJ. En español en [danirolan.com](https://www.danirolan.com) y en inglés en [danirolan.com/en](https://www.danirolan.com/en).

![Portada de la web, con el nombre en letras de anchura variable y la trayectoria en pistas de colores](public/og-es.png)

**Next.js 16 · React 19 · TypeScript · Tailwind CSS 4 · Playwright**

## Cómo está hecha

**El texto llega en el HTML.** Las dos páginas son estáticas y casi todo son componentes de servidor. Solo llevan JavaScript propio cuatro piezas: la onda del nombre, las pistas, el botón de tema y el formulario. Sin JavaScript la web se lee entera, y el formulario también envía.

**La onda del nombre** mueve el eje de anchura de la tipografía Archivo.

- Al empezar se mide cuánto avanza cada letra en tres puntos del eje. Con eso se calcula, en cada fotograma, un reparto que mantiene fijo el ancho de la línea.
- Las letras se desplazan con `transform` dentro de cajas que no cambian, así que no hay saltos de diseño.
- Se para fuera de pantalla, con la pestaña oculta, tras cinco segundos sin actividad y si el sistema pide menos movimiento.

**Las pistas** son botones de opción nativos: una parada de tabulador y flechas para moverse. Son la vista ancha de una lista que en pantallas pequeñas se lee completa.

**Los textos** están en [`content/`](content), separados de los componentes. El tipo `Dictionary` obliga a los dos idiomas a tener lo mismo: si falta una traducción, no compila.

**El tema** vive en un atributo de `<html>` y los colores usan `light-dark()`. Un script mínimo lo fija antes de pintar, para que no haya destello.

**El contacto** es una acción de servidor que llama a la API de [Resend](https://resend.com). No hay claves en el navegador. Un tope diario protege el cupo de correos si un bot se salta la trampa; la cuenta la lleva la propia API, con claves de idempotencia, así que no hace falta base de datos.

### Antes y después

Móvil simulado (red de 1,6 Mb/s con 150 ms de latencia y CPU cuatro veces más lenta), las dos versiones servidas en local:

|                            | Versión anterior | Esta versión |
| -------------------------- | ---------------: | -----------: |
| El nombre se ve a los      |            4,3 s |        0,9 s |
| Pintado principal (LCP)    |      4,5 a 4,9 s |  1,1 a 1,5 s |
| JavaScript transferido     |           243 KB |       147 KB |
| Dependencias de producción |               10 |            3 |

## Estructura

```
app/
  [lang]/        Layout raíz y página. "/" sirve /es por dentro (next.config.ts)
  actions.ts     Envío del formulario
components/      Secciones y piezas de interfaz
content/         Textos por idioma y datos comunes: trayectoria, stack, proyectos
lib/             Lógica sin interfaz: escala de tiempo, onda, idiomas, correo
tests/           Playwright: lógica, recorridos y accesibilidad con axe
scripts/og.mjs   Genera la imagen que sale al compartir la web
```

## En local

Hace falta Node 26 y pnpm 10.

```bash
pnpm install
pnpm dev
```

El formulario necesita una clave de Resend. Está explicado en [`.env.example`](.env.example); sin ella, el resto funciona igual y el formulario ofrece el correo directo.

```bash
pnpm lint && pnpm typecheck
pnpm build && pnpm test
```

Los tests corren en Chromium de escritorio y en WebKit con tamaño de iPhone. La primera vez, `pnpm exec playwright install chromium webkit`.

## Licencia

© 2026 Daniel Rodríguez Lancha. Todos los derechos reservados. La tipografía [Archivo](https://github.com/Omnibus-Type/Archivo) se distribuye con licencia SIL OFL 1.1.
