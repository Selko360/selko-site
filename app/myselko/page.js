import Link from 'next/link';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
export const metadata = { title: 'MySelko', description: 'MySelko is the employee portal for Selko Connect: see what your employer needs from you and send it.', alternates: { canonical: '/myselko' } };
export default function MySelko() {
  return (
    <>
      <Nav />
      <main className="max-w-content mx-auto px-6 py-16">
        <section className="max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-widest text-ink-soft">For employees</p>
          <h1 className="font-display text-4xl md:text-5xl mt-2">MySelko</h1>
          <p className="mt-4 text-ink-soft">MySelko is the employee-facing professional portal of Selko360. Your employer uses <b>Selko Connect</b> to keep staff credentials and documents current. MySelko lets you see your side of that record.</p>
          <p className="mt-4 font-semibold">MySelko is not available to the public yet. It is being prepared for release.</p>
          <h2 className="font-display text-2xl mt-10">What it is designed to do</h2>
          <ul className="mt-3 space-y-2 text-ink-soft list-disc pl-6">
            <li>Show which documents and credentials your employer asks for and their status.</li>
            <li>Let you send the documents your employer requests and answer correction requests.</li>
            <li>Require a second sign-in step to protect your account.</li>
          </ul>
          <h2 className="font-display text-2xl mt-10">Your employer and your records</h2>
          <p className="mt-3 text-ink-soft">Your employer decides which records it keeps and who can see them. MySelko does not change that. Questions about your records are best started with your employer's Selko administrator.</p>
          <p className="mt-6 text-sm text-ink-soft">Over time Selko360 may explore ways for professionals to carry their own records between employers. This is a direction, not a current feature.</p>
          <p className="mt-8 text-ink-soft">See <Link className="underline" href="/legal">legal and policies</Link>, <Link className="underline" href="/security">security</Link> and <Link className="underline" href="/support">support</Link>.</p>
        </section>
      </main>
      <Footer />
    </>
  );
}
