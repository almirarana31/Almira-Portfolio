import { expect, test } from '@playwright/test'

for (const viewport of [{ name: 'desktop', width: 1440, height: 900 }, { name: 'mobile', width: 390, height: 844 }]) {
  test('screenshot evidence on ' + viewport.name, async ({ page }) => {
    await page.setViewportSize(viewport)
    await page.emulateMedia({ colorScheme: 'light', reducedMotion: 'reduce' })
    for (const [name, path] of [['home', '/'], ['work', '/projects'], ['case-study', '/projects/ai-privacy'], ['experience', '/experience']]) {
      await page.goto(path)
      await expect(page.locator('h1')).toBeVisible()
      await page.evaluate(() => document.fonts.ready.then(() => undefined))
      await page.locator('main img').evaluateAll(images => Promise.all(images.map(element => {
        const image = element as HTMLImageElement
        image.loading = 'eager'
        return image.decode()
      })))
      await page.screenshot({ path: 'qa/screenshots/' + viewport.name + '-' + name + '.png', fullPage: true, animations: 'disabled' })
    }
  })
}
