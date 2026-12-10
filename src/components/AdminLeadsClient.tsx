'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import type { EnquiryRecord, EnquiryStatus } from '@/lib/db';

const IS_PHP_MODE = process.env.NEXT_PUBLIC_API_MODE === 'php';

const STATUS_OPTIONS: Array<{ value: EnquiryStatus; label: string }> = [
  { value: 'new', label: 'New' },
  { value: 'contacted', label: 'Contacted' },
  { value: 'site_visit', label: 'Site Visit' },
  { value: 'closed', label: 'Closed' }
];

export default function AdminLeadsClient() {
  const [adminKey, setAdminKey] = useState('');
  const [authenticated, setAuthenticated] = useState(false);
  const [authError, setAuthError] = useState('');
  const [loading, setLoading] = useState(false);

  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>([]);
  const [counts, setCounts] = useState({ total: 0, new: 0, contacted: 0, site_visit: 0, closed: 0 });
  const [statusFilter, setStatusFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [editingNotes, setEditingNotes] = useState<Record<number, string>>({});

  const fetchLeads = useCallback(
    async (keyToUse: string, nextStatus = statusFilter, nextSearch = search) => {
      setLoading(true);
      setAuthError('');
      try {
        const params = new URLSearchParams();
        if (nextStatus !== 'all') params.set('status', nextStatus);
        if (nextSearch.trim()) params.set('search', nextSearch.trim());

        const baseUrl = IS_PHP_MODE ? '/api/enquiries.php' : '/api/enquiries';
        const res = await fetch(`${baseUrl}?${params.toString()}`, {
          headers: { 'x-admin-key': keyToUse }
        });

        if (res.status === 401) {
          setAuthenticated(false);
          setAuthError('Invalid admin access key.');
          setLoading(false);
          return;
        }

        const data = (await res.json()) as {
          success: boolean;
          message?: string;
          detail?: string;
          counts: typeof counts;
          enquiries: EnquiryRecord[];
        };

        if (!res.ok || !data.success) {
          setAuthenticated(false);
          setAuthError(data.detail || data.message || 'Unable to load leads from the database.');
          return;
        }

        setAuthenticated(true);
        sessionStorage.setItem('ph_admin_key', keyToUse);
        setEnquiries(data.enquiries);
        setCounts(data.counts);
      } catch {
        setAuthError('Failed to connect to the database API.');
      } finally {
        setLoading(false);
      }
    },
    [search, statusFilter]
  );

  useEffect(() => {
    const saved = sessionStorage.getItem('ph_admin_key');
    if (saved) {
      setAdminKey(saved);
      fetchLeads(saved);
    }
  }, [fetchLeads]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    fetchLeads(adminKey);
  };

  const handleStatusChange = async (id: number, status: EnquiryStatus) => {
    const res = IS_PHP_MODE
      ? await fetch('/api/enquiries-update.php', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'x-admin-key': adminKey },
          body: JSON.stringify({ _action: 'update', id, status })
        })
      : await fetch(`/api/enquiries/${id}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json', 'x-admin-key': adminKey },
          body: JSON.stringify({ status })
        });
    if (res.ok) {
      fetchLeads(adminKey);
    }
  };

  const handleSaveNotes = async (id: number) => {
    const notes = editingNotes[id] ?? '';
    const res = IS_PHP_MODE
      ? await fetch('/api/enquiries-update.php', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'x-admin-key': adminKey },
          body: JSON.stringify({ _action: 'update', id, notes })
        })
      : await fetch(`/api/enquiries/${id}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json', 'x-admin-key': adminKey },
          body: JSON.stringify({ notes })
        });
    if (res.ok) {
      fetchLeads(adminKey);
    }
  };

  const handleDelete = async (id: number) => {
    const res = IS_PHP_MODE
      ? await fetch('/api/enquiries-update.php', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'x-admin-key': adminKey },
          body: JSON.stringify({ _action: 'delete', id })
        })
      : await fetch(`/api/enquiries/${id}`, {
          method: 'DELETE',
          headers: { 'x-admin-key': adminKey }
        });
    if (res.ok) {
      fetchLeads(adminKey);
    }
  };

  const handleExportCsv = async () => {
    const exportUrl = IS_PHP_MODE ? '/api/enquiries-export.php' : '/api/enquiries/export';
    const res = await fetch(exportUrl, {
      headers: { 'x-admin-key': adminKey }
    });
    if (!res.ok) return;
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'property-haven-enquiries.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  if (!authenticated) {
    return (
      <div style={{ minHeight: '100vh', background: '#0A1826', color: '#F8F3EA', display: 'grid', placeItems: 'center', padding: 20 }}>
        <div style={{ width: '100%', maxWidth: 420, background: '#0F2237', border: '1px solid rgba(248,243,234,0.16)', borderRadius: 8, padding: 32 }}>
          <div className="eyebrow">Property Haven Admin</div>
          <h1 style={{ fontSize: 26, marginBottom: 8 }}>Enquiry Database</h1>
          <p style={{ fontSize: 13.5, opacity: 0.8, marginBottom: 22 }}>
            Enter your admin access key (configured in <code>.env.local</code>) to view and manage captured customer leads.
          </p>
          <form onSubmit={handleLogin}>
            <div className="field">
              <label htmlFor="admin-key-input">Admin Access Key</label>
              <input
                id="admin-key-input"
                type="password"
                value={adminKey}
                onChange={(e) => setAdminKey(e.target.value)}
                placeholder="Enter access key"
                required
              />
            </div>
            {authError && (
              <p className="form-error-msg" role="alert" style={{ marginBottom: 12 }}>
                {authError}
              </p>
            )}
            <button type="submit" className="btn btn-primary btn-block" disabled={loading}>
              {loading ? 'Verifying…' : 'Open Leads Portal'}
            </button>
          </form>
          <div style={{ marginTop: 20, textAlign: 'center' }}>
            <Link href="/" style={{ fontSize: 13, color: 'var(--copper-300)', textDecoration: 'underline' }}>
              &larr; Return to Website
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', background: '#F8F3EA', color: '#1E1912' }}>
      <header style={{ background: '#0A1826', color: '#F8F3EA', padding: '16px 0' }}>
        <div className="wrap" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <Link href="/" className="logo-wrapper">
              <img src="/images/property-haven-logo.webp" alt="PropertyHaven" width={174} height={34} />
            </Link>
            <span className="mono" style={{ fontSize: 12, color: '#D8B879', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
              SQLite Lead CRM
            </span>
          </div>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <button type="button" className="btn btn-primary" style={{ padding: '10px 18px', minHeight: 40 }} onClick={handleExportCsv}>
              Export CSV
            </button>
            <button
              type="button"
              className="btn btn-ghost"
              style={{ padding: '10px 18px', minHeight: 40 }}
              onClick={() => {
                sessionStorage.removeItem('ph_admin_key');
                setAuthenticated(false);
                setAdminKey('');
              }}
            >
              Sign Out
            </button>
          </div>
        </div>
      </header>

      <main className="wrap" style={{ paddingTop: 32, paddingBottom: 60 }}>
        {/* KPI Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 14, marginBottom: 24 }}>
          {[
            { label: 'Total Leads', val: counts.total },
            { label: 'New', val: counts.new },
            { label: 'Contacted', val: counts.contacted },
            { label: 'Site Visits', val: counts.site_visit },
            { label: 'Closed', val: counts.closed }
          ].map((stat) => (
            <div key={stat.label} style={{ background: '#fff', border: '1px solid #E5DAC6', borderRadius: 6, padding: '16px 18px' }}>
              <div className="mono" style={{ fontSize: 11, color: '#8f682f', textTransform: 'uppercase', marginBottom: 6 }}>
                {stat.label}
              </div>
              <div style={{ fontSize: 28, fontWeight: 700, fontFamily: 'var(--font-fraunces)' }}>{stat.val}</div>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 20, alignItems: 'center' }}>
          <input
            type="search"
            aria-label="Search leads"
            placeholder="Search name, phone, email, city…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ flex: '1 1 260px', padding: '10px 14px', minHeight: 44, border: '1px solid #C8BDA8', borderRadius: 4, background: '#fff' }}
          />
          <select
            aria-label="Filter by status"
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              fetchLeads(adminKey, e.target.value, search);
            }}
            style={{ padding: '10px 14px', minHeight: 44, border: '1px solid #C8BDA8', borderRadius: 4, background: '#fff' }}
          >
            <option value="all">All Statuses</option>
            {STATUS_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
          <button
            type="button"
            className="btn btn-dark"
            style={{ padding: '10px 20px', minHeight: 44 }}
            onClick={() => fetchLeads(adminKey, statusFilter, search)}
          >
            {loading ? 'Refreshing…' : 'Refresh'}
          </button>
        </div>

        {/* Leads Table */}
        <div style={{ background: '#fff', border: '1px solid #E5DAC6', borderRadius: 6, overflowX: 'auto' }}>
          <table className="pricing-table" style={{ minWidth: 960 }}>
            <thead>
              <tr>
                <th>#</th>
                <th>Contact</th>
                <th>City</th>
                <th>Project &amp; Buying Preferences</th>
                <th>Status</th>
                <th>Notes</th>
                <th>Created (UTC)</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {enquiries.length === 0 ? (
                <tr>
                  <td colSpan={8} style={{ textAlign: 'center', padding: 36, color: '#4A4234' }}>
                    No enquiries found yet. Submit a form on the homepage to see records stored in the database.
                  </td>
                </tr>
              ) : (
                enquiries.map((lead) => (
                  <tr key={lead.id}>
                    <td>#{lead.id}</td>
                    <td>
                      <strong>{lead.name}</strong>
                      <div>
                        <a href={`tel:+91${lead.phone}`} style={{ color: '#B58A4A', fontWeight: 600 }}>
                          +91 {lead.phone}
                        </a>
                      </div>
                      {lead.email && <small>{lead.email}</small>}
                    </td>
                    <td>{lead.city || '—'}</td>
                    <td>
                      <strong>{lead.project_interest || lead.requested_document}</strong>
                      <small style={{ display: 'block' }}>{lead.form_type}</small>
                      {(lead.purpose || lead.budget) && (
                        <small style={{ display: 'block', color: '#1E1912', opacity: 1, marginTop: 4 }}>
                          {[lead.purpose, lead.budget].filter(Boolean).join(' · ')}
                        </small>
                      )}
                      {(lead.timeline || lead.financing) && (
                        <small style={{ display: 'block', color: '#5B7A63', opacity: 1 }}>
                          {[lead.timeline, lead.financing].filter(Boolean).join(' · ')}
                        </small>
                      )}
                    </td>
                    <td>
                      <select
                        aria-label={`Status for ${lead.name}`}
                        value={lead.status}
                        onChange={(e) => handleStatusChange(lead.id, e.target.value as EnquiryStatus)}
                        style={{ padding: '6px 8px', borderRadius: 4, border: '1px solid #C8BDA8', background: '#FAF6EE' }}
                      >
                        {STATUS_OPTIONS.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: 6 }}>
                        <input
                          type="text"
                          aria-label={`Notes for ${lead.name}`}
                          placeholder="Add note…"
                          value={editingNotes[lead.id] ?? lead.notes ?? ''}
                          onChange={(e) => setEditingNotes((prev) => ({ ...prev, [lead.id]: e.target.value }))}
                          style={{ padding: '6px 8px', borderRadius: 4, border: '1px solid #DDD3C2', width: 150 }}
                        />
                        <button
                          type="button"
                          onClick={() => handleSaveNotes(lead.id)}
                          style={{ padding: '6px 10px', borderRadius: 4, border: '1px solid #B58A4A', background: '#B58A4A', color: '#fff', cursor: 'pointer', fontSize: 12 }}
                        >
                          Save
                        </button>
                      </div>
                    </td>
                    <td>
                      <small>{lead.created_at}</small>
                    </td>
                    <td>
                      <button
                        type="button"
                        onClick={() => handleDelete(lead.id)}
                        style={{ padding: '6px 10px', borderRadius: 4, border: '1px solid #d9534f', background: '#fff', color: '#b42318', cursor: 'pointer', fontSize: 12 }}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
