import crypto from 'node:crypto';
import type { NextRequest } from 'next/server';

export function isAdminAuthorized(request: NextRequest): boolean {
  const expected = process.env.ADMIN_ACCESS_KEY || 'propertyhaven-admin-2026';
  const provided =
    request.headers.get('x-admin-key') ||
    request.cookies.get('ph_admin_key')?.value ||
    '';

  if (!provided || !expected) return false;

  const a = Buffer.from(provided, 'utf8');
  const b = Buffer.from(expected, 'utf8');
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}
