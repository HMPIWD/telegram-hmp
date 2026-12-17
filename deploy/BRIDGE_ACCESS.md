# Закрытие Telegram-бриджа (hmpmsg-bridge.pages.dev)

Бридж больше не открывается напрямую из браузера. Весь трафик проходит через
Cloudflare Pages Function `functions/_middleware.js`.

## Как это работает

1. HMP!msg открывает iframe/desktop view по адресу
   `https://hmpmsg-bridge.pages.dev/?hmp_token=<supabase access token>`.
2. Middleware проверяет токен через Supabase (`/auth/v1/user`), затем вызывает
   RPC `get_my_access`. Доступ разрешён только если:
   - почта подтверждена;
   - класс пользователя `trusted` или `owner`;
   - если у пользователя включена 2FA (TOTP), сессия должна быть `aal2`
     (пройден шаг с кодом).
3. Middleware выдаёт подписанную HttpOnly+Partitioned cookie на 1 час и
   отвечает 302-редиректом на тот же URL без `hmp_token` (чтобы токен не остался
   в адресной строке iframe, истории и логах). Все последующие запросы
   (JS/CSS/медиа) требуют эту cookie.
4. Прямой заход в браузере без токена/cookie получает 403-заглушку.
   Если секрет `HMP_BRIDGE_SECRET` не задан — 500 (fail closed).

## Обязательные env-переменные Cloudflare Pages

Production (и Preview, если используется):

| Переменная | Значение |
| --- | --- |
| `HMP_BRIDGE_SECRET` | случайная строка, например `openssl rand -hex 32` (secret) |
| `HMP_SUPABASE_URL` | `https://rkjnztnepjfzmfwweeir.supabase.co` (опционально) |
| `HMP_SUPABASE_ANON_KEY` | publishable/anon ключ Supabase (опционально) |

Через CLI:

```bash
wrangler pages secret put HMP_BRIDGE_SECRET --project-name hmpmsg-bridge
```

Или Dashboard → Workers & Pages → проект бриджа → Settings → Environment
variables → Production → Add variable (тип Secret).

## Деплой

`functions/_middleware.js` должен быть в корне проекта, а не внутри `dist/`.
Если деплой идёт из Git (Cloudflare Pages build), просто запушьте репозиторий.
Если вручную через CLI:

```bash
npm run build
bash deploy/copy_to_dist.sh dist
wrangler pages deploy dist --project-name hmpmsg-bridge
```

(запускать из корня `telegram-hmp`, чтобы wrangler подхватил `functions/`).

## Важно

- После включения middleware старый адрес `https://hmp-msg.vercel.app/tg/`
  больше не проксирует бридж: rewrite удалён из `vercel.json`.
- Проверка: `curl -i https://hmpmsg-bridge.pages.dev/` должен вернуть `403`.
- Если RPC `get_my_access` ещё не создан в Supabase (миграция
  `20261216_user_classes_2fa.sql` не применена), middleware откатывается на
  чтение `profiles.user_class`.
