import { chromium } from 'playwright'
import { mkdirSync } from 'fs'
import { join } from 'path'

const BASE = 'http://127.0.0.1:5173/'
const OUT = join(process.cwd(), 'scripts', 'audit-output', 'home-anim')
mkdirSync(OUT, { recursive: true })

const browser = await chromium.launch({ channel: 'msedge', headless: true })
for (const { name, width, height } of [
  { name: '390x844', width: 390, height: 844 },
  { name: '360x800', width: 360, height: 800 },
  { name: '1440', width: 1440, height: 900 },
  { name: '1920', width: 1920, height: 1080 },
]) {
  const page = await browser.newPage()
  await page.setViewportSize({ width, height })
  await page.goto(BASE, { waitUntil: 'networkidle', timeout: 60000 })
  await page.waitForTimeout(1200)
  const metrics = await page.evaluate(() => ({
    hs: document.documentElement.scrollWidth > window.innerWidth + 1,
    stacked: !!document.querySelector('.hn-hero-scene--stacked'),
    backdrop: !!document.querySelector('.hn-hero-scene--backdrop:not(.hn-hero-scene--stacked)'),
    illustH: document.querySelector('.hn-hero-scene--stacked')?.getBoundingClientRect().height,
  }))
  await page.screenshot({ path: join(OUT, `home_${name}.png`), fullPage: false })
  console.log(name, metrics)
  await page.close()
}
await browser.close()