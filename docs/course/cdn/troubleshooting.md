# Диагностика CDN: DNS, 403, 5xx и TLS

Диагностируйте цепочку по порядку, не меняя сразу DNS, TLS и кэш: DNS → Edge TCP → TLS клиента → HTTP Edge → Edge-to-Origin → приложение. Сохраняйте время запроса и один безопасный тестовый URL. Request ID и логи могут содержать идентификаторы; перед передачей наружу удалите секреты и личные данные.

## Матрица быстрой проверки

| Симптом | Слой | Первый источник фактов |
|---|---|---|
| hostname не разрешается | DNS | `dig`, авторитетная зона, DNS control panel |
| соединение к Edge истекает | сеть/TCP | `curl -v`, `mtr` для собственного hostname, статус провайдера |
| ошибка сертификата | TLS клиента ↔ Edge | `openssl s_client` и панель сертификатов |
| 403/404 | HTTP правила | CDN security/access logs, WAF/rules, Host, path |
| 502/503/504 | Edge → Origin | Origin health, firewall, протокол, Host/SNI и логи веб-сервера |
| 200 со старым или неверным файлом | cache | cache status, cache key, TTL, purge, Origin object |

## Проверки с клиента

```bash
dig +noall +answer static.example.net A
curl -sS -D - -o /dev/null --connect-timeout 5 --max-time 15 https://static.example.net/test.txt
openssl s_client -connect static.example.net:443 -servername static.example.net -brief
```

У `dig` нет изменения состояния: он показывает ответ текущего DNS-resolver. `curl -D -` выводит заголовки, `-o /dev/null` отбрасывает тело, таймауты ограничивают ожидание. `openssl` явно передаёт публичный SNI. Эти команды не определяют, кто именно заблокировал/отклонил запрос; это устанавливается сопоставлением с CDN и Origin logs.

## Различить Edge и Origin

1. Найдите точное время и URI в CDN request log, если продукт предоставляет такие журналы.
2. Сравните статус, cache status, PoP/request ID и выбранный Origin. Названия полей vendor-specific.
3. Найдите тот же момент в access/error logs Origin. Если CDN ответил из cache, Origin мог вообще не увидеть запрос.
4. Выполните безопасный прямой health check Origin из собственной админской точки. Не публикуйте Origin IP или секретные заголовки в открытом issue.
5. Проверьте, не настроен ли неправильный Host, HTTPS scheme, SNI, порт, health path или access policy.
6. Для 403 проверьте CDN ACL/WAF и Origin auth; для 5xx — Origin, upstream, TLS к Origin, timeouts и допустимые IP Edge.

## Значения распространённых HTTP-статусов

- `403` — запрос запрещён каким-то HTTP-компонентом; возможны правила CDN/WAF, авторизация Origin, неверный Host или ACL. Это не готовый диагноз.
- `404` — путь/виртуальный хост не найден либо Edge не сопоставил объект; проверьте URI, Host и Origin root.
- `429` — лимит запросов на одном из слоёв; смотрите response headers и соответствующий журнал.
- `502` — шлюз получил неверный ответ от upstream либо TLS/протокол Origin не согласован.
- `503` — сервис недоступен/перегружен или нет здорового Origin.
- `504` — Origin/сеть не ответили в заданный timeout.
- `3xx` — проверьте Location и схему Edge→Origin, чтобы исключить цикл редиректа.

Код ответа может быть сформирован Edge, WAF, reverse proxy или Origin. Используйте request ID и логи, а не только страницу ошибки в браузере.

## Разбор типовых сбоев

**После подключения CDN запросы возвращают 301 снова и снова.** Сравните публичную схему HTTPS с upstream scheme. Если Origin перенаправляет HTTP на HTTPS, а CDN продолжает обращаться по HTTP, возникает цикл. Согласуйте Origin protocol и trusted forwarded scheme по документации продукта; не включайте бездумно доверие любому клиентскому `X-Forwarded-Proto`.

**HTML открывается, но не загружаются изображения/API.** Проверьте вторичные hostname, CORS, разрешённые методы, `Content-Type`, path rewrite и политики cache. Сопоставьте консоль браузера, CDN logs и Origin logs.

**После обновления сертификата часть клиентов видит старый сертификат.** Проверьте состояние/распространение сертификата у CDN, цепочку intermediate, SNI, все hostname и срок действия. Не маскируйте проблему параметром, который отключает проверку сертификатов.

**После добавления AAAA часть сетей не открывает сервис.** Убедитесь, что IPv6 действительно включён на Origin/Edge и firewall; при отсутствии рабочей IPv6-связности удалите ошибочную AAAA после проверки владельца зоны. Не делайте вывод, что сбой CDN вызван оператором, пока не проверили адресный стек.

## Практическое задание

На тестовом hostname добейтесь успешного ответа через CDN. Зафиксируйте DNS, TLS issuer/hostname, HTTP status, cache header из документации вашего CDN и запись в Origin log. Измените один параметр, повторите запрос, затем верните исходное значение. В production ничего не меняйте без окна обслуживания и плана отката.

## Официальные источники

- [Yandex CDN FAQ and troubleshooting](https://yandex.cloud/en/docs/cdn/troubleshooting)
- [Yandex CDN log export](https://yandex.cloud/en/docs/cdn/concepts/logs)
- [Yandex CDN request log field reference](https://yandex.cloud/en/docs/cdn/logs-ref)
- [Cloudflare: troubleshoot SSL/TLS](https://developers.cloudflare.com/ssl/troubleshooting/)
- [Cloudflare: 5xx errors](https://developers.cloudflare.com/support/troubleshooting/http-status-codes/cloudflare-5xx-errors/)
