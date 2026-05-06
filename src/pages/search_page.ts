import { BasePage } from "./base_page";
/**
 * Класс для страницы результатов поиска Wildberries.
 * Содержит методы для сортировки товаров и получения информации о товарах.
 */
export class SearchPage extends BasePage {
    private sortButton = this.locator('::-p-text(По популярности)');
    private sortByPrice = this.locator('::-p-text(По возрастанию цены)');
    private applyButton = this.locator('::-p-text(Применить)');
    private pricesSelector = ".price__lower-price";
    private namesSelector = ".product-card__name";

    /**
     * Сортирует товары по возрастанию цены
     * и дожидается обновления каталога.
     */
    async sortByPriceAscending(): Promise<void> {
        // Ждем, пока цены станут видимыми, и сохраняем цену первого товара до сортировки
        await this.page.waitForSelector(
            this.pricesSelector,
            {
                visible: true,
                timeout: 10000,
            }
        );
        const firstPriceBefore = await this.page.$eval(
            this.pricesSelector,
            el => el.textContent?.trim() || ""
        );

        await this.sortButton.click();
        await this.sortByPrice.click();
        await this.applyButton.click();
        // Ждем обновление каталога, проверяя, что цена первого товара изменилась
        await this.page.waitForFunction(
            (selector, oldValue) => {
                const currentPrice =
                    document.querySelector(selector)?.textContent?.trim();

                return currentPrice !== oldValue;
            },
            {},
            this.pricesSelector,
            firstPriceBefore
        );
    }
    /**
     * Собирает названия и цены товаров 
     * @returns массив объектов с названиями и ценами товаров
     */
    async getProductNamesAndPrices(): Promise<{ name: string; price: string }[]> {

        const names = await this.page.$$eval(this.namesSelector, elements =>
            elements.map(el => el.textContent?.trim() || "")
        );
        const prices = await this.page.$$eval(this.pricesSelector, elements =>
            elements.map(el => el.textContent?.trim() || "")
        );
        return names.map((name, index) => ({ name, price: prices[index] }));
    }
}