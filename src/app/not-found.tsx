import type { Metadata } from 'next';
import NotFoundPage from '@/components/pages/NotFoundPage';

export const metadata: Metadata = { title: '404' };

export default function NotFound() {
  return <NotFoundPage />;
}
