import LegalPage from '@/components/LegalPage';
import { legalDocs, contactEmail } from '@/lib/legal-docs';
const doc = legalDocs.find((d) => d.slug === 'support');
export const metadata = { title: doc.title, description: doc.blurb, alternates: { canonical: '/support' } };
export default function Page() {
  return (
    <LegalPage doc={doc}>
      <div className="mt-8 space-y-6 text-ink-soft">
        <div><h2 className="font-display text-2xl text-ink">If you can sign in</h2><p className="mt-2">Use the support form inside Selko Connect or, once available to you, MySelko.</p></div>
        <div><h2 className="font-display text-2xl text-ink">By email</h2><p className="mt-2"><a className="underline" href={`mailto:${contactEmail}`}>{contactEmail}</a>. Please include your name, your organization and the email address on your account.</p></div>
        <div><h2 className="font-display text-2xl text-ink">Questions about your own records</h2><p className="mt-2">If you are an employee, your employer's Selko administrator is usually the best first contact, because your employer decides which records it keeps.</p></div>
        <div><h2 className="font-display text-2xl text-ink">Please do not email</h2><p className="mt-2">Passwords, Social Security numbers, medical records or copies of identification documents.</p></div>
        <div><h2 className="font-display text-2xl text-ink">Privacy and deletion requests</h2><p className="mt-2">See the <a className="underline" href="/account-deletion">Account and Data Deletion</a> page.</p></div>
      </div>
    </LegalPage>
  );
}
