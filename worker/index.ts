import type { SiteOverridePayload } from '../src/types/siteOverride';

interface WorkerEnv {
  DB: D1Database;
  ADMIN_PASSWORD?: string;
  ADMIN_SESSION_SECRET?: string;
}

const SESSION_COOKIE = 'ht_admin_session';
const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7; // 7 days
const MAX_CONFIG_BYTES = 200_000;

function jsonResponse(
  body: unknown,
  status = 200,
  extraHeaders?: Record<string, string>,
): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      ...extraHeaders,
    },
  });
}

function toHex(buffer: ArrayBuffer): string {
  return Array.from(new Uint8Array(buffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

function timingSafeEqualBytes(a: Uint8Array, b: Uint8Array): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a[i] ^ b[i];
  }
  return diff === 0;
}

async function sha256Bytes(value: string): Promise<Uint8Array> {
  const data = new TextEncoder().encode(value);
  const digest = await crypto.subtle.digest('SHA-256', data);
  return new Uint8Array(digest);
}

async function hmacHex(secret: string, message: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign'],
  );
  const sig = await crypto.subtle.sign(
    'HMAC',
    key,
    new TextEncoder().encode(message),
  );
  return toHex(sig);
}

function getSessionSecret(env: WorkerEnv): string | null {
  if (env.ADMIN_SESSION_SECRET && env.ADMIN_SESSION_SECRET.trim().length > 0) {
    return env.ADMIN_SESSION_SECRET.trim();
  }
  if (env.ADMIN_PASSWORD && env.ADMIN_PASSWORD.trim().length > 0) {
    return `ht-session-derived:${env.ADMIN_PASSWORD.trim()}`;
  }
  return null;
}

function parseCookie(cookieHeader: string | null, name: string): string | null {
  if (!cookieHeader) return null;
  const parts = cookieHeader.split(';');
  for (const part of parts) {
    const [k, ...rest] = part.trim().split('=');
    if (k === name) {
      return decodeURIComponent(rest.join('='));
    }
  }
  return null;
}

async function createSessionToken(secret: string): Promise<string> {
  const exp = Date.now() + SESSION_TTL_SECONDS * 1000;
  const payload = String(exp);
  const sig = await hmacHex(secret, payload);
  return `${payload}.${sig}`;
}

async function verifySession(request: Request, env: WorkerEnv): Promise<boolean> {
  const secret = getSessionSecret(env);
  if (!secret) return false;

  const token = parseCookie(request.headers.get('Cookie'), SESSION_COOKIE);
  if (!token) return false;

  const dotIdx = token.indexOf('.');
  if (dotIdx <= 0) return false;

  const payload = token.slice(0, dotIdx);
  const providedSig = token.slice(dotIdx + 1);
  const exp = Number(payload);
  if (!Number.isFinite(exp) || exp < Date.now()) return false;

  const expectedSig = await hmacHex(secret, payload);
  return timingSafeEqualBytes(
    new TextEncoder().encode(providedSig),
    new TextEncoder().encode(expectedSig),
  );
}

function buildCookieHeader(
  value: string,
  maxAge: number,
  isHttps: boolean,
): string {
  const attrs = [
    `${SESSION_COOKIE}=${encodeURIComponent(value)}`,
    'Path=/',
    'HttpOnly',
    'SameSite=Lax',
    `Max-Age=${maxAge}`,
  ];
  if (isHttps) {
    attrs.push('Secure');
  }
  return attrs.join('; ');
}

function isValidOverride(data: unknown): data is SiteOverridePayload {
  if (!data || typeof data !== 'object') return false;
  const record = data as Record<string, unknown>;
  if (record.version !== 1) return false;
  return true;
}

async function readSiteConfig(db: D1Database): Promise<{
  config: SiteOverridePayload | null;
  updatedAt: string | null;
}> {
  try {
    const row = await db
      .prepare('SELECT payload, updated_at FROM site_config WHERE id = ?1')
      .bind('default')
      .first<{ payload: string; updated_at: string }>();

    if (!row) {
      return { config: null, updatedAt: null };
    }

    const parsed = JSON.parse(row.payload) as unknown;
    if (!isValidOverride(parsed)) {
      return { config: null, updatedAt: row.updated_at };
    }

    return { config: parsed, updatedAt: row.updated_at };
  } catch (err) {
    console.error(
      JSON.stringify({
        event: 'd1_read_site_config_error',
        message: err instanceof Error ? err.message : String(err),
      }),
    );
    return { config: null, updatedAt: null };
  }
}

export default {
  async fetch(request: Request, env: WorkerEnv): Promise<Response> {
    const url = new URL(request.url);
    const { pathname } = url;
    const isHttps = url.protocol === 'https:';

    if (pathname === '/api/config' && request.method === 'GET') {
      const result = await readSiteConfig(env.DB);
      return jsonResponse(result, 200, {
        'Cache-Control': 'public, max-age=15, stale-while-revalidate=60',
      });
    }

    if (pathname === '/api/admin/me' && request.method === 'GET') {
      const authenticated = await verifySession(request, env);
      return jsonResponse({ authenticated }, 200, {
        'Cache-Control': 'no-store',
      });
    }

    if (pathname === '/api/admin/login' && request.method === 'POST') {
      const configuredPassword = env.ADMIN_PASSWORD?.trim();
      const secret = getSessionSecret(env);

      if (!configuredPassword || !secret) {
        return jsonResponse(
          {
            error:
              'Chưa cấu hình ADMIN_PASSWORD trên Cloudflare Worker (xem .dev.vars hoặc wrangler secret put ADMIN_PASSWORD).',
          },
          503,
          { 'Cache-Control': 'no-store' },
        );
      }

      let password = '';
      try {
        const body = (await request.json()) as { password?: unknown };
        password = typeof body.password === 'string' ? body.password : '';
      } catch {
        return jsonResponse({ error: 'Dữ liệu đăng nhập không hợp lệ.' }, 400, {
          'Cache-Control': 'no-store',
        });
      }

      const [providedHash, expectedHash] = await Promise.all([
        sha256Bytes(password),
        sha256Bytes(configuredPassword),
      ]);

      if (!timingSafeEqualBytes(providedHash, expectedHash)) {
        return jsonResponse({ error: 'Mật khẩu quản trị không đúng.' }, 401, {
          'Cache-Control': 'no-store',
        });
      }

      const token = await createSessionToken(secret);
      console.log(JSON.stringify({ event: 'admin_login_success' }));

      return jsonResponse({ ok: true }, 200, {
        'Cache-Control': 'no-store',
        'Set-Cookie': buildCookieHeader(token, SESSION_TTL_SECONDS, isHttps),
      });
    }

    if (pathname === '/api/admin/logout' && request.method === 'POST') {
      return jsonResponse({ ok: true }, 200, {
        'Cache-Control': 'no-store',
        'Set-Cookie': buildCookieHeader('', 0, isHttps),
      });
    }

    if (pathname === '/api/admin/config') {
      const authenticated = await verifySession(request, env);
      if (!authenticated) {
        return jsonResponse({ error: 'Vui lòng đăng nhập quản trị.' }, 401, {
          'Cache-Control': 'no-store',
        });
      }

      if (request.method === 'GET') {
        const result = await readSiteConfig(env.DB);
        return jsonResponse(result, 200, { 'Cache-Control': 'no-store' });
      }

      if (request.method === 'PUT') {
        const raw = await request.text();
        if (raw.length > MAX_CONFIG_BYTES) {
          return jsonResponse({ error: 'Dữ liệu cấu hình vượt quá giới hạn cho phép.' }, 413, {
            'Cache-Control': 'no-store',
          });
        }

        let parsed: unknown;
        try {
          parsed = JSON.parse(raw);
        } catch {
          return jsonResponse({ error: 'JSON cấu hình không hợp lệ.' }, 400, {
            'Cache-Control': 'no-store',
          });
        }

        if (!isValidOverride(parsed)) {
          return jsonResponse({ error: 'Cấu trúc dữ liệu cấu hình không hợp lệ.' }, 400, {
            'Cache-Control': 'no-store',
          });
        }

        const updatedAt = new Date().toISOString();
        const serialized = JSON.stringify(parsed);

        await env.DB.prepare(
          `INSERT INTO site_config (id, payload, updated_at)
           VALUES (?1, ?2, ?3)
           ON CONFLICT(id) DO UPDATE SET
             payload = excluded.payload,
             updated_at = excluded.updated_at`,
        )
          .bind('default', serialized, updatedAt)
          .run();

        console.log(
          JSON.stringify({
            event: 'admin_config_saved',
            updatedAt,
            bytes: serialized.length,
          }),
        );

        return jsonResponse({ ok: true, updatedAt }, 200, {
          'Cache-Control': 'no-store',
        });
      }

      if (request.method === 'DELETE') {
        await env.DB.prepare('DELETE FROM site_config WHERE id = ?1')
          .bind('default')
          .run();

        console.log(JSON.stringify({ event: 'admin_config_reset' }));
        return jsonResponse({ ok: true }, 200, { 'Cache-Control': 'no-store' });
      }
    }

    return jsonResponse({ error: 'Not found' }, 404, {
      'Cache-Control': 'no-store',
    });
  },
} satisfies ExportedHandler<WorkerEnv>;
