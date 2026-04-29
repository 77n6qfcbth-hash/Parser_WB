const puppeteer = require("puppeteer");

(async () => {
  const browser = await puppeteer.launch({
    bindAddress: "0.0.0.0",
    args: [
      "--no-sandbox",
       "--disable-gpu",
      "--disable-setuid-sandbox",
      "--disable-dev-shm-usage",
      "--disable-blink-features=AutomationControlled",
    ],
  });
  const page = await browser.newPage();
  await page.setUserAgent(
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/135.0.0.0 Safari/537.36"
);
  await page.goto("https://www.wildberries.ru/", { waitUntil: "networkidle2" });
  await page.locator('[aria-label="Close"]').click();
  await page.locator('#searchInput').fill("транспортир");
  await page.keyboard.press('Enter');
  await page.locator('::-p-text(По популярности)').click();
  await page.locator('::-p-text(По возрастанию цены)').click();
  await page.locator('::-p-text(Применить)').click();
  await new Promise(resolve => setTimeout(resolve, 2000));
  const names = await page.$$eval(
    '.product-card__name',
    els => els.map(el => el.textContent)
  );
  const prices = await page.$$eval(
    '.price__lower-price',
    els => els.map(el => el.textContent)
  );
  for (let i = 0; i < 10; i++) {
    console.log(`${names[i]} - ${prices[i]}`);
  }
  await browser.close();
})(); 