# JUSTICS — техническая база знаний

Практические материалы по сетям, Linux, серверам и VPN-инфраструктуре. Курс выстроен от базовых понятий к обслуживанию систем; Remnawave — центральное специализированное направление.

!!! info "Как устроена база"
    Некоторые специализированные курсы ещё пополняются. Текущий статус направлений и следующие темы указаны в [карте содержания проекта](https://github.com/Justicslul/vpnisticheskaya_shlapa/blob/main/CONTENT_PROGRESS.md). Здесь не выдаются короткие словарные определения за законченные runbook.

## Найти ответ по задаче

<form class="nl-task-search" action="search/" method="get" role="search">
  <label for="nl-query">Что нужно сделать?</label>
  <div class="nl-task-search__row">
    <input id="nl-query" type="search" name="q" placeholder="Например: нода не работает, посмотреть логи Docker" autocomplete="off">
    <button type="submit">Найти</button>
  </div>
</form>

### Частые инструкции

- [Подключиться к VPS через Termius](guides/termius/connect-vps.md)
- [Посмотреть логи Docker](guides/docker/view-logs.md)
- [Добавить Node в Remnawave](guides/remnawave/add-node.md)
- [Создать пользователя Remnawave](guides/remnawave/create-user.md)
- [Разобраться, почему Node Offline](guides/remnawave/node-offline.md)

## Разделы Wiki

- [Маршрут обучения](course/index.md) — последовательность от сетевой основы к Linux, серверам, Docker и Remnawave.
- [Как работает интернет](course/internet/index.md) — 15 уроков, включая адресацию, DNS, NAT, MTU и практику диагностики.
- [Практический курс Linux](course/linux/index.md) — восемь вводных уроков для Ubuntu Server: файлы, права, службы, журналы, сеть и backup.
- [Курс Remnawave](course/remnawave/index.md) — архитектура панели и нод, сущности, Docker, JSON, протоколы и эксплуатация.
- [Курс Termius](course/termius/index.md) — безопасный SSH-доступ и терминальная работа.
- [Словарь терминов](glossary.md) — короткие объяснения с переходом к определениям и источникам.

## Принцип безопасной практики

Примеры разделяют чтение состояния и изменение системы. Любые изменения сервера выполняйте только в своей тестовой среде либо в согласованное окно обслуживания после проверки резервной копии и способа отката. Проверяйте версии компонентов: интерфейсы и параметры могут меняться.
