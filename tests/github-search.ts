import { chromium } from "playwright";

async function githubSearch() {
  const browser = await chromium.launch({ headless: false });
  const page = await browser.newPage();
  await page.goto('https://github.com/');

  const searchButton = page.locator('button[aria-label*="Search"]');
  await page.waitForTimeout(5000);
  await searchButton.click();

  const searchBox = page.locator('#query-builder-test');
  await page.waitForTimeout(5000);
  await searchBox.fill('playwright');
  await page.waitForTimeout(5000);
  await searchBox.press('Enter');

  const playwrightLink = page.locator('a:has-text("Playwright")').first();
  await page.waitForTimeout(5000);
  await playwrightLink.click();

  await page.waitForTimeout(10000);
  await page.close();
  await browser.close();
}

githubSearch();