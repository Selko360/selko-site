import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import Image from 'next/image';
import Link from 'next/link';

export const metadata = {
  title: 'Credential tracking for healthcare teams',
  description: 'Track staff licenses, continuing education and document renewals across healthcare locations with Selko Connect.',
};

export default function HealthcarePage() {
  return (
    <>
      <Nav />
      <main className="max-w-content mx-auto px-6 py-16">
        <section className="grid gap-10 md:grid-cols-2 items-center">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-teal">Selko Connect · Early access</p>
            <h1 className="font-display text-5xl mt-5">Know which credentials need attention before the next shift.</h1>
            <p className="text-lg text-ink-soft mt-6">Track licenses, training certificates and renewal dates across your healthcare team. See what’s missing by location and review documents as employees submit them.</p>
            <Link href="/subscribe" className="inline-block mt-6 bg-ink text-white rounded-md px-6 py-3">Request early access</Link>
          </div>
          <figure>
            <Image src="/team-photo.jpg" alt="The Metro Mobile Health Care team" width={1200} height={900} sizes="(max-width: 767px) 100vw, 560px" className="w-full rounded-xl" />
            <figcaption className="text-sm text-ink-soft mt-3">Selko began inside a healthcare business in Tulsa, Oklahoma.</figcaption>
          </figure>
        </section>
        <section className="mt-16 border-t border-line py-10">
          <h2 className="font-display text-3xl">From renewal reminders to document review</h2>
          <p className="mt-4 max-w-2xl text-ink-soft">Employees can use MySelko to submit updated documents. Administrators can review them in Selko Connect and track outstanding requirements across sites.</p>
          <div className="flex flex-wrap gap-6 mt-6">
            <Link className="underline" href="/solutions/employee-license-tracking">Explore license tracking</Link>
            <Link className="underline" href="/solutions/continuing-education-tracking">Explore continuing education</Link>
            <Link className="underline" href="/#integrations">Preview the Integration Hub</Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
