import { HomePage } from "../pages/home_page";
import { SearchPage } from "../pages/search_page";
import { createBrowser } from "../browser_launch/browser";
/** 
 * Тест для проверки сортировки товаров по возрастанию цены на  Wildberries.
 * Выполняет следующие шаги:
 * 1. Открывает главную страницу Wildberries.
 * 2. Закрывает всплывающее окно, если оно появляется.
 * 3. Выполняет поиск товара "транспортир".
 * 4. Сортирует результаты по возрастанию цены.
 * 5. Получает названия и цены товаров на странице результатов.
 * 6. Выводит названия и цены первых 10 товаров в консоль.
 * 7. Проверяет, что цены отсортированы по возрастанию.
 * 8. Закрывает браузер.    
 */
(async () => {
    const { browser, page } = await createBrowser();
    try {
        const homePage = new HomePage(page);
        const searchResultPage = new SearchPage(page);

        await homePage.open();
        await homePage.closePopup(5000);
        await homePage.searchForProduct("транспортир");

        await searchResultPage.sortByPriceAscending();

        const products = await searchResultPage.getProductNamesAndPrices();

        products.slice(0, 10).forEach(product => {
            console.log(`${product.name} - ${product.price}`);
        });

        const numericPrices = products.map(product =>
            Number(product.price.replace(/[^\d]/g, ""))
        );
        // проверка сортировки
        const isSorted = numericPrices.every(
            (price, index) =>
                index === 0 || numericPrices[index - 1] <= price
        );

        if (!isSorted) {
            throw new Error(
                "Цены не отсортированы по возрастанию"
            );
        }

        console.log("Сортировка корректная");
    } finally {
        await browser.close();
    }
})();