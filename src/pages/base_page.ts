import { Locator, Page } from "puppeteer";

/**
 * Базовый класс для всех Page Object.
 */
export abstract class BasePage {
    protected page: Page;

    constructor(page: Page) {
        this.page = page;
    }
    //метод для создания локаторов
    protected locator(selector: string): Locator<Element> {
        return this.page.locator(selector);
    }
    //метод для открытия страницы 
    protected async goto(url: string) {
        await this.page.goto(url,
            { waitUntil: "networkidle2" });
    }

}