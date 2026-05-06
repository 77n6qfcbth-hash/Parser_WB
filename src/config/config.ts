/**
 * Конфигурация запуска браузера.
 */
export const browserConfig = {
  bindAddress: "0.0.0.0",
  args: [
    "--no-sandbox",
    "--disable-gpu",
    "--disable-setuid-sandbox",
    "--disable-dev-shm-usage",
    "--disable-blink-features=AutomationControlled",
  ],
};
/**
 *  конфигурация тестового окружения.
 */
export const testConfig = {
  baseUrl: "https://www.wildberries.ru/",
  userAgent:
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/135.0.0.0 Safari/537.36",
};