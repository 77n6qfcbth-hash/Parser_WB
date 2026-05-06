import { BasePage } from "./base_page";
import { testConfig } from "../config/config";
/**
 * Класс для главной страницы Wildberries.
 * Содержит методы для открытия страницы, закрытия всплывающего окна и выполнения поиска.
 */
export class HomePage extends BasePage {
    private searchInput = this.locator("#searchInput");
    private closePopupSelector = '[aria-label="Close"]';
/**
 * Открывает главную страницу
 * Дополнительно ждет загрузки поля поиска.
 */
    async open(): Promise<void> {
        await this.goto(testConfig.baseUrl);
        await this.searchInput.wait();
    }
/**
 * закрывает всплывающее окно, если оно появится, и ждет его исчезновения.
 * @param timeoutMs время ожидания исчезновения окна (по умолчанию 3000 мс)
 * @returns boolean, true если окно было закрыто, false если окно не появилось или не удалось закрыть
 */
    async closePopup(timeoutMs = 3000): Promise<boolean> {
        try {
            const closeButton = this.locator(this.closePopupSelector);
            await closeButton.click();
            await this.page.waitForSelector(
                this.closePopupSelector,
                {
                    hidden: true,
                    timeout: timeoutMs,
                }
            );
            return true;
        } catch {
            return false;
        }
    }
/** * Выполняет поиск товара по заданному имени.
 * Заполняет поле поиска и нажимает Enter.
 *
 * @param productName - название товара для поиска
 */
    async searchForProduct(productName: string): Promise<void> {
        await this.searchInput.fill(productName);
        await this.page.keyboard.press("Enter");
    }
}