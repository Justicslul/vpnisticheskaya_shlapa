# CDN: домен, DNS, Origin и TLS

## Цель и схема

Здесь настраивается публичный hostname, который ведёт клиента к CDN, а CDN — к вашему исходному серверу. Пример использует безличный сайт `static.example.net`; замените его собственным доменом. Сначала подключайте тестовый поддомен и статический файл, а не production-приложение или персональные ссылки.

```mermaid
sequenceDiagram
  participant B as Browser
  participant DNS as DNS zone
  participant E as CDN Edge
  participant O as Origin web server
  B->>DNS: A/AAAA/CNAME query
  DNS-->>B: CDN target
  B->>E: TLS for static.example.net (SNI)
  E->>O: HTTPS request (Host + Origin SNI)
  O-->>E: File + headers
  E-->>B: Cached or fetched response
```

## Перед началом

Запишите: доменное имя, текущие DNS-записи и TTL, адрес Origin, порт, имя virtual host, сертификат Origin и способы возврата к прежней конфигурации. Сделайте резервную копию DNS-зоны. Не меняйте MX или TXT, если подключаете только web-имя. Административные панели и SSH не должны становиться доступными через публичный CDN hostname.

На Origin выполните проверки своего сервера:

```bash
sudo ss -lntp
curl -sS -D - -o /dev/null --connect-timeout 5 https://origin.example.net/health
```

`ss -lntp` показывает слушающие TCP-порты и процессы; `sudo` нужен, чтобы увидеть владельцев всех сокетов. `curl` проверяет HTTPS-ответ и заголовки тестового endpoint. Перед настройкой CDN адрес должен отвечать на Origin непосредственно из разрешённой административной точки. Не отключайте проверку сертификата ради успешного теста.

## Настройки ресурса CDN

Названия полей зависят от продукта. Смысл параметров обычно таков:

| Параметр | Что указывать | Проверка |
|---|---|---|
| Origin address | IP или hostname своего исходного веб-сервера | DNS/маршрут ведёт на ожидаемый сервер |
| Origin protocol | HTTPS предпочтительно при настроенном Origin TLS; HTTP — только при осознанном доверенном сегменте и поддержке провайдера | Origin не перенаправляет обратно на несовместимую схему |
| Client hostname / CNAME | Собственное имя, например `static.example.net` | Оно же используется в ссылках и сертификате Edge |
| Host header to Origin | Виртуальный хост, который ожидает веб-сервер | `curl` на прямой Origin получает нужный сайт |
| Origin SNI | Имя сертификата и virtual host на Origin для Edge→Origin TLS | сертификат выбирается по SNI и проверяется по имени |
| Origin group/failover | Основной и дополнительные собственные origins, если функция имеется | health check проверяет реальный endpoint |

Host и SNI могут отличаться: Host относится к HTTP-запросу, SNI — к TLS ClientHello на соединении Edge → Origin. Значение Host, не совпадающее с `server_name` веб-сервера, часто возвращает чужой virtual host или 404. Ошибка SNI может привести к выбору другого сертификата.

## DNS и сертификаты

После создания ресурса CDN обычно выдаёт целевой hostname. Создайте запись ровно того типа, который указывает документация сервиса. Для поддомена это часто CNAME:

```text
static  CNAME  <hostname-который-выдал-CDN>.
```

Не копируйте шаблонный адрес буквально: вставьте реальное целевое имя из своей панели. Apex/root domain может не разрешать CNAME по правилам DNS-провайдера; используйте рекомендованный провайдером ALIAS/ANAME/flattening только если он прямо поддержан CDN.

Есть две независимые TLS-связи: клиент ↔ Edge и Edge ↔ Origin. Для первой сертификат должен покрывать публичное имя клиента. Для второй Origin должен иметь цепочку доверия и имя, которое использует CDN в SNI/проверке сертификата. Не переводите режим Origin на «не проверять сертификат» как постоянное решение. После изменения проверьте продление сертификатов и срок действия.

Проверки после DNS:

```bash
dig +noall +answer static.example.net A
dig +noall +answer static.example.net AAAA
dig +noall +answer static.example.net CNAME
openssl s_client -connect static.example.net:443 -servername static.example.net -brief
curl -sS -D - -o /dev/null https://static.example.net/test.txt
```

DNS ответы зависят от TTL и резолвера; наличие A/AAAA вместо видимого CNAME может быть нормальным результатом рекурсивного разрешения. Сверяйте цепочку и HTTP-ответ, а не один адрес.

## Ожидаемый результат и откат

Тестовый файл должен возвращаться с успешным HTTP-статусом и правильным содержимым; Edge-логи показывают запрос, Origin получает его при cache miss, а повторный запрос может быть cache hit. Для отката восстановите сохранённую DNS-запись и дождитесь её TTL. Отключение ресурса не обязано немедленно убрать старые ответы из резолверов.

## Источники и оговорки

Поля и возможности сверяйте по актуальной документации продукта: [Yandex: подключение ресурса и CNAME](https://yandex.cloud/en/docs/cdn/quickstart/server), [Yandex: Host и SNI между CDN и Origin](https://yandex.cloud/en/docs/cdn/concepts/servers-to-origins), [Cloudflare: проксируемые DNS records](https://developers.cloudflare.com/dns/proxy-status/), [Cloudflare: режимы TLS до Origin](https://developers.cloudflare.com/ssl/origin-configuration/ssl-modes/). Команды проверены на уровне синтаксиса; работа на инфраструктуре пользователя не выполнялась.
