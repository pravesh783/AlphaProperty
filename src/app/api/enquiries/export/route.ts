import { NextRequest, NextResponse } from 'next/server';
import { listEnquiries, SubmissionState } from '@/lib/db';
import { isAdminAuthorized } from '@/lib/auth';

export const runtime = 'nodejs';

function csvCell(value: unknown): string {
  const str = String(value ?? '').replace(/"/g, '""');
  return `"${str}"`;
}

export async function GET(request: NextRequest) {
  if (!isAdminAuthorized(request)) {
    return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const rawState = searchParams.get('submission_state') || 'submitted';
  const submissionState: SubmissionState | 'all' =
    rawState === 'incomplete' || rawState === 'all' ? rawState : 'submitted';

  const rows = listEnquiries({ submissionState, limit: 1000 });
  const header = [
    'ID',
    'Submission State',
    'Name',
    'Phone',
    'Email',
    'City',
    'Message',
    'Project Interest',
    'Purpose',
    'Budget',
    'Timeline',
    'Financing',
    'Requested Document',
    'Form Type',
    'Status',
    'Notes',
    'Created At (UTC)',
    'Updated At (UTC)'
  ];
  const lines = [
    header.map(csvCell).join(','),
    ...rows.map((r) =>
      [
        r.id,
        r.submission_state,
        r.name,
        r.phone,
        r.email,
        r.city,
        r.message,
        r.project_interest,
        r.purpose,
        r.budget,
        r.timeline,
        r.financing,
        r.requested_document,
        r.form_type,
        r.status,
        r.notes,
        r.created_at,
        r.updated_at || r.created_at
      ]
        .map(csvCell)
        .join(',')
    )
  ];

  const filename =
    submissionState === 'incomplete'
      ? 'property-haven-incomplete-drafts.csv'
      : 'property-haven-submitted-leads.csv';

  return new NextResponse(lines.join('\r\n'), {
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': `attachment; filename="${filename}"`,
      'Cache-Control': 'no-store'
    }
  });
}
