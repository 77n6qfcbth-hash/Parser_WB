import puppeteer,{Browser,Page} from "puppeteer";
import { browserConfig, testConfig } from "../config/config";

/**
 * Создает и настраивает экземпляр браузера.
 * Применяет конфигурацию запуска и user-agent.
 *
 * @returns объект browser и page
 */
export async function createBrowser(): Promise<{browser: Browser, page: Page}>{
    const browser = await puppeteer.launch(browserConfig);
    const page = await browser.newPage();
    await page.setUserAgent(testConfig.userAgent);
    return {browser, page};
}