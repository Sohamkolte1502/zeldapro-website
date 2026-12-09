import { chromium } from 'playwright'
import { mkdirSync } from 'fs'
import { join } from 'path'

const BASE = 'http://127.0.0.1:5173'
const VIEWPORTS = [
  { name: '1440', width: 1440, height: 900 },
  { name: '1920', width: 1920, height: 1080 },
]
const ROUTES = ['/', '/about', '/services', '/contact']
const OUT = join(process.cwd(), 'scripts', 'audit-output', 'desktop-before')
mkdirSync(OUT, { recursive: true })

const browser = await chromium.launch({ channel: 'msedge', headless: true })
for (const route of ROUTES) {
  for (const vp of VIEWPORTS) {
    const page = await browser.newPage()
    await page.setViewportSize({ width: vp.width, height: vp.height })
    await page.goto(BASE + route, { waitUntil: 'networkidle', timeout: 60000 })
    await page.waitForTimeout(500)
    await page.screenshot({
      path: join(OUT, `${route.replace(/\//g, '_') || 'home'}_${vp.name}.png`),
      fullPage: false,
    })
    await page.close()
  }
}
await browser.close()
console.log('Desktop snaps in', OUT)