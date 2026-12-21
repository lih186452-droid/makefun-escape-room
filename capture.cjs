// Optional offline screenshot tool.
const { chromium } = require(require.resolve('playwright',{paths:[__dirname,__dirname+'/../tools']}))
const { writeFileSync, mkdirSync, rmSync } = require('node:fs')
const entry = require('node:url').pathToFileURL('game/index.html').href
async function playThrough(page) {
  await page.goto(entry)
  const times = (n, action) => Array(n).fill(action)
  for (const action of [
    'Begin','Plant','Brass key','Drawer','Collect','UV torch','Painting','Close',
    'Clock',...times(10,'Hour'),...times(5,'Minute'),'Wind','Books','Close',
    'Gear','Safe',...times(5,'Right'),'Set','Right','Right','Set',
    ...times(5,'Left'),'Set','Keycard','Keypad'
  ]) await page.locator('[data-a="'+action+'"]').click()
  await page.keyboard.type('9341')
  await page.waitForSelector('.Victory')
}
async function capture() {
  mkdirSync('screenshots', { recursive: true })
  const browser = await chromium.launch({args:['--single-process','--no-zygote','--disable-gpu']})
  try {
    const page = await browser.newPage({ viewport: { width: 1280, height: 800 } })
    page.setDefaultTimeout(4000)
    const errors = []
    page.on('pageerror', error => errors.push(error))
    await page.context().setOffline(true)
    await playThrough(page)
    const images = new Map()
    for (const { name, query } of require('./shots.json')) {
      await page.goto(entry + query)
      await page.waitForSelector('#room svg')
      let image
      for (let quality = 94; quality >= 50; quality -= 4) {
        image = await page.screenshot({ type: 'jpeg', quality, animations: 'disabled' })
        if (image.length < 262144) break
      }
      if (image.length >= 262144) throw Error(name + ' exceeds 256 KiB')
      images.set(name, image)
    }
    if (errors.length) throw errors[0]
    for (const [name,image] of images) writeFileSync('screenshots/' + name, image)
    rmSync('screenshots/2-drawer.jpg', {force:true})
  } finally {
    await browser.close()
  }
}
capture()
