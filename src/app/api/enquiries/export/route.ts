import { NextRequest, NextResponse } from 'next/server';
import { listEnquiries } from '@/lib/db';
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

  const rows = listEnquiries({ limit: 1000 });
  const header = [
    'ID',
    'Name',
    'Phone',
    'Email',
    'City',
    'Project Interest',
    'Purpose',
    'Budget',
    'Timeline',
    'Financing',
    'Requested Document',
    'Form Type',
    'Status',
    'Notes',
    'Created At (UTC)'
  ];
  const lines = [
    header.map(csvCell).join(','),
    ...rows.map((r) =>
      [
        r.id,
        r.name,
        r.phone,
        r.email,
        r.city,
        r.project_interest,
        r.purpose,
        r.budget,
        r.timeline,
        r.financing,
        r.requested_document,
        r.form_type,
        r.status,
        r.notes,
        r.created_at
      ]
        .map(csvCell)
        .join(',')
    )
  ];

  return new NextResponse(lines.join('\r\n'), {
    status: 200,
    headers: {
      'Content-Type': 'text/csv; charset=UTF-8',
      'Content-Disposition': 'attachment; filename="property-haven-enquiries.csv"'
    }
  });
}
