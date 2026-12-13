import Link from 'next/link';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import { legalDocs } from '@/lib/legal-docs';
export const metadata = { title: 'Legal', description: 'Terms, privacy, security, deletion and support information for Selko360.', alternates: { canonical: '/legal' } };
export default function Legal() {
  return (
    <>
      <Nav />
      <main className="max-w-content mx-auto px-6 py-16">
        <section className="max-w-3xl">
          <h1 className="font-display text-4xl md:text-5xl">Legal and policies</h1>
          <p className="mt-4 text-ink-soft">Selko360 is operated by Selko, LLC. <b>Selko Connect</b> is used by employers. <b>MySelko</b> is the portal for their employees. Where a document differs between the two, it says so.</p>
          <ul className="mt-8 divide-y divide-line border border-line rounded-xl bg-white">
            {legalDocs.map((d) => (
              <li key={d.slug} className="p-5">
                <Link className="font-semibold underline" href={'/' + d.slug}>{d.title}</Link>
                <p className="text-ink-soft mt-1">{d.blurb}</p>
                {d.status !== 'approved' && d.current ? <p className="text-sm mt-1 text-ink-soft">Current version: <a className="underline" href={d.current}>{d.current.replace('https://', '')}</a></p> : null}
              </li>
            ))}
          </ul>
        </section>
      </main>
      <Footer />
    </>
  );
}
