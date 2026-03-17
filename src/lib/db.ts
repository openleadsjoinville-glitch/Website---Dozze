import Database from 'better-sqlite3'
import { resolve } from 'path'
import { mkdirSync, existsSync } from 'fs'
import { defaultContent } from './site-content'
import { hashPassword } from './password'

// Singleton across hot-reloads in dev
const g = globalThis as typeof globalThis & { __db?: Database.Database; __migrated?: boolean }

// Run every time getDb() is first called in this process — idempotent (IF NOT EXISTS)
function migrate(db: Database.Database) {
  // Add new columns to page_views if they don't exist yet
  const pvCols = (db.prepare("PRAGMA table_info(page_views)").all() as { name: string }[]).map(c => c.name)
  if (!pvCols.includes('duration_seconds')) db.exec('ALTER TABLE page_views ADD COLUMN duration_seconds INTEGER DEFAULT NULL')
  if (!pvCols.includes('user_agent')) db.exec('ALTER TABLE page_views ADD COLUMN user_agent TEXT DEFAULT NULL')

  // Migrate old default email to new default email
  db.prepare("UPDATE admin_users SET email = ? WHERE email = ?")
    .run('admin@dozzebusiness.com.br', 'admin@dozze.com.br')

  db.exec(`
    CREATE TABLE IF NOT EXISTS admin_users (
      id                  INTEGER PRIMARY KEY AUTOINCREMENT,
      name                TEXT DEFAULT '',
      email               TEXT UNIQUE NOT NULL,
      password_hash       TEXT NOT NULL,
      role                TEXT DEFAULT 'admin',
      must_change_password INTEGER DEFAULT 1,
      created_at          TEXT DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))
    );

    CREATE TABLE IF NOT EXISTS job_openings (
      id          INTEGER PRIMARY KEY AUTOINCREMENT,
      title       TEXT NOT NULL,
      area        TEXT DEFAULT '',
      location    TEXT DEFAULT 'Remoto/Nacional',
      type        TEXT DEFAULT 'CLT',
      description TEXT DEFAULT '',
      requirements TEXT DEFAULT '',
      status      TEXT DEFAULT 'active',
      created_at  TEXT DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))
    );

    CREATE TABLE IF NOT EXISTS job_applications (
      id                  INTEGER PRIMARY KEY AUTOINCREMENT,
      name                TEXT NOT NULL,
      email               TEXT NOT NULL,
      phone               TEXT DEFAULT '',
      area                TEXT DEFAULT '',
      desired_position    TEXT DEFAULT '',
      message             TEXT DEFAULT '',
      resume_filename     TEXT DEFAULT '',
      resume_original_name TEXT DEFAULT '',
      status              TEXT DEFAULT 'novo',
      created_at          TEXT DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))
    );

    CREATE TABLE IF NOT EXISTS leads (
      id          INTEGER PRIMARY KEY AUTOINCREMENT,
      name        TEXT NOT NULL,
      email       TEXT NOT NULL,
      phone       TEXT DEFAULT '',
      company     TEXT DEFAULT '',
      subject     TEXT DEFAULT '',
      message     TEXT DEFAULT '',
      status      TEXT DEFAULT 'novo',
      created_at  TEXT DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))
    );
  `)
}

function init(): Database.Database {
  // On Vercel, only /tmp is writable. Locally, use the project data/ directory.
  const dataDir = process.env.VERCEL ? '/tmp' : resolve(process.cwd(), 'data')
  if (!existsSync(dataDir)) mkdirSync(dataDir, { recursive: true })

  const db = new Database(resolve(dataDir, 'dozze.db'))
  db.pragma('journal_mode = WAL')

  db.exec(`
    CREATE TABLE IF NOT EXISTS page_views (
      id       INTEGER PRIMARY KEY AUTOINCREMENT,
      page_path TEXT NOT NULL,
      referrer  TEXT,
      created_at TEXT DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))
    );

    CREATE TABLE IF NOT EXISTS site_content (
      key        TEXT PRIMARY KEY NOT NULL,
      value      TEXT NOT NULL,
      updated_at TEXT DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))
    );
  `)

  migrate(db)

  // Seed first admin user from env vars if table is empty
  const userCount = (db.prepare('SELECT COUNT(*) as c FROM admin_users').get() as { c: number }).c
  if (userCount === 0) {
    const email = process.env.ADMIN_EMAIL ?? 'admin@dozzebusiness.com.br'
    const password = process.env.ADMIN_PASSWORD
    if (!password) throw new Error('ADMIN_PASSWORD env var is required to seed the first admin user')
    db.prepare(
      'INSERT INTO admin_users (name, email, password_hash, role, must_change_password) VALUES (?, ?, ?, ?, ?)'
    ).run('Admin', email, hashPassword(password), 'superadmin', 0)
  }

  // Seed all content keys — INSERT OR IGNORE preserves existing edits
  const ins = db.prepare('INSERT OR IGNORE INTO site_content (key, value) VALUES (?, ?)')

  const keys = Object.keys(defaultContent) as (keyof typeof defaultContent)[]
  for (const key of keys) {
    ins.run(key, JSON.stringify(defaultContent[key]))
  }

  return db
}

export function getDb(): Database.Database {
  if (!g.__db) g.__db = init()
  // Always ensure new tables exist — handles stale singleton from old code
  if (!g.__migrated) {
    migrate(g.__db)
    g.__migrated = true
  }
  return g.__db
}
