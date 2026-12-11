'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import type { EnquiryRecord, EnquiryStatus, SubmissionState } from '@/lib/db';

const IS_PHP_MODE = process.env.NEXT_PUBLIC_API_MODE === 'php';

const STATUS_OPTIONS: Array<{ value: EnquiryStatus; label: string }> = [
  { value: 'new', label: 'New' },
  { value: 'contacted', label: 'Contacted' },
  { value: 'site_visit', label: 'Site Visit' },
  { value: 'closed', label: 'Closed' }
];

interface CrmCounts {
  total: number;
  submitted_total?: number;
  incomplete_total?: number;
  new: number;
  contacted: number;
  site_visit: number;
  closed: number;
}

export default function AdminLeadsClient() {
  const [adminKey, setAdminKey] = useState('');
  const [authenticated, setAuthenticated] = useState(false);
  const [authError, setAuthError] = useState('');
  const [loading, setLoading] = useState(false);

  const [crmTab, setCrmTab] = useState<SubmissionState>('submitted');
  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>([]);
  const [counts, setCounts] = useState<CrmCounts>({
    total: 0,
    submitted_total: 0,
    incomplete_total: 0,
    new: 0,
    contacted: 0,
    site_visit: 0,
    closed: 0
  });
  const [statusFilter, setStatusFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [editingNotes, setEditingNotes] = useState<Record<number, string>>({});
  const [savedNoticeId, setSavedNoticeId] = useState<number | null>(null);

  const fetchLeads = useCallback(
    async (
      keyToUse: string,
      nextTab: SubmissionState = crmTab,
      nextStatus = statusFilter,
      nextSearch = search
    ) => {
      setLoading(true);
      setAuthError('');
      try {
        const params = new URLSearchParams();
        params.set('submission_state', nextTab);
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
          counts: CrmCounts;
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
    [crmTab, search, statusFilter]
  );

  useEffect(() => {
    const saved = sessionStorage.getItem('ph_admin_key');
    if (saved) {
      setAdminKey(saved);
      fetchLeads(saved, crmTab, statusFilter, search);
    }
    // Initial session restore only
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    fetchLeads(adminKey, crmTab, statusFilter, search);
  };

  const handleTabSwitch = (nextTab: SubmissionState) => {
    setCrmTab(nextTab);
    setStatusFilter('all');
    fetchLeads(adminKey, nextTab, 'all', search);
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
      fetchLeads(adminKey, crmTab, statusFilter, search);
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
      setSavedNoticeId(id);
      window.setTimeout(() => setSavedNoticeId((prev) => (prev === id ? null : prev)), 1500);
      fetchLeads(adminKey, crmTab, statusFilter, search);
    }
  };

  const handleExportCsv = async () => {
    const baseExport = IS_PHP_MODE ? '/api/enquiries-export.php' : '/api/enquiries/export';
    const exportUrl = `${baseExport}?submission_state=${crmTab}`;
    const res = await fetch(exportUrl, {
      headers: { 'x-admin-key': adminKey }
    });
    if (!res.ok) return;
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download =
      crmTab === 'incomplete'
        ? 'property-haven-incomplete-drafts.csv'
        : 'property-haven-submitted-leads.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  if (!authenticated) {
    return (
      <div style={{ minHeight: '100vh', background: '#0A1826', color: '#F8F3EA', display: 'grid', placeItems: 'center', padding: 20 }}>
        <div style={{ width: '100%', maxWidth: 420, background: '#0F2237', border: '1px solid rgba(248,243,234,0.16)', borderRadius: 8, padding: 32 }}>
          <div className="eyebrow">Property Haven Admin</div>
          <h1 style={{ fontSize: 26, marginBottom: 8 }}>Enquiry &amp; Recovery CRM</h1>
          <p style={{ fontSize: 13.5, opacity: 0.8, marginBottom: 22 }}>
            Enter your admin access key to view submitted customer leads and opted-in incomplete form drafts.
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

  const submittedCount = counts.submitted_total ?? (crmTab === 'submitted' ? counts.total : 0);
  const incompleteCount = counts.incomplete_total ?? (crmTab === 'incomplete' ? counts.total : 0);

  return (
    <div style={{ minHeight: '100vh', background: '#F8F3EA', color: '#1E1912' }}>
      <header style={{ background: '#0A1826', color: '#F8F3EA', padding: '16px 0' }}>
        <div className="wrap" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <Link href="/" className="logo-wrapper">
              <img src="/images/property-haven-logo.webp" alt="PropertyHaven" width={174} height={34} />
            </Link>
            <span className="mono" style={{ fontSize: 12, color: '#D8B879', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
              Leads &amp; Draft Recovery CRM
            </span>
          </div>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <button type="button" className="btn btn-primary" style={{ padding: '10px 18px', minHeight: 40 }} onClick={handleExportCsv}>
              Export {crmTab === 'incomplete' ? 'Incomplete Drafts' : 'Submitted Leads'} CSV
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

      <main className="wrap" style={{ paddingTop: 28, paddingBottom: 60 }}>
        {/* Two Separate CRM Views: Submitted vs Incomplete Draft Recovery */}
        <div
          role="tablist"
          aria-label="CRM views"
          style={{
            display: 'flex',
            gap: 12,
            flexWrap: 'wrap',
            marginBottom: 24,
            borderBottom: '2px solid #E5DAC6',
            paddingBottom: 14
          }}
        >
          <button
            type="button"
            role="tab"
            aria-selected={crmTab === 'submitted'}
            onClick={() => handleTabSwitch('submitted')}
            style={{
              padding: '12px 20px',
              borderRadius: 6,
              border: crmTab === 'submitted' ? '2px solid #0A1826' : '1px solid #C8BDA8',
              background: crmTab === 'submitted' ? '#0A1826' : '#ffffff',
              color: crmTab === 'submitted' ? '#F8F3EA' : '#1E1912',
              fontWeight: 700,
              fontSize: 14,
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 10
            }}
          >
            <span>Submitted Leads CRM</span>
            <span
              className="mono"
              style={{
                background: crmTab === 'submitted' ? '#C7954B' : '#EFE6D5',
                color: '#0A1826',
                padding: '2px 8px',
                borderRadius: 99,
                fontSize: 12
              }}
            >
              {submittedCount}
            </span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={crmTab === 'incomplete'}
            onClick={() => handleTabSwitch('incomplete')}
            style={{
              padding: '12px 20px',
              borderRadius: 6,
              border: crmTab === 'incomplete' ? '2px solid #8f682f' : '1px solid #C8BDA8',
              background: crmTab === 'incomplete' ? '#8f682f' : '#ffffff',
              color: crmTab === 'incomplete' ? '#ffffff' : '#1E1912',
              fontWeight: 700,
              fontSize: 14,
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 10
            }}
          >
            <span>Incomplete / Draft Recovery CRM</span>
            <span
              className="mono"
              style={{
                background: crmTab === 'incomplete' ? '#F8F3EA' : '#EFE6D5',
                color: '#1E1912',
                padding: '2px 8px',
                borderRadius: 99,
                fontSize: 12
              }}
            >
              {incompleteCount}
            </span>
          </button>
        </div>

        <p style={{ fontSize: 13.5, color: '#4A4234', marginBottom: 18 }}>
          {crmTab === 'submitted'
            ? 'Showing completed enquiries submitted by customers. Records cannot be deleted for audit integrity.'
            : 'Showing opted-in incomplete form drafts from visitors who entered details and left before clicking Submit. If they later submit, their draft automatically upgrades to Submitted Leads without duplicating.'}
        </p>

        {/* KPI Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 14, marginBottom: 24 }}>
          {[
            { label: crmTab === 'incomplete' ? 'Total Incomplete' : 'Total Submitted', val: counts.total },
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
            placeholder="Search name, phone, email, city, message…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ flex: '1 1 260px', padding: '10px 14px', minHeight: 44, border: '1px solid #C8BDA8', borderRadius: 4, background: '#fff' }}
          />
          <select
            aria-label="Filter by status"
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              fetchLeads(adminKey, crmTab, e.target.value, search);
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
            onClick={() => fetchLeads(adminKey, crmTab, statusFilter, search)}
          >
            {loading ? 'Refreshing…' : 'Refresh'}
          </button>
        </div>

        {/* Leads Table (Delete Disabled) */}
        <div style={{ background: '#fff', border: '1px solid #E5DAC6', borderRadius: 6, overflowX: 'auto' }}>
          <table className="pricing-table" style={{ minWidth: 960 }}>
            <thead>
              <tr>
                <th>#</th>
                <th>Contact</th>
                <th>City</th>
                <th>Project, Preferences &amp; Message</th>
                <th>Status</th>
                <th>CRM Notes</th>
                <th>Timestamps (UTC)</th>
              </tr>
            </thead>
            <tbody>
              {enquiries.length === 0 ? (
                <tr>
                  <td colSpan={7} style={{ textAlign: 'center', padding: 36, color: '#4A4234' }}>
                    {crmTab === 'incomplete'
                      ? 'No incomplete drafts captured yet. Drafts appear when visitors opt in to save progress and leave before submitting.'
                      : 'No submitted enquiries found yet.'}
                  </td>
                </tr>
              ) : (
                enquiries.map((lead) => (
                  <tr key={lead.id}>
                    <td>
                      <strong>#{lead.id}</strong>
                      <div style={{ marginTop: 4 }}>
                        <span
                          className="mono"
                          style={{
                            fontSize: 10,
                            padding: '2px 6px',
                            borderRadius: 4,
                            background: lead.submission_state === 'incomplete' ? '#FFF4D9' : '#E7F5EC',
                            color: lead.submission_state === 'incomplete' ? '#8A5A00' : '#1E6B3A'
                          }}
                        >
                          {lead.submission_state === 'incomplete' ? 'DRAFT' : 'SUBMITTED'}
                        </span>
                      </div>
                    </td>
                    <td>
                      <strong>{lead.name || '(No name yet)'}</strong>
                      <div>
                        {lead.phone ? (
                          <a href={`tel:+91${lead.phone}`} style={{ color: '#B58A4A', fontWeight: 600 }}>
                            {lead.phone.length === 10 ? `+91 ${lead.phone}` : lead.phone}
                          </a>
                        ) : (
                          <small style={{ color: '#8A8170' }}>No phone entered</small>
                        )}
                      </div>
                      {lead.email && <small style={{ display: 'block' }}>{lead.email}</small>}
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
                      {lead.message && (
                        <small
                          style={{
                            display: 'block',
                            marginTop: 6,
                            padding: '6px 8px',
                            background: '#FAF6EE',
                            borderLeft: '2px solid #C7954B',
                            color: '#1E1912',
                            opacity: 1
                          }}
                        >
                          &ldquo;{lead.message}&rdquo;
                        </small>
                      )}
                    </td>
                    <td>
                      <select
                        aria-label={`Status for ${lead.name || `#${lead.id}`}`}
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
                      <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                        <input
                          type="text"
                          aria-label={`Notes for ${lead.name || `#${lead.id}`}`}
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
                          {savedNoticeId === lead.id ? 'Saved' : 'Save'}
                        </button>
                      </div>
                    </td>
                    <td>
                      <small style={{ display: 'block' }}>Created: {lead.created_at}</small>
                      {lead.updated_at && lead.updated_at !== lead.created_at && (
                        <small style={{ display: 'block', color: '#8f682f', marginTop: 3 }}>
                          Updated: {lead.updated_at}
                        </small>
                      )}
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
