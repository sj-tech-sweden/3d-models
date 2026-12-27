import { expect, test } from '@playwright/test'
import { BASE_MODELS } from '../src/index.js'

// How much of a canvas has something drawn on it, from 0 to 1.
const drawn = canvas => canvas.evaluate((node) => {
  const copy = document.createElement('canvas')
  copy.width = node.width
  copy.height = node.height
  const context = copy.getContext('2d')
  context.drawImage(node, 0, 0)
  const { data } = context.getImageData(0, 0, copy.width, copy.height)
  let count = 0
  for (let i = 3; i < data.length; i += 4) if (data[i]) count += 1
  return count / (data.length / 4)
})

test('every model is drawn, without errors and without the internet', async ({ page, baseURL }) => {
  const faults = []
  page.on('request', (request) => { if (!request.url().startsWith(baseURL) && !/^(data|blob):/.test(request.url())) faults.push(request.url()) })
  page.on('console', (message) => { if (['error', 'warning'].includes(message.type()) && !message.text().includes('GPU stall')) faults.push(message.text()) })
  page.on('pageerror', error => faults.push(error.message))
  await page.goto('/')
  const cards = page.locator('[data-model]')
  await expect(cards).toHaveCount(BASE_MODELS.length) // all but the plain box, and the open case
  for (const card of await cards.all()) expect(await drawn(card.locator('canvas')), await card.getAttribute('data-model')).toBeGreaterThan(0.01)
  expect(faults).toEqual([])
})

test('a sofa can be seen in another colour, and a speaker has none to choose', async ({ page }) => {
  await page.goto('/')
  await page.locator('[data-model="sofa"]').click()
  const before = await page.locator('#view').screenshot()
  await page.getByLabel('Colour').fill('#c23b34')
  expect((await page.locator('#view').screenshot()).equals(before)).toBe(false)
  await page.getByRole('button', { name: 'Close' }).click()
  await page.locator('[data-model="speaker"]').click()
  await expect(page.getByLabel('Colour')).toBeHidden()
})

test('a model can be seen in another size', async ({ page }) => {
  await page.goto('/')
  await page.locator('[data-model="speaker"]').click()
  const shot = () => page.locator('#view').screenshot()
  const before = await shot()
  await page.getByLabel('Width, cm').fill('150')
  expect((await shot()).equals(before)).toBe(false)
  await page.getByRole('button', { name: 'Close' }).click()
  await expect(page.getByRole('dialog')).toBeHidden()
})
