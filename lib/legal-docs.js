// Single list of the legal and support pages. A document is shown in full ONLY when status is 'approved'
// and its text is supplied. Until then the page shows a neutral notice and the route to the current text.
// Do not paste draft legal language into this public repository; draft and attorney copies live outside it.
export const legalDocs = [
  { slug: 'terms', title: 'Terms of Service', status: 'pending', current: 'https://cred.selko360.com/terms',
    blurb: 'The agreement between Selko, LLC and the organizations that use Selko Connect.' },
  { slug: 'privacy', title: 'Privacy Policy', status: 'pending', current: 'https://cred.selko360.com/privacy',
    blurb: 'How personal information is collected, used, shared, kept and deleted, for Selko Connect and MySelko.' },
  { slug: 'account-deletion', title: 'Account and Data Deletion', status: 'pending', current: 'https://cred.selko360.com/privacy#deletion',
    blurb: 'How to ask for an account or data to be deleted, and what may be kept.' },
  { slug: 'security', title: 'Security and Data Protection', status: 'approved', current: null,
    blurb: 'How Selko approaches access control, sensitive records and privacy.' },
  { slug: 'support', title: 'Support and Contact', status: 'approved', current: null,
    blurb: 'How to reach Selko and where to start with a question about your records.' },
];
export const contactEmail = 'info@selko360.com';
