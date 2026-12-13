import LegalPage from '@/components/LegalPage';
import { legalDocs } from '@/lib/legal-docs';
const doc = legalDocs.find((d) => d.slug === 'account-deletion');
export const metadata = { title: doc.title, description: doc.blurb, alternates: { canonical: '/account-deletion' }, robots: doc.status === 'approved' ? undefined : { index: false, follow: true } };
export default function Page() { return <LegalPage doc={doc} />; }
