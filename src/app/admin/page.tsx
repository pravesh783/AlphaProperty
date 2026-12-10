import type { Metadata } from 'next';
import AdminLeadsClient from '@/components/AdminLeadsClient';

export const metadata: Metadata = {
  title: 'Leads Portal',
  robots: { index: false, follow: false }
};

export default function AdminPage() {
  return <AdminLeadsClient />;
}
