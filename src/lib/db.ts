import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';

export type EnquiryStatus = 'new' | 'contacted' | 'site_visit' | 'closed';

export interface EnquiryRecord {
  id: number;
  name: string;
  phone: string;
  email: string;
  city: string;
  project_interest: string;
  purpose: string;
  budget: string;
  timeline: string;
  financing: string;
  requested_document: string;
  form_type: string;
  status: EnquiryStatus;
  notes: string;
  ip_address: string;
  user_agent: string;
  created_at: string;
}

export interface NewEnquiryInput {
  name: string;
  phone: string;
  email?: string;
  city?: string;
  projectInterest?: string;
  purpose?: string;
  budget?: string;
  timeline?: string;
  financing?: string;
  requestedDocument?: string;
  formType?: string;
  ipAddress?: string;
  userAgent?: string;
}

const globalForDb = globalThis as unknown as {
  __propertyHavenDb?: DatabaseSync;
};

function ensureColumn(db: DatabaseSync, table: string, column: string, definition: string) {
  const cols = db.prepare(`PRAGMA table_info(${table})`).all() as Array<{ name: string }>;
  if (!cols.some((c) => c.name === column)) {
    db.exec(`ALTER TABLE ${table} ADD COLUMN ${column} ${definition}`);
  }
}

function getDb(): DatabaseSync {
  if (globalForDb.__propertyHavenDb) {
    return globalForDb.__propertyHavenDb;
  }

  const configuredPath = process.env.SQLITE_DB_PATH || 'data/propertyhaven.db';
  const dbPath = path.isAbsolute(configuredPath)
    ? configuredPath
    : path.join(process.cwd(), configuredPath);

  fs.mkdirSync(path.dirname(dbPath), { recursive: true });

  const db = new DatabaseSync(dbPath);
  db.exec(`
    PRAGMA journal_mode = WAL;
    PRAGMA busy_timeout = 5000;
    CREATE TABLE IF NOT EXISTS enquiries (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      phone TEXT NOT NULL,
      email TEXT NOT NULL DEFAULT '',
      city TEXT NOT NULL DEFAULT '',
      project_interest TEXT NOT NULL DEFAULT 'Property Haven',
      purpose TEXT NOT NULL DEFAULT '',
      budget TEXT NOT NULL DEFAULT '',
      timeline TEXT NOT NULL DEFAULT '',
      financing TEXT NOT NULL DEFAULT '',
      requested_document TEXT NOT NULL DEFAULT 'General Enquiry',
      form_type TEXT NOT NULL DEFAULT 'Website Enquiry',
      status TEXT NOT NULL DEFAULT 'new',
      notes TEXT NOT NULL DEFAULT '',
      ip_address TEXT NOT NULL DEFAULT '',
      user_agent TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
    CREATE INDEX IF NOT EXISTS idx_enquiries_created_at ON enquiries(created_at DESC);
    CREATE INDEX IF NOT EXISTS idx_enquiries_status ON enquiries(status);
  `);

  // Non-destructive migration for existing DB files
  ensureColumn(db, 'enquiries', 'project_interest', "TEXT NOT NULL DEFAULT 'Property Haven'");
  ensureColumn(db, 'enquiries', 'purpose', "TEXT NOT NULL DEFAULT ''");
  ensureColumn(db, 'enquiries', 'budget', "TEXT NOT NULL DEFAULT ''");
  ensureColumn(db, 'enquiries', 'timeline', "TEXT NOT NULL DEFAULT ''");
  ensureColumn(db, 'enquiries', 'financing', "TEXT NOT NULL DEFAULT ''");

  globalForDb.__propertyHavenDb = db;
  return db;
}

export function createEnquiry(input: NewEnquiryInput): EnquiryRecord {
  const db = getDb();
  const stmt = db.prepare(`
    INSERT INTO enquiries (
      name, phone, email, city,
      project_interest, purpose, budget, timeline, financing,
      requested_document, form_type, ip_address, user_agent
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  const result = stmt.run(
    input.name,
    input.phone,
    input.email ?? '',
    input.city ?? '',
    input.projectInterest ?? 'Property Haven',
    input.purpose ?? '',
    input.budget ?? '',
    input.timeline ?? '',
    input.financing ?? '',
    input.requestedDocument ?? 'General Enquiry',
    input.formType ?? 'Website Enquiry',
    input.ipAddress ?? '',
    input.userAgent ?? ''
  );

  return db
    .prepare('SELECT * FROM enquiries WHERE id = ?')
    .get(Number(result.lastInsertRowid)) as unknown as EnquiryRecord;
}

export function listEnquiries(options?: { status?: string; search?: string; limit?: number }): EnquiryRecord[] {
  const db = getDb();
  const clauses: string[] = [];
  const params: Array<string | number> = [];

  if (options?.status && options.status !== 'all') {
    clauses.push('status = ?');
    params.push(options.status);
  }

  if (options?.search && options.search.trim() !== '') {
    const q = `%${options.search.trim()}%`;
    clauses.push(
      '(name LIKE ? OR phone LIKE ? OR email LIKE ? OR city LIKE ? OR project_interest LIKE ? OR purpose LIKE ? OR budget LIKE ? OR requested_document LIKE ?)'
    );
    params.push(q, q, q, q, q, q, q, q);
  }

  const where = clauses.length > 0 ? `WHERE ${clauses.join(' AND ')}` : '';
  const limit = Math.min(Math.max(options?.limit ?? 200, 1), 1000);
  params.push(limit);

  const sql = `SELECT * FROM enquiries ${where} ORDER BY id DESC LIMIT ?`;
  return db.prepare(sql).all(...params) as unknown as EnquiryRecord[];
}

export function getEnquiryCounts(): Record<'total' | EnquiryStatus, number> {
  const db = getDb();
  const rows = db
    .prepare('SELECT status, COUNT(*) as count FROM enquiries GROUP BY status')
    .all() as Array<{ status: EnquiryStatus; count: number }>;

  const counts: Record<'total' | EnquiryStatus, number> = {
    total: 0,
    new: 0,
    contacted: 0,
    site_visit: 0,
    closed: 0
  };

  for (const row of rows) {
    if (row.status in counts) {
      counts[row.status] = Number(row.count);
    }
    counts.total += Number(row.count);
  }

  return counts;
}

export function updateEnquiry(
  id: number,
  updates: { status?: EnquiryStatus; notes?: string }
): EnquiryRecord | null {
  const db = getDb();
  const existing = db.prepare('SELECT * FROM enquiries WHERE id = ?').get(id) as
    | EnquiryRecord
    | undefined;
  if (!existing) return null;

  const nextStatus = updates.status ?? existing.status;
  const nextNotes = updates.notes ?? existing.notes;

  db.prepare('UPDATE enquiries SET status = ?, notes = ? WHERE id = ?').run(nextStatus, nextNotes, id);
  return db.prepare('SELECT * FROM enquiries WHERE id = ?').get(id) as unknown as EnquiryRecord;
}

export function deleteEnquiry(id: number): boolean {
  const db = getDb();
  const result = db.prepare('DELETE FROM enquiries WHERE id = ?').run(id);
  return result.changes > 0;
}
