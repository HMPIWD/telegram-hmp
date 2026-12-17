// Cloudflare Pages middleware: gates the whole Telegram bridge behind a
// valid HMP!msg account with class "trusted" or "owner".
//
// Flow:
//   1. HMP!msg opens the bridge iframe as
//        https://hmpmsg-bridge.pages.dev/?hmp_token=<supabase access token>
//   2. Middleware validates the Supabase access token, checks the user's class
//      via the `get_my_access` RPC (trusted/owner, email confirmed, MFA passed
//      when enrolled) and sets a signed, HttpOnly, Partitioned cookie.
//   3. All subsequent requests (JS/CSS/API calls inside the bridge) require
//      the signed cookie. Direct browser visits get a 403 page.
//
// Required Cloudflare Pages environment variables (Production + Preview):
//   HMP_BRIDGE_SECRET        - long random string (e.g. `openssl rand -hex 32`)
//   HMP_SUPABASE_URL         - https://rkjnztnepjfzmfwweeir.supabase.co (optional)
//   HMP_SUPABASE_ANON_KEY    - Supabase publishable/anon key (optional)
//
// Configure via `wrangler pages secret put HMP_BRIDGE_SECRET` or the Pages
// dashboard -> Settings -> Environment variables.

const COOKIE_NAME = 'hmp_bridge_session';
const SESSION_TTL_SEC = 60 * 60; // 1 hour, then the iframe must re-auth

const DEFAULT_SUPABASE_URL = 'https://rkjnztnepjfzmfwweeir.supabase.co';
const DEFAULT_SUPABASE_ANON_KEY =
  'sb_publishable_6mExvA0fI3DsGLem9hyF8A_26Rt_Cc-';

function b64urlEncode(bytes) {
  let bin = '';
  const arr = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
  for (let i = 0; i < arr.length; i++) bin += String.fromCharCode(arr[i]);
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

function b64urlDecode(str) {
  const pad = str.length % 4 === 0 ? '' : '='.repeat(4 - (str.length % 4));
  const bin = atob(str.replace(/-/g, '+').replace(/_/g, '/') + pad);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

async function hmac(secret, data) {
  const key = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const sig = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(data));
  return b64urlEncode(new Uint8Array(sig));
}

function timingSafeEqual(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string') return false;
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

async function createSession(payload, secret) {
  const body = b64urlEncode(new TextEncoder().encode(JSON.stringify(payload)));
  const sig = await hmac(secret, body);
  return `${body}.${sig}`;
}

async function verifySession(cookie, secret) {
  try {
    const idx = cookie.lastIndexOf('.');
    if (idx <= 0) return null;
    const body = cookie.slice(0, idx);
    const sig = cookie.slice(idx + 1);
    const expected = await hmac(secret, body);
    if (!timingSafeEqual(sig, expected)) return null;
    const payload = JSON.parse(new TextDecoder().decode(b64urlDecode(body)));
    if (!payload?.uid || !payload?.exp || payload.exp < Math.floor(Date.now() / 1000)) {
      return null;
    }
    return payload;
  } catch {
    return null;
  }
}

function getCookie(request, name) {
  const header = request.headers.get('Cookie') || '';
  for (const part of header.split(';')) {
    const [k, ...rest] = part.trim().split('=');
    if (k === name) return rest.join('=');
  }
  return null;
}

async function validateToken(token, supabaseUrl, anonKey) {
  if (!token || token.split('.').length !== 3) return { ok: false };
  const headers = {
    apikey: anonKey,
    Authorization: `Bearer ${token}`,
  };

  let user;
  try {
    const userRes = await fetch(`${supabaseUrl}/auth/v1/user`, { headers });
    if (!userRes.ok) return { ok: false };
    user = await userRes.json();
  } catch {
    return { ok: false };
  }
  if (!user?.id || !user.email_confirmed_at) return { ok: false };

  // Preferred: server-side access descriptor (class + MFA status).
  try {
    const accRes = await fetch(`${supabaseUrl}/rest/v1/rpc/get_my_access`, {
      method: 'POST',
      headers: { ...headers, 'Content-Type': 'application/json' },
      body: '{}',
    });
    if (accRes.ok) {
      const access = await accRes.json();
      if (!access?.is_trusted) return { ok: false };
      if (access?.mfa_enabled && !access?.mfa_verified) return { ok: false };
      return { ok: true, uid: user.id, cls: access.user_class || 'trusted' };
    }
  } catch {}

  // Fallback while the migration has not been applied yet: read the profile
  // class directly with the user's own token.
  try {
    const profRes = await fetch(
      `${supabaseUrl}/rest/v1/profiles?id=eq.${encodeURIComponent(user.id)}&select=user_class`,
      { headers }
    );
    if (!profRes.ok) return { ok: false };
    const rows = await profRes.json();
    const cls = rows?.[0]?.user_class;
    if (cls !== 'trusted' && cls !== 'owner') return { ok: false };
    return { ok: true, uid: user.id, cls };
  } catch {
    return { ok: false };
  }
}

function denyResponse(assetRequest, reason = '') {
  if (assetRequest) {
    return new Response('Forbidden', {
      status: 403,
      headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' },
    });
  }
  const html = `<!doctype html>
<html lang="ru">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Доступ запрещён — HMP!msg</title>
<style>
  html,body{height:100%;margin:0;background:#09090b;color:#e4e4e7;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif}
  .wrap{height:100%;display:flex;align-items:center;justify-content:center;padding:24px;box-sizing:border-box}
  .card{max-width:420px;text-align:center;background:#111113;border:1px solid rgba(255,255,255,.12);border-radius:20px;padding:32px 28px}
  h1{font-size:20px;margin:0 0 10px}
  p{font-size:13px;line-height:1.55;color:#a1a1aa;margin:0}
  .badge{display:inline-block;font-size:11px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:#fca5a5;background:rgba(248,113,113,.12);border:1px solid rgba(248,113,113,.35);border-radius:999px;padding:4px 10px;margin-bottom:14px}
</style>
</head>
<body>
  <div class="wrap"><div class="card">
    <div class="badge">403 · Access denied</div>
    <h1>Доступ к Telegram-мосту закрыт</h1>
    <p>Этот раздел открывается только из мессенджера HMP!msg для пользователей с классом Trusted user или Owner user. Прямой вход через браузер запрещён.</p>
  </div></div>
</body>
</html>`;
  return new Response(html, {
    status: 403,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
      'Referrer-Policy': 'no-referrer',
      'Content-Security-Policy': "default-src 'none'; style-src 'unsafe-inline'; frame-ancestors 'none'",
    },
  });
}

function isNavigationRequest(request, url) {
  const dest = request.headers.get('Sec-Fetch-Dest');
  const accept = request.headers.get('Accept') || '';
  if (dest) return dest === 'document' || dest === 'iframe';
  return accept.includes('text/html') && !url.pathname.startsWith('/assets/');
}

export async function onRequest(context) {
  const { request, env, next } = context;
  const url = new URL(request.url);
  const supabaseUrl = (env.HMP_SUPABASE_URL || DEFAULT_SUPABASE_URL).replace(/\/+$/, '');
  const anonKey = env.HMP_SUPABASE_ANON_KEY || DEFAULT_SUPABASE_ANON_KEY;
  const secret = env.HMP_BRIDGE_SECRET;

  if (!secret) {
    return new Response('Bridge is not configured: HMP_BRIDGE_SECRET is missing', {
      status: 500,
      headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' },
    });
  }

  const nav = isNavigationRequest(request, url);

  // 1. Token exchange (first load from the HMP!msg iframe / desktop view).
  const token = url.searchParams.get('hmp_token');
  if (token) {
    const result = await validateToken(token, supabaseUrl, anonKey);
    if (!result.ok) return denyResponse(nav);

    const cookieValue = await createSession(
      {
        uid: result.uid,
        cls: result.cls,
        exp: Math.floor(Date.now() / 1000) + SESSION_TTL_SEC,
      },
      secret
    );
    // Redirect to the same URL without hmp_token: the Supabase access token
    // must not stay in the iframe URL, browser history, referrers or logs.
    const cleanUrl = new URL(request.url);
    cleanUrl.searchParams.delete('hmp_token');
    const headers = new Headers({
      Location: `${cleanUrl.pathname}${cleanUrl.search}`,
      'Set-Cookie': `${COOKIE_NAME}=${cookieValue}; Max-Age=${SESSION_TTL_SEC}; Path=/; HttpOnly; Secure; SameSite=None; Partitioned`,
      'Cache-Control': 'no-store',
      'Referrer-Policy': 'no-referrer',
      'X-Content-Type-Options': 'nosniff',
    });
    return new Response(null, { status: 302, headers });
  }

  // 2. Cookie session for all subsequent requests.
  const cookie = getCookie(request, COOKIE_NAME);
  const session = cookie ? await verifySession(cookie, secret) : null;
  if (!session) return denyResponse(nav);

  const response = await next();
  return response;
}
