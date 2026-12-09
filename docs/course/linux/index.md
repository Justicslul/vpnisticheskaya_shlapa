# Практический курс Linux

Курс объясняет базовое администрирование Linux через примеры для Ubuntu Server. Linux — семейство систем, поэтому команды и расположение настроек могут отличаться в Debian, RHEL-подобных и других дистрибутивах. Сначала определяйте систему, затем применяйте подходящую инструкцию.

!!! warning "Практикуйте безопасно"
    Чтение состояния обычно безопасно. Установка пакетов, изменение прав, firewall, обновление и перезагрузка меняют сервер. Отрабатывайте это на тестовой VM; не выполняйте команды, пока не поняли путь, пользователя и последствия.

## Уроки курса

1. [Что такое Linux и дистрибутив](01-system-and-distributions.md)
2. [Файловая система и навигация](02-filesystem.md)
3. [Файлы, потоки и редакторы](03-files-and-editors.md)
4. [Пользователи, группы и права](04-users-permissions.md)
5. [Пакеты, процессы и службы systemd](05-packages-processes-services.md)
6. [Журналы и ресурсы сервера](06-logs-and-resources.md)
7. [Сеть и firewall](07-network-and-firewall.md)
8. [Обновления и резервные копии](08-updates-backups.md)

## Источники и рамки

- [Ubuntu Server documentation](https://ubuntu.com/server/docs/)
- [Ubuntu user management](https://ubuntu.com/server/docs/how-to/security/user-management/)
- [Ubuntu firewall](https://ubuntu.com/server/docs/how-to/security/firewalls/)
- [Ubuntu system logging](https://ubuntu.com/os/docs/latest/how-to/system-management/system-services/system-logging/)
- [systemd documentation](https://systemd.io/)

Команды здесь написаны для администрирования собственной системы с разрешённым доступом. Не публикуйте выводы, содержащие адреса, имена пользователей, токены или содержимое конфигураций.
