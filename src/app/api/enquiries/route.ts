import { NextRequest, NextResponse } from 'next/server';
import { createEnquiry, getEnquiryCounts, listEnquiries } from '@/lib/db';
import { isAdminAuthorized } from '@/lib/auth';

export const runtime = 'nodejs';

const PHONE_RE = /^[6-9]\d{9}$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: NextRequest) {
  try {
    const contentType = request.headers.get('content-type') || '';
    let payload: Record<string, unknown> = {};

    if (contentType.includes('application/json')) {
      payload = (await request.json()) as Record<string, unknown>;
    } else if (
      contentType.includes('multipart/form-data') ||
      contentType.includes('application/x-www-form-urlencoded')
    ) {
      const form = await request.formData();
      form.forEach((value, key) => {
        payload[key] = typeof value === 'string' ? value : '';
      });
    } else {
      return NextResponse.json({ success: false, message: 'Unsupported content type.' }, { status: 415 });
    }

    if (String(payload.botcheck ?? '').trim() !== '') {
      return NextResponse.json({ success: true });
    }

    const name = String(payload.name ?? '').trim().slice(0, 120);
    const rawPhone = String(payload.phone ?? '').replace(/\D+/g, '');
    const phone = rawPhone.slice(-10);
    const email = String(payload.email ?? '').trim().slice(0, 160);
    const city = String(payload.city ?? '').trim().slice(0, 100);

    const projectInterest = String(payload.project_interest ?? payload.projectInterest ?? 'Property Haven')
      .trim()
      .slice(0, 120);
    const purpose = String(payload.purpose ?? '').trim().slice(0, 80);
    const budget = String(payload.budget ?? '').trim().slice(0, 80);
    const timeline = String(payload.timeline ?? '').trim().slice(0, 80);
    const financing = String(payload.financing ?? '').trim().slice(0, 80);

    const requestedDocument = String(payload.requested_document ?? payload.requestedDocument ?? 'General Enquiry')
      .trim()
      .slice(0, 120);
    const formType = String(payload.form_type ?? payload.formType ?? 'Website Enquiry')
      .trim()
      .slice(0, 80);

    if (name.length < 2) {
      return NextResponse.json(
        { success: false, field: 'name', message: 'Please enter your full name (at least 2 characters).' },
        { status: 422 }
      );
    }

    if (!PHONE_RE.test(phone)) {
      return NextResponse.json(
        { success: false, field: 'phone', message: 'Please enter a valid 10-digit Indian mobile number.' },
        { status: 422 }
      );
    }

    if (email !== '' && !EMAIL_RE.test(email)) {
      return NextResponse.json(
        { success: false, field: 'email', message: 'Please enter a valid email address.' },
        { status: 422 }
      );
    }

    if (city !== '' && city.length < 2) {
      return NextResponse.json(
        { success: false, field: 'city', message: 'Please enter a valid city name.' },
        { status: 422 }
      );
    }

    const ipAddress =
      request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
      request.headers.get('x-real-ip') ||
      '127.0.0.1';
    const userAgent = (request.headers.get('user-agent') || '').slice(0, 240);

    const record = createEnquiry({
      name,
      phone,
      email,
      city,
      projectInterest: projectInterest || 'Property Haven',
      purpose,
      budget,
      timeline,
      financing,
      requestedDocument: requestedDocument || 'General Enquiry',
      formType: formType || 'Website Enquiry',
      ipAddress,
      userAgent
    });

    return NextResponse.json({
      success: true,
      id: record.id,
      createdAt: record.created_at
    });
  } catch (err) {
    console.error('Failed to store enquiry:', err);
    return NextResponse.json(
      { success: false, message: 'Unable to save your enquiry right now. Please try again.' },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  if (!isAdminAuthorized(request)) {
    return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const status = searchParams.get('status') || 'all';
  const search = searchParams.get('search') || '';
  const limit = Number(searchParams.get('limit') || '200');

  const enquiries = listEnquiries({ status, search, limit });
  const counts = getEnquiryCounts();

  return NextResponse.json({ success: true, counts, enquiries });
}
