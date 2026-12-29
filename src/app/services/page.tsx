import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = { alternates: { canonical: '/' } };

/** Services moved into the CV, which is offline for now. A static host cannot redirect, so the page itself sends old links home. */
export default function Services() {
  return (
    <>
      <meta httpEquiv="refresh" content="0;url=/" />
      <p className="mx-auto max-w-6xl px-4 pt-10 sm:px-6 lg:px-8">
        <Link href="/">Qi Xiong</Link>
      </p>
    </>
  );
}
