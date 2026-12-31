export interface RateLimitRule {
  id: string;
  capacity: number;
  windowSeconds: number;
  refillRatePerSecond: number;
}

export interface RateLimitCheckResult {
  allowed: boolean;
  limit: number;
  remaining: number;
  retryAfterSeconds: number;
}

export interface D1RateLimitDb {
  prepare(query: string): {
    bind(...values: unknown[]): {
      first<T = Record<string, unknown>>(colName?: string): Promise<T | null>;
      run(): Promise<{ success: boolean }>;
    };
  };
}

export interface EdgeRateLimiter {
  limit(options: { key: string }): Promise<{ success: boolean }>;
}

export const RATE_LIMIT_RULES = {
  contact: {
    id: "contact",
    capacity: 5,
    windowSeconds: 600,
    refillRatePerSecond: 5 / 600,
  },
  adminAuth: {
    id: "admin_auth",
    capacity: 5,
    windowSeconds: 300,
    refillRatePerSecond: 5 / 300,
  },
  adminWrite: {
    id: "admin_write",
    capacity: 30,
    windowSeconds: 60,
    refillRatePerSecond: 30 / 60,
  },
  adminRead: {
    id: "admin_read",
    capacity: 60,
    windowSeconds: 60,
    refillRatePerSecond: 60 / 60,
  },
  public: {
    id: "public",
    capacity: 60,
    windowSeconds: 60,
    refillRatePerSecond: 60 / 60,
  },
} as const satisfies Record<string, RateLimitRule>;

const IPV4_REGEX = /^(?:\d{1,3}\.){3}\d{1,3}$/;
const IPV6_REGEX = /^[0-9a-fA-F:]{2,45}$/;

export function getTrustedClientIp(request: Request): string {
  const raw = request.headers.get("CF-Connecting-IP")?.trim() ?? "";
  if (raw && (IPV4_REGEX.test(raw) || (raw.includes(":") && IPV6_REGEX.test(raw)))) {
    return raw;
  }
  try {
    const host = new URL(request.url).hostname;
    if (host === "127.0.0.1" || host === "localhost") {
      return "local-dev";
    }
  } catch {
  }
  return "invalid-or-missing-ip";
}

export async function checkDistributedRateLimit(
  db: D1RateLimitDb | undefined,
  edgeLimiter: EdgeRateLimiter | undefined,
  rule: RateLimitRule,
  clientKey: string,
  nowMs: number = Date.now()
): Promise<RateLimitCheckResult> {
  const compositeKey = `${rule.id}:${clientKey}`;

  if (edgeLimiter) {
    const edgeResult = await edgeLimiter.limit({ key: compositeKey });
    if (!edgeResult.success) {
      return {
        allowed: false,
        limit: rule.capacity,
        remaining: 0,
        retryAfterSeconds: rule.windowSeconds,
      };
    }
  }

  if (!db) {
    return {
      allowed: true,
      limit: rule.capacity,
      remaining: rule.capacity,
      retryAfterSeconds: 0,
    };
  }

  const nowSeconds = nowMs / 1000;
  const initialTokens = Math.max(0, rule.capacity - 1);

  try {
    const row = await db
      .prepare(
        `INSERT INTO rate_limits (rate_key, tokens, last_refill, last_allowed)
         VALUES (?, ?, ?, 1)
         ON CONFLICT(rate_key) DO UPDATE SET
           tokens = CASE
             WHEN MIN(?, rate_limits.tokens + MAX(0.0, ? - rate_limits.last_refill) * ?) >= 1.0
               THEN MIN(?, rate_limits.tokens + MAX(0.0, ? - rate_limits.last_refill) * ?) - 1.0
             ELSE MIN(?, rate_limits.tokens + MAX(0.0, ? - rate_limits.last_refill) * ?)
           END,
           last_allowed = CASE
             WHEN MIN(?, rate_limits.tokens + MAX(0.0, ? - rate_limits.last_refill) * ?) >= 1.0
               THEN 1
             ELSE 0
           END,
           last_refill = ?
         RETURNING tokens, last_allowed`
      )
      .bind(
        compositeKey,
        initialTokens,
        nowSeconds,
        rule.capacity,
        nowSeconds,
        rule.refillRatePerSecond,
        rule.capacity,
        nowSeconds,
        rule.refillRatePerSecond,
        rule.capacity,
        nowSeconds,
        rule.refillRatePerSecond,
        rule.capacity,
        nowSeconds,
        rule.refillRatePerSecond,
        nowSeconds
      )
      .first<{ tokens: number; last_allowed: number }>();

    if (!row || typeof row.tokens !== "number") {
      return {
        allowed: true,
        limit: rule.capacity,
        remaining: rule.capacity,
        retryAfterSeconds: 0,
      };
    }

    const allowed = row.last_allowed === 1;
    const remaining = Math.max(0, Math.floor(row.tokens));
    const retryAfterSeconds = allowed
      ? 0
      : Math.max(
          1,
          Math.ceil((1 - Math.max(0, row.tokens)) / rule.refillRatePerSecond)
        );

    return {
      allowed,
      limit: rule.capacity,
      remaining,
      retryAfterSeconds,
    };
  } catch {
    return {
      allowed: false,
      limit: rule.capacity,
      remaining: 0,
      retryAfterSeconds: rule.windowSeconds,
    };
  }
}
