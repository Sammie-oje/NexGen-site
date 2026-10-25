import { webkit, devices } from "playwright";

(async () => {
  const browser = await webkit.launch({ headless: false });
  const context = await browser.newContext({ ...devices["iPhone 16 Pro Max"] });
  const page = await context.newPage();
  await page.goto("http://10.170.22.199:5173/");
  console.log(await page.title());
  await page.pause(); // keeps the window open
  await browser.close();
})();
