import type { Page } from '@playwright/test'
import { expect, test } from '@playwright/test'

/**
 * Two lists with identical data and identical drag behaviour. The only difference is
 * whether Reorder.Item is written in the v-for or is the root of a child component.
 *
 * The order both lists end up in is correct either way. What differs is the dragged
 * row's position during the drag: once the list reorders underneath it, it should
 * stay under the pointer.
 */

/** How far the dragged row's centre sits from the pointer, in pixels. */
async function offsetFromPointer(page: Page, testId: string, pointerY: number): Promise<number> {
  const box = await page.locator(`[data-testid="${testId}"]`).boundingBox()
  expect(box).not.toBeNull()
  return Math.abs(box!.y + box!.height / 2 - pointerY)
}

/** Drag a row upwards one frame at a time, recording how far it drifts from the pointer. */
async function dragAndWatch(page: Page, fromTestId: string, ontoTestId: string) {
  const from = await page.locator(`[data-testid="${fromTestId}"]`).boundingBox()
  const onto = await page.locator(`[data-testid="${ontoTestId}"]`).boundingBox()
  expect(from).not.toBeNull()
  expect(onto).not.toBeNull()

  const x = from!.x + from!.width / 2
  const startY = from!.y + from!.height / 2
  const endY = onto!.y + onto!.height / 2
  const steps = 30

  await page.mouse.move(x, startY)
  await page.mouse.down()
  await page.waitForTimeout(30)

  let worst = 0
  for (let step = 1; step <= steps; step++) {
    const y = startY + (endY - startY) * (step / steps)
    await page.mouse.move(x, y)
    await page.waitForTimeout(16)
    worst = Math.max(worst, await offsetFromPointer(page, fromTestId, y))
  }

  await page.mouse.up()
  await page.waitForTimeout(300)
  return worst
}

test.describe('Reorder.Item inside a child component', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/reorder/wrapped-item', { waitUntil: 'domcontentloaded' })
    await page.waitForTimeout(200)
  })

  // A row is 56px tall. Drifting more than that means it has visibly left the pointer.
  const MAX_DRIFT = 56

  test('direct: the dragged row stays under the pointer', async ({ page }) => {
    const worst = await dragAndWatch(page, 'direct-item-3', 'direct-item-0')
    expect(worst).toBeLessThan(MAX_DRIFT)
  })

  test('wrapped: the dragged row stays under the pointer', async ({ page }) => {
    const worst = await dragAndWatch(page, 'wrapped-item-3', 'wrapped-item-0')
    expect(worst).toBeLessThan(MAX_DRIFT)
  })
})
