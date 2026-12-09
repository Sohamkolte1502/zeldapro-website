import { chromium } from 'playwright'
import { mkdirSync, writeFileSync } from 'fs'
import { join } from 'path'

const BASE = 'http://127.0.0.1:5173'
const VIEWPORTS = [
  { name: '360x800', width: 360, height: 800 },
  { name: '390x844', width: 390, height: 844 },
  { name: '768x1024', width: 768, height: 1024 },
]
const ROUTES = [
  '/',
  '/about',
  '/services',
  '/ai-solutions',
  '/ai-solutions/enterprise-generative-ai',
  '/ai-solutions/agentic-workflow-systems',
  '/ai-solutions/predictive-decision-intelligence',
  '/ai-solutions/computer-vision',
  '/ai-solutions/industrial-iot-intelligence',
  '/ai-solutions/ai-enabled-digital-products',
  '/industries',
  '/insights',
  '/contact/careers',
  '/contact',
]

const OUT = join(process.cwd(), 'scripts', 'audit-output')
mkdirSync(OUT, { recursive: true })

const auditPage = async (page) =>
  page.evaluate(() => {
    const vw = window.innerWidth
    const docW = document.documentElement.scrollWidth
    const horizontalScroll = docW > vw + 1

    const offenders = []
    const all = document.querySelectorAll('body *')
    for (const el of all) {
      const rect = el.getBoundingClientRect()
      if (rect.width < 8 || rect.height < 8) continue
      const style = getComputedStyle(el)
      if (style.position === 'fixed' || style.visibility === 'hidden' || style.display === 'none')
        continue
      if (rect.right > vw + 2 || rect.left < -2) {
        const tag = el.tagName.toLowerCase()
        const id = el.id ? `#${el.id}` : ''
        const cls =
          el.classList.length > 0
            ? '.' + [...el.classList].slice(0, 3).join('.')
            : ''
        offenders.push({
          selector: `${tag}${id}${cls}`,
          right: Math.round(rect.right),
          left: Math.round(rect.left),
          width: Math.round(rect.width),
        })
      }
    }

    const smallTaps = []
    const interactive = document.querySelectorAll(
      'a, button, input, select, textarea, [role="button"], summary',
    )
    for (const el of interactive) {
      const rect = el.getBoundingClientRect()
      const style = getComputedStyle(el)
      if (style.display === 'none' || style.visibility === 'hidden') continue
      if (rect.width === 0 && rect.height === 0) continue
      if (rect.width < 44 || rect.height < 44) {
        const tag = el.tagName.toLowerCase()
        const label =
          el.getAttribute('aria-label') ||
          el.textContent?.trim().slice(0, 40) ||
          el.getAttribute('name') ||
          ''
        smallTaps.push({
          tag,
          label,
          w: Math.round(rect.width),
          h: Math.round(rect.height),
        })
      }
    }

    const smallInputs = []
    for (const el of document.querySelectorAll('input, select, textarea')) {
      const fs = parseFloat(getComputedStyle(el).fontSize)
      if (fs && fs < 16) {
        smallInputs.push({
          id: el.id || el.name || el.type,
          fontSize: fs,
        })
      }
    }

    const stickyCovers = []
    const fixedEls = [...document.querySelectorAll('*')].filter((el) => {
      const p = getComputedStyle(el).position
      return p === 'fixed' || p === 'sticky'
    })
    const main = document.querySelector('main') || document.body
    const mainRect = main.getBoundingClientRect()
    for (const el of fixedEls) {
      const r = el.getBoundingClientRect()
      if (r.height < 20) continue
      const tag = el.tagName.toLowerCase()
      const cls = el.className && typeof el.className === 'string' ? el.className.slice(0, 60) : ''
      stickyCovers.push({ tag, cls, top: Math.round(r.top), height: Math.round(r.height) })
    }

    return {
      vw,
      docW,
      horizontalScroll,
      offenderCount: offenders.length,
      offenders: offenders.slice(0, 15),
      smallTapCount: smallTaps.length,
      smallTaps: smallTaps.slice(0, 20),
      smallInputs,
      fixedSticky: stickyCovers.slice(0, 10),
      mainTop: Math.round(mainRect.top),
    }
  })

const browser = await chromium.launch({
  channel: 'msedge',
  headless: true,
})
const results = []

for (const route of ROUTES) {
  for (const vp of VIEWPORTS) {
    const page = await browser.newPage()
    await page.setViewportSize({ width: vp.width, height: vp.height })
    const url = BASE + route
    const response = await page.goto(url, { waitUntil: 'networkidle', timeout: 60000 })
    await page.waitForTimeout(800)
    const audit = await auditPage(page)
    const shot = join(OUT, `${route.replace(/\//g, '_') || 'home'}_${vp.name}.png`.replace(/^_/, ''))
    await page.screenshot({ path: shot, fullPage: true })
    results.push({
      route,
      viewport: vp.name,
      status: response?.status(),
      ...audit,
      screenshot: shot,
    })
    await page.close()
  }
}

writeFileSync(join(OUT, 'report.json'), JSON.stringify(results, null, 2))
console.log('Wrote', join(OUT, 'report.json'), 'entries:', results.length)

const problems = results.filter((r) => r.horizontalScroll || r.smallTapCount > 5 || r.smallInputs.length)
console.log('Routes with issues:', problems.length)

await browser.close()