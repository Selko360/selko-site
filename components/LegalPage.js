import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import { contactEmail } from '@/lib/legal-docs';

// Shell for legal pages. A pending document shows a notice instead of text.
export default function LegalPage({ doc, children }) {
  const pending = doc.status !== 'approved';
  return (
    <>
      <Nav />
      <main className="max-w-content mx-auto px-6 py-16">
        <section className="max-w-3xl">
          <h1 className="font-display text-4xl md:text-5xl">{doc.title}</h1>
          <p className="mt-4 text-ink-soft">{doc.blurb}</p>
          {pending ? (
            <div className="mt-8 border border-line rounded-xl bg-white p-6">
              <p className="font-semibold">This page is being finalized.</p>
              <p className="mt-2 text-ink-soft">
                {doc.current
                  ? <>The version currently in effect is available at <a className="underline" href={doc.current}>{doc.current.replace('https://', '')}</a>.</>
                  : 'It will appear here when it is ready.'}
                {' '}Questions can be sent to <a className="underline" href={`mailto:${contactEmail}`}>{contactEmail}</a>.
              </p>
            </div>
          ) : children}
        </section>
      </main>
      <Footer />
    </>
  );
}
