import { NextRequest, NextResponse } from 'next/server';
import { deleteEnquiry, EnquiryStatus, updateEnquiry } from '@/lib/db';
import { isAdminAuthorized } from '@/lib/auth';

export const runtime = 'nodejs';

const VALID_STATUSES = new Set<EnquiryStatus>(['new', 'contacted', 'site_visit', 'closed']);

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  if (!isAdminAuthorized(request)) {
    return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
  }

  const { id: rawId } = await context.params;
  const id = Number(rawId);
  if (!Number.isInteger(id) || id <= 0) {
    return NextResponse.json({ success: false, message: 'Invalid enquiry ID.' }, { status: 400 });
  }

  const body = (await request.json()) as { status?: string; notes?: string };
  const updates: { status?: EnquiryStatus; notes?: string } = {};

  if (body.status !== undefined) {
    if (!VALID_STATUSES.has(body.status as EnquiryStatus)) {
      return NextResponse.json({ success: false, message: 'Invalid status value.' }, { status: 400 });
    }
    updates.status = body.status as EnquiryStatus;
  }

  if (body.notes !== undefined) {
    updates.notes = String(body.notes).slice(0, 1000);
  }

  const updated = updateEnquiry(id, updates);
  if (!updated) {
    return NextResponse.json({ success: false, message: 'Enquiry not found.' }, { status: 404 });
  }

  return NextResponse.json({ success: true, enquiry: updated });
}

export async function DELETE(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  if (!isAdminAuthorized(request)) {
    return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
  }

  const { id: rawId } = await context.params;
  const id = Number(rawId);
  if (!Number.isInteger(id) || id <= 0) {
    return NextResponse.json({ success: false, message: 'Invalid enquiry ID.' }, { status: 400 });
  }

  const deleted = deleteEnquiry(id);
  if (!deleted) {
    return NextResponse.json({ success: false, message: 'Enquiry not found.' }, { status: 404 });
  }

  return NextResponse.json({ success: true });
}
