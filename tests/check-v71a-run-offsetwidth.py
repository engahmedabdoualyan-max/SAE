# Manual browser check (requires playwright + chromium). 
# Usage: python3 tests/check-v71a-run-offsetwidth.py http://localhost:8765/
import sys, asyncio
from playwright.async_api import async_playwright
URL = sys.argv[1] if len(sys.argv) > 1 else 'http://localhost:8765/'

async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        context = await browser.new_context(viewport={'width':390,'height':800})
        page = await context.new_page()
        await page.goto(URL, wait_until='domcontentloaded', timeout=30000)
        await page.wait_for_timeout(1500)
        # go to Run step
        await page.click('#rp-step-run')
        await page.wait_for_timeout(500)
        w1 = await page.locator('[data-call-click="rpRunEngine"]').bounding_box()
        w2 = await page.locator('[data-call-click="rpRunAllPresets"]').bounding_box()
        print('runEngine box:', w1)
        print('runAll box:', w2)
        assert w1 and w1['width'] > 40, 'Run engine button not visible'
        assert w2 and w2['width'] > 40, 'Run all presets button not visible'
        # step bar navigation
        await page.click('#rp-step-report')
        await page.wait_for_timeout(200)
        rbox = await page.locator('#rp-sec-report').bounding_box()
        print('report box:', rbox)
        assert rbox and rbox['width'] > 100
        await browser.close()
        print('OK')

asyncio.run(main())
