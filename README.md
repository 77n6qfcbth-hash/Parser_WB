Запуск
1)Скачать Docker-образ:
    docker pull zenika/alpine-chrome:with-puppeteer
2)Запустить программу:
    docker container run -it --rm -v ПОЛНЫЙ_ПУТЬ_К_ПАПКЕ_ПРОЕКТА:/usr/src/app -w /usr/src/app --cap-add=SYS_ADMIN zenika/alpine-chrome:with-puppeteer npx ts-node src/tests/wb_test_1.ts
