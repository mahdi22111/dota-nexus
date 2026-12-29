import { z } from "zod";

/**
 * کلاینت سمت سرور برای OpenDota.
 * - کش: با next.revalidate (پیش‌فرض ۱ ساعت) در کش داده‌ی Next نگه‌داری می‌شود.
 * - تلاش مجدد: برای خطاهای شبکه، 429 و 5xx تا ۳ بار با تأخیر افزایشی.
 * - کلید API اختیاری است و فقط در سرور خوانده می‌شود.
 */

const BASE = "https://api.opendota.com/api";

export class OpenDotaError extends Error {}

class RetryableError extends OpenDotaError {
  constructor(message: string, public waitMs: number) {
    super(message);
  }
}

export async function odFetch<T>(
  path: string,
  schema: z.ZodType<T, z.ZodTypeDef, unknown>,
  revalidate = 3600,
): Promise<T> {
  const url = new URL(BASE + path);
  const key = process.env.OPENDOTA_API_KEY;
  if (key) url.searchParams.set("api_key", key);

  let lastError: unknown = new OpenDotaError("unknown error");

  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const res = await fetch(url, {
        headers: { Accept: "application/json" },
        next: { revalidate },
        signal: AbortSignal.timeout(10_000),
      });

      if (res.status === 429 || res.status >= 500) {
        const retryAfter = Number(res.headers.get("retry-after"));
        const waitMs = retryAfter ? Math.min(retryAfter, 30) * 1000 : 2 ** attempt * 1000;
        throw new RetryableError(`HTTP ${res.status}`, waitMs);
      }
      if (!res.ok) throw new OpenDotaError(`HTTP ${res.status}`);

      return schema.parse(await res.json());
    } catch (err) {
      lastError = err;
      const isZod = err instanceof z.ZodError;
      const isFatal = err instanceof OpenDotaError && !(err instanceof RetryableError);
      if (isZod || isFatal || attempt === 3) break;
      const waitMs = err instanceof RetryableError ? err.waitMs : 2 ** attempt * 1000;
      await new Promise((r) => setTimeout(r, waitMs));
    }
  }

  throw lastError;
}
