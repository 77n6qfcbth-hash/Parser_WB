Описание
Программа для парсинга информации о товарах на Wildberries. Вывода первых 10 товаров(транспортир) по возрастанию.
Запуск
1)Скачать Docker-образ:
    docker pull zenika/alpine-chrome:with-puppeteer
2)Запустить программу:
    docker container run -it --rm -v ПОЛНЫЙ_ПУТЬ_К_ПАПКЕ_ПРОЕКТА:/usr/src/app --cap-add=SYS_ADMIN zenika/alpine-chrome:with-puppeteer node src/test_wb.js
