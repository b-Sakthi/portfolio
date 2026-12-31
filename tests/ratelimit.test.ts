import assert from "node:assert/strict";
import test from "node:test";
import {
  handleRequest,
  type D1DatabaseLike,
  type D1PreparedStatementLike,
  type WorkerEnv,
} from "../worker/src/index.ts";
import {
  RATE_LIMIT_RULES,
  checkDistributedRateLimit,
} from "../worker/src/rate-limit.ts";

interface TokenBucketRow {
  rate_key: string;
  tokens: number;
  last_refill: number;
  last_allowed: number;
}

function createTokenBucketD1(): D1DatabaseLike & {
  buckets: Map<string, TokenBucketRow>;
} {
  const buckets = new Map<string, TokenBucketRow>();

  const makeStmt = (
    sql: string,
    bound: unknown[] = []
  ): D1PreparedStatementLike => ({
    bind(...values: unknown[]) {
      return makeStmt(sql, values);
    },
    async first<T>() {
      const normalized = sql.replace(/\s+/g, " ").trim();
      if (normalized.startsWith("INSERT INTO rate_limits")) {
        const rateKey = bound[0] as string;
        const initialTokens = bound[1] as number;
        const nowSeconds = bound[2] as number;
        const capacity = bound[3] as number;
        const refillRate = bound[5] as number;
        const existing = buckets.get(rateKey);
        if (!existing) {
          const fresh: TokenBucketRow = {
            rate_key: rateKey,
            tokens: initialTokens,
            last_refill: nowSeconds,
            last_allowed: 1,
          };
          buckets.set(rateKey, fresh);
          return {
            tokens: fresh.tokens,
            last_allowed: fresh.last_allowed,
          } as T;
        }
        const elapsed = Math.max(0, nowSeconds - existing.last_refill);
        const refilled = Math.min(
          capacity,
          existing.tokens + elapsed * refillRate
        );
        if (refilled >= 1) {
          existing.tokens = refilled - 1;
          existing.last_allowed = 1;
        } else {
          existing.tokens = refilled;
          existing.last_allowed = 0;
        }
        existing.last_refill = nowSeconds;
        return {
          tokens: existing.tokens,
          last_allowed: existing.last_allowed,
        } as T;
      }
      if (normalized.includes("WHERE submission_hash = ? AND created_at >= ?")) {
        return null;
      }
      if (normalized.includes("WHERE visitor_id = ? AND path = ? AND created_at >= ?")) {
        return null;
      }
      if (normalized.includes("AS total_visitors")) {
        return { total_visitors: 0, total_views: 0 } as unknown as T;
      }
      if (normalized.includes("FROM page_visits WHERE created_at >= ?")) {
        return { visitors: 0, views: 0 } as unknown as T;
      }
      return null;
    },
    async all<T>() {
      return { results: [] as T[] };
    },
    async run() {
      return { success: true, meta: { changes: 1 } };
    },
  });

  return {
    buckets,
    prepare(sql: string) {
      return makeStmt(sql, []);
    },
    async batch(statements: D1PreparedStatementLike[]) {
      const out = [];
      for (const s of statements) {
        out.push(await s.run());
      }
      return out;
    },
  };
}

function makeEnv(overrides?: Partial<WorkerEnv>): WorkerEnv {
  return {
    DB: createTokenBucketD1(),
    ADMIN_TOKEN: "super-secret-admin-token-12345",
    SESSION_SECRET: "super-secret-session-signing-key",
    ALLOWED_ORIGINS: "https://sakthib.pages.dev",
    ...overrides,
  };
}

test("Token bucket: burst depletion, Retry-After, IP isolation, and spoofed headers ignored", async () => {
  const env = makeEnv();

  for (let i = 0; i < RATE_LIMIT_RULES.contact.capacity; i++) {
    const res = await handleRequest(
      new Request("https://worker.test/api/contact", {
        method: "POST",
        headers: {
          Origin: "https://sakthib.pages.dev",
          "Content-Type": "application/json",
          "CF-Connecting-IP": "198.51.100.1",
          "X-Forwarded-For": `10.0.0.${i}`,
        },
        body: JSON.stringify({
          name: "Test User",
          email: `test${i}@example.com`,
          message: "Valid contact message for testing.",
        }),
      }),
      env
    );
    assert.equal(res.status, 201);
  }

  const blocked = await handleRequest(
    new Request("https://worker.test/api/contact", {
      method: "POST",
      headers: {
        Origin: "https://sakthib.pages.dev",
        "Content-Type": "application/json",
        "CF-Connecting-IP": "198.51.100.1",
        "X-Forwarded-For": "10.0.0.99",
      },
      body: JSON.stringify({
        name: "Test User",
        email: "extra@example.com",
        message: "Should be rate limited.",
      }),
    }),
    env
  );
  assert.equal(blocked.status, 429);
  const retryAfter = Number(blocked.headers.get("Retry-After"));
  assert.ok(retryAfter >= 115 && retryAfter <= 120);

  const otherIp = await handleRequest(
    new Request("https://worker.test/api/contact", {
      method: "POST",
      headers: {
        Origin: "https://sakthib.pages.dev",
        "Content-Type": "application/json",
        "CF-Connecting-IP": "198.51.100.2",
      },
      body: JSON.stringify({
        name: "Other User",
        email: "other@example.com",
        message: "Different IP should succeed.",
      }),
    }),
    env
  );
  assert.equal(otherIp.status, 201);
});

test("Token bucket: refills tokens continuously over elapsed time", async () => {
  const db = createTokenBucketD1();
  const startMs = 1_700_000_000_000;

  for (let i = 0; i < RATE_LIMIT_RULES.contact.capacity; i++) {
    const r = await checkDistributedRateLimit(
      db,
      undefined,
      RATE_LIMIT_RULES.contact,
      "203.0.113.5",
      startMs
    );
    assert.equal(r.allowed, true);
  }

  const depleted = await checkDistributedRateLimit(
    db,
    undefined,
    RATE_LIMIT_RULES.contact,
    "203.0.113.5",
    startMs + 10_000
  );
  assert.equal(depleted.allowed, false);
  assert.ok(depleted.retryAfterSeconds > 0);

  const refilled = await checkDistributedRateLimit(
    db,
    undefined,
    RATE_LIMIT_RULES.contact,
    "203.0.113.5",
    startMs + 125_000
  );
  assert.equal(refilled.allowed, true);
});

test("Token bucket: missing/invalid CF-Connecting-IP, unknown 404 routes, admin auth preserved, and D1 fail-closed", async () => {
  const env = makeEnv();

  for (let i = 0; i < RATE_LIMIT_RULES.public.capacity; i++) {
    const res = await handleRequest(
      new Request("https://worker.test/api/does-not-exist", {
        method: "GET",
        headers: {
          Origin: "https://sakthib.pages.dev",
          "CF-Connecting-IP": "not-an-ip-$$$",
        },
      }),
      env
    );
    assert.equal(res.status, 404);
  }

  const probeBlocked = await handleRequest(
    new Request("https://worker.test/api/does-not-exist", {
      method: "GET",
      headers: {
        Origin: "https://sakthib.pages.dev",
      },
    }),
    env
  );
  assert.equal(probeBlocked.status, 429);

  const unauthedAdmin = await handleRequest(
    new Request("https://worker.test/api/admin/messages", {
      method: "GET",
      headers: {
        Origin: "https://sakthib.pages.dev",
        "CF-Connecting-IP": "198.51.100.55",
      },
    }),
    env
  );
  assert.equal(unauthedAdmin.status, 401);

  const failingDb: D1DatabaseLike = {
    prepare() {
      return {
        bind() {
          return this;
        },
        async first() {
          throw new Error("D1 unavailable");
        },
        async all() {
          throw new Error("D1 unavailable");
        },
        async run() {
          throw new Error("D1 unavailable");
        },
      };
    },
    async batch() {
      throw new Error("D1 unavailable");
    },
  };

  const failClosedRes = await handleRequest(
    new Request("https://worker.test/api/health", {
      method: "GET",
      headers: {
        Origin: "https://sakthib.pages.dev",
        "CF-Connecting-IP": "198.51.100.99",
      },
    }),
    makeEnv({ DB: failingDb })
  );
  assert.equal(failClosedRes.status, 429);
});
