-- Cloudflare D1 Schema for Portfolio Contact System & Admin Inbox
PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS contact_messages (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  message TEXT NOT NULL,
  submission_hash TEXT,
  status TEXT NOT NULL DEFAULT 'New' CHECK (status IN ('New', 'Replied', 'Closed')),
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_contact_messages_status_created
  ON contact_messages (status, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_contact_messages_submission_hash_created
  ON contact_messages (submission_hash, created_at DESC);

CREATE TABLE IF NOT EXISTS admin_replies (
  id TEXT PRIMARY KEY,
  message_id TEXT NOT NULL,
  client_reply_id TEXT,
  body TEXT NOT NULL,
  created_at TEXT NOT NULL,
  FOREIGN KEY (message_id) REFERENCES contact_messages(id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_admin_replies_message_created
  ON admin_replies (message_id, created_at ASC);

CREATE UNIQUE INDEX IF NOT EXISTS idx_admin_replies_idempotency
  ON admin_replies (message_id, client_reply_id)
  WHERE client_reply_id IS NOT NULL;

CREATE TABLE IF NOT EXISTS page_visits (
  id TEXT PRIMARY KEY,
  visitor_id TEXT NOT NULL,
  path TEXT NOT NULL,
  referrer TEXT,
  created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_page_visits_created
  ON page_visits (created_at DESC);

CREATE INDEX IF NOT EXISTS idx_page_visits_visitor_created
  ON page_visits (visitor_id, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_page_visits_path_created
  ON page_visits (path, created_at DESC);

CREATE TABLE IF NOT EXISTS rate_limits (
  rate_key TEXT PRIMARY KEY,
  tokens REAL NOT NULL,
  last_refill REAL NOT NULL,
  last_allowed INTEGER NOT NULL DEFAULT 1
);

CREATE INDEX IF NOT EXISTS idx_rate_limits_last_refill
  ON rate_limits (last_refill ASC);
