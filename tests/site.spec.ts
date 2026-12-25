import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

const pages = [
  {
    lang: 'es',
    path: '/',
    cv: '/cv.pdf',
    send: 'Enviar mensaje',
    failed: 'No se ha podido enviar',
  },
  { lang: 'en', path: '/en', cv: '/cv-en.pdf', send: 'Send message', failed: 'couldn’t be sent' },
] as const

for (const { lang, path, cv, send, failed } of pages) {
  test.describe(lang, () => {
    test('idioma, canónica, alternativas y CV', async ({ page, request }) => {
      await page.goto(path)
      await expect(page.locator('html')).toHaveAttribute('lang', lang)
      await expect(page.getByRole('heading', { level: 1 })).toHaveAccessibleName('Daniel Rodríguez')
      const canonical = new URL(path, 'https://www.danirolan.com').href.replace(/\/$/, '')
      await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href', canonical)
      await expect(page.locator('link[rel=alternate][hreflang]')).toHaveCount(3)

      const image = await page.locator('meta[property="og:image"]').getAttribute('content')
      expect((await request.get(new URL(image!).pathname)).ok()).toBe(true)
      expect((await request.get(cv)).headers()['content-type']).toBe('application/pdf')
      await expect(page.locator(`a[href="${cv}"]`)).toBeVisible()
    })

    for (const colorScheme of ['light', 'dark'] as const) {
      test(`accesible y sin desbordar, tema ${colorScheme}`, async ({ page }) => {
        await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' })
        await page.goto(path)
        await expect(page.locator('html')).toHaveAttribute('data-theme', colorScheme)
        const { violations } = await new AxeBuilder({ page }).analyze()
        expect(violations.map(({ id, nodes }) => [id, nodes.map((n) => n.target)])).toEqual([])
        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
        )
        expect(overflow).toBe(0)
      })
    }

    test('si el correo falla, avisa y conserva lo escrito', async ({ page }) => {
      await page.goto(path)
      const form = page.locator('form')
      await form.locator('[name=name]').fill('Ada')
      await form.locator('[name=email]').fill('ada@example.com')
      await form.locator('[name=message]').fill('Hola, Daniel')
      await page.getByRole('button', { name: send }).click()
      await expect(page.getByRole('status')).toContainText(failed)
      await expect(form.locator('[name=message]')).toHaveValue('Hola, Daniel')
    })
  })
}

test('si la petición no llega, la página sigue ahí y conserva lo escrito', async ({ page }) => {
  await page.goto('/')
  await page.route('**/*', (route) =>
    route.request().method() === 'POST' ? route.abort() : route.continue(),
  )
  const form = page.locator('form')
  await form.locator('[name=name]').fill('Ada')
  await form.locator('[name=email]').fill('ada@example.com')
  await form.locator('[name=message]').fill('Hola, Daniel')
  await form.getByRole('button').click()
  await expect(page.getByRole('status')).toContainText('No se ha podido enviar')
  await expect(form.locator('[name=message]')).toHaveValue('Hola, Daniel')
})

test('se lee entera sin JavaScript', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, baseURL })
  const page = await context.newPage()
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  for (const title of ['Desarrollador full stack', 'Desarrollador .NET en prácticas']) {
    await expect(page.getByRole('heading', { name: title, exact: true })).toBeVisible()
  }
  await context.close()
})

test('el tema elegido se recuerda', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' })
  await page.goto('/')
  await page.getByRole('button', { name: 'Cambiar a modo Oscuro' }).click()
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
  await page.reload()
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
})

test('las pistas se manejan con el teclado', async ({ page, isMobile }) => {
  test.skip(isMobile, 'En móvil la trayectoria es una lista')
  await page.goto('/')
  const detail = page.locator('#trayectoria [aria-live]')
  await expect(detail.getByRole('heading', { level: 4 })).toHaveText('Desarrollador full stack')

  await page.getByRole('radio', { name: 'Desarrollador full stack' }).focus()
  await page.keyboard.press('ArrowDown')
  await expect(detail.getByRole('heading', { level: 4 })).toHaveText(
    'Desarrollador .NET en prácticas',
  )
  await expect(page.getByRole('radio', { checked: true })).toHaveCount(1)

  await page.locator('label', { hasText: 'DVA-C02' }).click()
  await expect(detail.getByRole('link', { name: 'Verificar en Credly' })).toBeVisible()
})

test('con movimiento reducido, el nombre se queda quieto', async ({ page }) => {
  const shape = () =>
    page
      .locator('h1 span span')
      .evaluateAll((letters) => letters.map((l) => l.getAttribute('style')))

  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  await page.waitForTimeout(500)
  const still = await shape()
  await page.waitForTimeout(500)
  expect(await shape()).toEqual(still)

  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await expect.poll(shape).not.toEqual(still)
})

test('una ruta que no existe da 404 en los dos idiomas', async ({ page }) => {
  const response = await page.goto('/no-existe')
  expect(response?.status()).toBe(404)
  await expect(page.getByText('esta página no existe')).toBeVisible()
  await expect(page.getByText('this page doesn’t exist')).toBeVisible()
})

test('robots y sitemap apuntan al dominio bueno', async ({ request }) => {
  expect(await (await request.get('/robots.txt')).text()).toContain(
    'Sitemap: https://www.danirolan.com/sitemap.xml',
  )
  const sitemap = await (await request.get('/sitemap.xml')).text()
  expect(sitemap).toContain('<loc>https://www.danirolan.com/en</loc>')
})
