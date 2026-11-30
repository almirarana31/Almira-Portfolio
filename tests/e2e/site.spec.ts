import { expect, test } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

const pages = [
  ['/', /Curiosity turned into creation/], ['/projects', 'Work'], ['/experience', 'Experience'],
  ['/research', 'Research & education'], ['/about', 'About Almira'], ['/contact', 'Contact'],
  ['/quick-view', 'Quick View'],
  ['/projects/ai-privacy', 'Does AI Invade Your Privacy?'], ['/projects/privasimu', 'PRIVASIMU'],
  ['/projects/file-butler', 'File Butler'], ['/projects/ticketnest', 'TicketNest'],
  ['/projects/desktop-pet', 'Pocket Companion'], ['/projects/cherrypick', 'CherryPick'],
  ['/projects/animal-parks', 'Animal Parks'], ['/projects/the-last-department', 'The Last Department'],
  ['/projects/the-ward', 'The Ward'],
] as const
const projectCount = pages.filter(([path]) => path.startsWith('/projects/')).length

test('published routes render and survive refresh', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', error => errors.push(error.message))
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()) })
  for (const [path, heading] of pages) {
    await page.goto(path)
    await expect(page.getByRole('heading', { level: 1, name: heading })).toBeVisible()
    await page.reload()
    await expect(page.getByRole('heading', { level: 1, name: heading })).toBeVisible()
  }
  expect(errors).toEqual([])
})

test('keyboard skip, navigation, case studies and active links', async ({ page }) => {
  await page.goto('/')
  await page.keyboard.press('Tab')
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page.locator('main')).toBeFocused()
  await page.getByRole('link', { name: '3.9 GPA BINUS University International' }).click()
  await expect(page.locator('#education')).toBeFocused()
  await page.getByRole('navigation').getByRole('link', { name: 'Work' }).click()
  await expect(page.getByRole('navigation').getByRole('link', { name: 'Work' })).toHaveAttribute('aria-current', 'page')
  await page.getByRole('link', { name: 'File Butler', exact: true }).click()
  await expect(page.getByRole('heading', { name: 'How it works' })).toBeVisible()
  await page.getByRole('link', { name: 'Back to work' }).click()
  await expect(page.getByRole('heading', { name: 'Work', exact: true })).toBeVisible()
})

test('mobile menu keyboard and Escape restore focus', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')
  const menu = page.getByRole('button', { name: 'Open menu' })
  await menu.focus()
  await page.keyboard.press('Enter')
  await expect(page.getByRole('navigation').getByRole('link', { name: 'Home' })).toBeFocused()
  await page.keyboard.press('Escape')
  await expect(menu).toBeFocused()
  await expect(menu).toHaveAttribute('aria-expanded', 'false')
  await page.keyboard.press('Space')
  await page.keyboard.press('Tab')
  await page.keyboard.press('Enter')
  await expect(page).toHaveURL(/\/projects$/)
})

test('filters, URL replay, history, empty state and reset', async ({ page }) => {
  await page.goto('/projects?q=windows+duplicates')
  await expect(page.getByRole('status')).toHaveText('1 project')
  await page.getByRole('button', { name: 'AI & Research' }).click()
  await expect(page.getByRole('heading', { name: 'No matching projects' })).toBeVisible()
  await page.goBack()
  await expect(page.getByRole('status')).toHaveText('1 project')
  await page.goForward()
  await expect(page.getByRole('status')).toHaveText('0 projects')
  await page.getByRole('button', { name: 'Show all projects' }).click()
  await expect(page.getByRole('status')).toHaveText(projectCount + ' projects')
  await page.getByLabel('Search projects').fill('discord')
  const status = page.getByRole('combobox', { name: 'Status', exact: true })
  await status.selectOption('Internship')
  await expect(page.getByRole('status')).toHaveText('0 projects')
  await status.selectOption('')
  await expect(page.getByRole('link', { name: 'TicketNest', exact: true })).toBeVisible()
  await page.getByRole('button', { name: 'Clear filters' }).click()
  await expect(page.getByRole('status')).toHaveText(projectCount + ' projects')
})

test('individual career lenses retain work, persist and respect shared URLs', async ({ page }) => {
  await page.goto('/')
  const buttons = page.getByRole('group', { name: 'Career lens' })
  for (const name of ['All work', 'IT & Product', 'Software', 'AI & Research', 'Game Development']) {
    await buttons.getByRole('button', { name, exact: true }).click()
    await expect(buttons.getByRole('button', { name, exact: true })).toHaveAttribute('aria-pressed', 'true')
    await expect(page.locator('#selected-work .project-card')).toHaveCount(projectCount)
  }
  await page.goto('/')
  await expect(buttons.getByRole('button', { name: 'Game Development' })).toHaveAttribute('aria-pressed', 'true')
  await expect(page.locator('#selected-work .project-card').first()).toContainText('Animal Parks')
  await page.goto('/?lens=ai')
  await expect(page.locator('#selected-work .project-card').first()).toContainText('Does AI Invade Your Privacy?')
})

test('theme modes, persistence, system scheme and reduced motion', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark', reducedMotion: 'reduce' })
  await page.goto('/')
  const theme = page.getByLabel('Theme')
  await expect(page.locator('html')).toHaveCSS('color-scheme', 'dark')
  await theme.selectOption('light')
  await page.reload()
  await expect(theme).toHaveValue('light')
  await expect(page.locator('html')).toHaveCSS('color-scheme', 'light')
  await theme.selectOption('dark')
  await expect(page.locator('html')).toHaveCSS('color-scheme', 'dark')
  await theme.selectOption('system')
  await expect(page.locator('.route-content')).toHaveCSS('animation-name', 'none')
})

test('workspace objects, mascot, coffee accessory and sticker reset respond to input', async ({ page }) => {
  await page.goto('/')
  const desk = page.getByRole('region', { name: 'Interactive workspace' })
  await expect(desk.getByRole('link', { name: 'Software', exact: true })).toHaveAttribute('href', '/projects?category=Software')
  const star = desk.getByRole('button', { name: /Move star sticker/ })
  await star.focus()
  await page.keyboard.press('ArrowRight')
  await expect(star).toHaveAttribute('style', /12px/)
  await desk.getByRole('button', { name: 'Reset star sticker' }).click()
  await expect(star).toHaveAttribute('style', /0px/)
  await page.mouse.move(0, 0)
  const box = (await star.boundingBox())!
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2)
  await page.mouse.down()
  await page.mouse.move(box.x + box.width / 2 + 32, box.y + box.height / 2 + 10)
  await page.mouse.up()
  await expect(star).toHaveAttribute('style', /32px/)
  await desk.getByRole('button', { name: 'Coffee break' }).click()
  await expect(desk.getByText('Coffee acquired. Pip found a star!')).toBeVisible()
  await desk.getByRole('button', { name: 'Say hello to Pip' }).click()
  await expect(desk.getByRole('link', { name: 'Animal Parks' })).toBeVisible()
  await desk.getByRole('button', { name: 'Hide Pip' }).click()
  await expect(desk.getByRole('button', { name: 'Show Pip' })).toBeFocused()
  await page.reload()
  await expect(desk.getByRole('button', { name: 'Show Pip' })).toBeVisible()
  await desk.getByRole('button', { name: 'Show Pip' }).click()
  await expect(desk.getByRole('button', { name: 'Say hello to Pip' })).toBeFocused()
})

test('exploration, case notes, skill evidence, timeline and Quick View remain reachable', async ({ page }) => {
  await page.goto('/projects')
  await page.getByRole('button', { name: 'Explore mode' }).click()
  const universe = page.getByRole('region', { name: 'Project universe' })
  await universe.getByRole('button', { name: 'Game Arcade' }).click()
  await expect(page.getByRole('status')).toHaveText('3 projects')
  await page.locator('.project-details summary').first().click()
  await expect(page.getByRole('link', { name: 'Read case study' })).toBeVisible()
  await page.getByRole('button', { name: 'Gallery', exact: true }).click()
  await expect(universe).toHaveCount(0)
  await expect(page.getByRole('status')).toHaveText('3 projects')
  await page.goto('/')
  await page.getByRole('button', { name: 'Model evaluation' }).click()
  await expect(page.getByRole('region', { name: 'Selected skill evidence' }).getByRole('link', { name: /Privacy/ })).toBeVisible()
  await page.getByRole('link', { name: 'View résumé' }).click()
  await expect(page.locator('#resume')).toBeFocused()
  await expect(page.getByRole('heading', { name: 'Quick View', level: 1 })).toBeVisible()
  await page.getByLabel('Prioritise by discipline').selectOption('game')
  await expect(page.locator('.quick-view .quick-list').first().getByRole('link').first()).toHaveText('Animal Parks')
  await page.goto('/research')
  const milestone = page.getByText('University of Twente', { exact: true })
  await milestone.click()
  await expect(page.getByText('Engineering Foundation Year', { exact: true })).toBeVisible()
})

test('touch visitors can use desk controls after discovering the coffee accessory', async ({ browser }) => {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true })
  try {
    const page = await context.newPage()
    await page.goto('/')
    const star = page.getByRole('button', { name: /Move star sticker/ })
    await star.tap()
    await expect(star).toHaveAttribute('style', /12px/)
    await page.getByRole('button', { name: 'Coffee break' }).tap()
    await expect(page.getByText('Coffee acquired. Pip found a star!')).toBeVisible()
    await page.getByRole('button', { name: 'Say hello to Pip' }).tap()
    await expect(page.getByRole('region', { name: 'Interactive workspace' }).getByRole('link', { name: 'Animal Parks' })).toBeVisible()
    await page.getByRole('link', { name: 'Games', exact: true }).tap()
    await expect(page.getByRole('status')).toHaveText('3 projects')
  } finally { await context.close() }
})

test('unknown and draft routes recover and optional assets fall back', async ({ page }) => {
  for (const path of ['/projects/neonockout', '/invalid']) {
    expect((await page.goto(path))?.status()).toBe(404)
    await expect(page.getByRole('heading', { level: 1, name: 'Page not found' })).toBeVisible()
    await expect(page.getByRole('link', { name: 'Browse work' })).toBeVisible()
  }
  await page.goto('/projects/privasimu')
  await expect(page.getByRole('img', { name: /PRIVASIMU dashboard/ })).toBeVisible()
  await page.goto('/contact')
  await expect(page.getByRole('link', { name: 'almira.rana31@gmail.com' })).toHaveAttribute('href', 'mailto:almira.rana31@gmail.com')
  await expect(page.getByRole('link', { name: '+61 432 703 879' })).toHaveAttribute('href', 'tel:+61432703879')
  await expect(page.getByRole('main').getByRole('link', { name: 'LinkedIn' })).toHaveAttribute('href', 'https://id.linkedin.com/in/almira-rana-60861b294')
})

test('the supplied portrait loads and the résumé downloads from both entry points', async ({ page, request }) => {
  const file = await request.get('/resumes/Almira_Rana_Resume.pdf')
  expect(file.ok()).toBe(true)
  expect(file.headers()['content-type']).toContain('application/pdf')
  expect((await file.body()).subarray(0, 5).toString()).toBe('%PDF-')
  for (const path of ['/quick-view#resume', '/contact#resume']) {
    await page.goto(path)
    if (path.startsWith('/quick-view')) {
      const portrait = page.getByRole('img', { name: 'Portrait of Almira Rana' })
      await expect(portrait).toBeVisible()
      expect(await portrait.evaluate((image: HTMLImageElement) => image.decode().then(() => image.naturalWidth))).toBe(844)
    }
    const downloadPromise = page.waitForEvent('download')
    await page.getByRole('link', { name: /Download résumé/ }).click()
    const download = await downloadPromise
    expect(download.suggestedFilename()).toBe('Almira_Rana_Resume.pdf')
    expect(await download.failure()).toBeNull()
  }
})

test('published evidence loads and project repositories are accessible on cards and case studies', async ({ page }) => {
  await page.goto('/projects')
  for (const [title, slug, repository] of [
    ['Does AI Invade Your Privacy?', 'ai-privacy', 'ai-privacy'],
    ['File Butler', 'file-butler', 'File-Butler'],
    ['TicketNest', 'ticketnest', 'TicketNest-v2.0'],
    ['Pocket Companion', 'desktop-pet', 'Desktop-Pet'],
    ['CherryPick', 'cherrypick', 'CherryPick'],
  ]) {
    const href = 'https://github.com/almirarana31/' + repository
    await expect(page.getByRole('link', { name: title + ' on GitHub', exact: true })).toHaveAttribute('href', href)
    await page.goto('/projects/' + slug)
    await expect(page.getByRole('link', { name: 'View on GitHub', exact: true })).toHaveAttribute('href', href)
    expect(await page.locator('.case-grid img').evaluate(async (img: HTMLImageElement) => { await img.decode(); return img.naturalWidth })).toBeGreaterThan(0)
    const trigger = page.getByRole('button', { name: /Enlarge:/ }).first()
    await trigger.click()
    await expect(page.getByRole('dialog')).toBeVisible()
    await page.keyboard.press('Escape')
    await expect(trigger).toBeFocused()
    await page.goto('/projects')
  }
  await page.goto('/experience')
  expect(await page.locator('.experience-media img').evaluate(async (img: HTMLImageElement) => { await img.decode(); return img.naturalWidth })).toBeGreaterThan(0)
})

test('prerendered HTML contains content, metadata and safe asset responses', async ({ request }) => {
  for (const [path, heading] of pages) {
    const response = await request.get(path)
    expect(response.ok()).toBe(true)
    const html = await response.text()
    expect(html).toContain('<meta property="og:title"')
    expect(html).toContain('<h1')
    expect(html).not.toContain('Loading page')
    expect(html).not.toMatch(/<script(?![^>]*\bsrc=)[\s>]/)
    if (typeof heading === 'string') expect(html.replaceAll('&amp;', '&')).toContain(heading)
    expect(html).not.toContain('evidenceNotes')
  }
  expect(await (await request.get('/robots.txt')).text()).toContain('Disallow: /')
  expect((await request.get('/icons/mark.svg')).headers()['content-type']).toContain('image/svg')
  expect((await request.get('/no-asset.webp')).status()).toBe(404)
})

test('static deep links retain readable content without scripts', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false })
  try {
    const page = await context.newPage()
    await page.goto('/projects')
    await page.getByRole('link', { name: 'Does AI Invade Your Privacy?', exact: true }).click()
    await expect(page.getByRole('heading', { level: 1, name: 'Does AI Invade Your Privacy?' })).toBeVisible()
    await expect(page.getByRole('heading', { name: 'My contribution' })).toBeVisible()
  } finally { await context.close() }
})

test('text enlargement preserves the reading layout', async ({ page }) => {
  await page.setViewportSize({ width: 768, height: 1024 })
  for (const path of ['/', '/projects', '/projects/ai-privacy', '/contact', '/quick-view']) {
    await page.goto(path)
    await page.evaluate(() => { document.documentElement.style.fontSize = '200%' })
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(768)
    await expect(page.locator('h1')).toBeVisible()
  }
})

for (const width of [320, 390, 768, 1440]) {
  test('reflow at ' + width + 'px', async ({ page }) => {
    await page.setViewportSize({ width, height: width === 768 ? 1024 : width === 1440 ? 900 : 844 })
    for (const path of ['/', '/projects', '/projects/ai-privacy', '/contact', '/quick-view', '/projects?view=explore']) {
      await page.goto(path)
      if (path.includes('explore')) await expect(page.getByRole('region', { name: 'Project universe' })).toBeVisible()
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width)
    }
  })
}
for (const theme of ['light', 'dark'] as const) {
  test('axe WCAG checks in ' + theme, async ({ page }) => {
    await page.emulateMedia({ colorScheme: theme })
    for (const path of [...pages.map(([path]) => path), '/projects?view=explore']) {
      await page.goto(path)
      await expect(page.locator('h1')).toBeVisible()
      if (path.includes('explore')) await expect(page.getByRole('region', { name: 'Project universe' })).toBeVisible()
      const result = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze()
      expect(result.violations.map(item => ({ id: item.id, nodes: item.nodes.map(node => node.target) })), path).toEqual([])
    }
  })
}
