// Optional development tool. Run with the static server listening.
const { chromium } = require('playwright')
const { writeFileSync, mkdirSync } = require('node:fs')
async function capture() {
  mkdirSync('screenshots', { recursive: true })
  const browser = await chromium.launch()
  try {
    const page = await browser.newPage({ viewport: { width: 1280, height: 800 } })
    for (const { name, query } of require('./shots.json')) {
      await page.goto('http://localhost:8080/' + query)
      await page.waitForSelector('#room svg')
      let image
      for (let quality = 94; quality >= 50; quality -= 4) {
        image = await page.screenshot({ type: 'jpeg', quality, animations: 'disabled' })
        if (image.length <= 262144) break
      }
      if (image.length > 262144) throw Error(name + ' exceeds 256 KiB')
      writeFileSync('screenshots/' + name, image)
    }
  } finally {
    await browser.close()
  }
}
capture()
