# Docker

Docker запускает приложения в изолированных контейнерах, созданных из образов. Контейнер использует ядро хоста, имеет собственный процессный и сетевой контекст, а его изменяемый слой не следует считать надёжным постоянным хранилищем. Долговременные данные подключают отдельно — обычно через volumes или bind mounts.

## Путь обучения

Полный курс Docker Compose ещё пополняется; текущие материалы приведены в [карте содержания проекта](https://github.com/Justicslul/vpnisticheskaya_shlapa/blob/main/CONTENT_PROGRESS.md). В контексте Remnawave есть [урок установки Panel через Compose](course/remnawave/03-installation-docker.md), где команды ограничены официальной процедурой продукта.

Начинайте диагностику с чтения состояния:

```bash
docker version
docker compose version
docker ps
```

Первые две команды показывают версии клиента/сервера и Compose; `docker ps` перечисляет запущенные контейнеры. Не публикуйте полный вывод, если там видны имена внутренних служб или метки окружения. Команды `down`, `rm`, удаление volumes и смена тегов образа могут вызвать простой или потерю данных; перед ними проверьте Compose-файл, тома и резервную копию.

## Источники

- [Docker: Get started](https://docs.docker.com/get-started/)
- [Docker Compose: Quickstart](https://docs.docker.com/compose/gettingstarted/)
- [Docker: Volumes](https://docs.docker.com/engine/storage/volumes/)
