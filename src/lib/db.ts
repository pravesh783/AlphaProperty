import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';

export type EnquiryStatus = 'new' | 'contacted' | 'site_visit' | 'closed';
export type SubmissionState = 'submitted' | 'incomplete';

export interface EnquiryRecord {
  id: number;
  name: string;
  phone: string;
  email: string;
  city: string;
  message: string;
  project_interest: string;
  purpose: string;
  budget: string;
  timeline: string;
  financing: string;
  requested_document: string;
  form_type: string;
  status: EnquiryStatus;
  submission_state: SubmissionState;
  draft_token: string;
  draft_opted_in: number;
  notes: string;
  ip_address: string;
  user_agent: string;
  created_at: string;
  updated_at: string;
}

export interface UpsertEnquiryInput {
  name?: string;
  phone?: string;
  email?: string;
  city?: string;
  message?: string;
  projectInterest?: string;
  purpose?: string;
  budget?: string;
  timeline?: string;
  financing?: string;
  requestedDocument?: string;
  formType?: string;
  submissionState?: SubmissionState;
  draftToken?: string;
  draftOptedIn?: boolean;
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
      message TEXT NOT NULL DEFAULT '',
      project_interest TEXT NOT NULL DEFAULT 'Property Haven',
      purpose TEXT NOT NULL DEFAULT '',
      budget TEXT NOT NULL DEFAULT '',
      timeline TEXT NOT NULL DEFAULT '',
      financing TEXT NOT NULL DEFAULT '',
      requested_document TEXT NOT NULL DEFAULT 'General Enquiry',
      form_type TEXT NOT NULL DEFAULT 'Website Enquiry',
      status TEXT NOT NULL DEFAULT 'new',
      submission_state TEXT NOT NULL DEFAULT 'submitted',
      draft_token TEXT NOT NULL DEFAULT '',
      draft_opted_in INTEGER NOT NULL DEFAULT 0,
      notes TEXT NOT NULL DEFAULT '',
      ip_address TEXT NOT NULL DEFAULT '',
      user_agent TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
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
  ensureColumn(db, 'enquiries', 'message', "TEXT NOT NULL DEFAULT ''");
  ensureColumn(db, 'enquiries', 'submission_state', "TEXT NOT NULL DEFAULT 'submitted'");
  ensureColumn(db, 'enquiries', 'draft_token', "TEXT NOT NULL DEFAULT ''");
  ensureColumn(db, 'enquiries', 'draft_opted_in', 'INTEGER NOT NULL DEFAULT 0');
  ensureColumn(db, 'enquiries', 'updated_at', "TEXT NOT NULL DEFAULT ''");

  db.exec(`
    CREATE INDEX IF NOT EXISTS idx_enquiries_state ON enquiries(submission_state);
    CREATE INDEX IF NOT EXISTS idx_enquiries_draft_token ON enquiries(draft_token);
  `);

  globalForDb.__propertyHavenDb = db;
  return db;
}

export function upsertEnquiry(input: UpsertEnquiryInput): EnquiryRecord {
  const db = getDb();
  const state: SubmissionState = input.submissionState === 'incomplete' ? 'incomplete' : 'submitted';
  const token = (input.draftToken ?? '').trim();
  const optedIn = input.draftOptedIn ? 1 : 0;

  if (token !== '') {
    const existing = db
      .prepare('SELECT * FROM enquiries WHERE draft_token = ? ORDER BY id DESC LIMIT 1')
      .get(token) as unknown as EnquiryRecord | undefined;

    if (existing) {
      // Never downgrade an already-submitted record back into an incomplete draft
      if (existing.submission_state === 'submitted' && state === 'incomplete') {
        return existing;
      }

      db.prepare(`
        UPDATE enquiries SET
          name = ?,
          phone = ?,
          email = ?,
          city = ?,
          message = ?,
          project_interest = ?,
          purpose = ?,
          budget = ?,
          timeline = ?,
          financing = ?,
          requested_document = ?,
          form_type = ?,
          submission_state = ?,
          draft_opted_in = CASE WHEN ? = 1 THEN 1 ELSE draft_opted_in END,
          ip_address = CASE WHEN ? <> '' THEN ? ELSE ip_address END,
          user_agent = CASE WHEN ? <> '' THEN ? ELSE user_agent END,
          updated_at = datetime('now')
        WHERE id = ?
      `).run(
        input.name ?? existing.name,
        input.phone ?? existing.phone,
        input.email ?? existing.email,
        input.city ?? existing.city,
        input.message ?? existing.message,
        input.projectInterest ?? existing.project_interest,
        input.purpose ?? existing.purpose,
        input.budget ?? existing.budget,
        input.timeline ?? existing.timeline,
        input.financing ?? existing.financing,
        input.requestedDocument ?? existing.requested_document,
        input.formType ?? existing.form_type,
        state,
        optedIn,
        input.ipAddress ?? '',
        input.ipAddress ?? '',
        input.userAgent ?? '',
        input.userAgent ?? '',
        existing.id
      );

      return db
        .prepare('SELECT * FROM enquiries WHERE id = ?')
        .get(existing.id) as unknown as EnquiryRecord;
    }
  }

  const stmt = db.prepare(`
    INSERT INTO enquiries (
      name, phone, email, city, message,
      project_interest, purpose, budget, timeline, financing,
      requested_document, form_type, submission_state, draft_token, draft_opted_in,
      ip_address, user_agent, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, datetime('now'))
  `);

  const result = stmt.run(
    input.name ?? '',
    input.phone ?? '',
    input.email ?? '',
    input.city ?? '',
    input.message ?? '',
    input.projectInterest ?? 'Property Haven',
    input.purpose ?? '',
    input.budget ?? '',
    input.timeline ?? '',
    input.financing ?? '',
    input.requestedDocument ?? 'General Enquiry',
    input.formType ?? 'Website Enquiry',
    state,
    token,
    optedIn,
    input.ipAddress ?? '',
    input.userAgent ?? ''
  );

  return db
    .prepare('SELECT * FROM enquiries WHERE id = ?')
    .get(Number(result.lastInsertRowid)) as unknown as EnquiryRecord;
}

export function listEnquiries(options?: {
  status?: string;
  submissionState?: string;
  search?: string;
  limit?: number;
}): EnquiryRecord[] {
  const db = getDb();
  const clauses: string[] = [];
  const params: Array<string | number> = [];

  if (options?.submissionState && options.submissionState !== 'all') {
    clauses.push('submission_state = ?');
    params.push(options.submissionState);
  }

  if (options?.status && options.status !== 'all') {
    clauses.push('status = ?');
    params.push(options.status);
  }

  if (options?.search && options.search.trim() !== '') {
    const q = `%${options.search.trim()}%`;
    clauses.push(
      '(name LIKE ? OR phone LIKE ? OR email LIKE ? OR city LIKE ? OR message LIKE ? OR project_interest LIKE ? OR purpose LIKE ? OR budget LIKE ? OR requested_document LIKE ?)'
    );
    params.push(q, q, q, q, q, q, q, q, q);
  }

  const where = clauses.length > 0 ? `WHERE ${clauses.join(' AND ')}` : '';
  const limit = Math.min(Math.max(options?.limit ?? 200, 1), 1000);
  params.push(limit);

  const sql = `SELECT * FROM enquiries ${where} ORDER BY id DESC LIMIT ?`;
  return db.prepare(sql).all(...params) as unknown as EnquiryRecord[];
}

export function getEnquiryCounts(
  submissionState: SubmissionState | 'all' = 'submitted'
): Record<'total' | 'submitted_total' | 'incomplete_total' | EnquiryStatus, number> {
  const db = getDb();
  const where = submissionState === 'all' ? '' : 'WHERE submission_state = ?';
  const rows = (
    submissionState === 'all'
      ? db.prepare(`SELECT status, COUNT(*) as count FROM enquiries GROUP BY status`).all()
      : db.prepare(`SELECT status, COUNT(*) as count FROM enquiries ${where} GROUP BY status`).all(submissionState)
  ) as Array<{ status: EnquiryStatus; count: number }>;

  const stateRows = db
    .prepare('SELECT submission_state, COUNT(*) as count FROM enquiries GROUP BY submission_state')
    .all() as Array<{ submission_state: SubmissionState; count: number }>;

  const counts: Record<'total' | 'submitted_total' | 'incomplete_total' | EnquiryStatus, number> = {
    total: 0,
    submitted_total: 0,
    incomplete_total: 0,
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

  for (const sRow of stateRows) {
    if (sRow.submission_state === 'incomplete') {
      counts.incomplete_total = Number(sRow.count);
    } else {
      counts.submitted_total += Number(sRow.count);
    }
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

  db.prepare("UPDATE enquiries SET status = ?, notes = ?, updated_at = datetime('now') WHERE id = ?").run(
    nextStatus,
    nextNotes,
    id
  );
  return db.prepare('SELECT * FROM enquiries WHERE id = ?').get(id) as unknown as EnquiryRecord;
}
