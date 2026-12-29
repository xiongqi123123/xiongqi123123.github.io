import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = { title: 'CV', alternates: { canonical: '/cv/' } };

/** Services moved into the CV. A static host cannot redirect, so the page itself sends old links on. */
export default function Services() {
  return (
    <>
      <meta httpEquiv="refresh" content="0;url=/cv/" />
      <p className="mx-auto max-w-6xl px-4 pt-10 sm:px-6 lg:px-8">
        <Link href="/cv/">CV</Link>
      </p>
    </>
  );
}
