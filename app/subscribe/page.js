'use client';

import { useEffect, useState } from 'react';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';

export default function Subscribe() {
  const [interest, setInterest] = useState('Early access');
  const [draft, setDraft] = useState('');
  useEffect(() => {
    if (new URLSearchParams(window.location.search).get('interest') === 'integration') {
      setInterest('Integration Hub');
    }
  }, []);

  function prepare(event) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const body = Array.from(fields.entries())
      .filter(([, value]) => value.trim())
      .map(([label, value]) => label + ': ' + value.trim())
      .join('\n');
    setDraft(body);
    if (event.nativeEvent.submitter?.value === 'email') {
      window.location.href = 'mailto:info@selko360.com?subject=' +
        encodeURIComponent('Selko — ' + interest) + '&body=' + encodeURIComponent(body);
    }
  }

  return (
    <>
      <Nav />
      <main className="max-w-content mx-auto px-6 py-16">
        <div className="max-w-xl mx-auto">
          <h1 className="font-display text-4xl">Talk to the Selko team</h1>
          <p className="mt-4 text-ink-soft">Prepare an email below or write directly to <a className="underline" href="mailto:info@selko360.com">info@selko360.com</a>.</p>
          <form onSubmit={prepare} onChange={() => setDraft('')} className="mt-8 border border-line rounded-xl p-6 grid gap-4">
            <label className="grid gap-2 text-sm font-semibold">I’m interested in
              <select name="Interest" value={interest} onChange={event => setInterest(event.target.value)} className="border border-line rounded-md p-3">
                <option>Early access</option>
                <option>Integration Hub</option>
                <option>Pricing</option>
                <option>Enterprise options</option>
              </select>
            </label>
            {['Name', 'Company', 'Business email'].map(label => (
              <label key={label} className="grid gap-2 text-sm font-semibold">{label}
                <input className="border border-line rounded-md p-3 font-normal min-w-0" name={label} type={label === 'Business email' ? 'email' : 'text'} maxLength={100} required />
              </label>
            ))}
            <label className="grid gap-2 text-sm font-semibold">
              {interest === 'Integration Hub' ? 'Which HR system and workflows would you like to connect? (optional)' : 'What would you like to know? (optional)'}
              <textarea name="Notes" rows={3} maxLength={450} className="border border-line rounded-md p-3 font-normal min-w-0" />
            </label>
            <p className="text-sm text-ink-soft">Leave out employee information. You’ll need to send the message from your email account.</p>
            <button className="bg-ink text-white rounded-md p-3 font-semibold" type="submit" value="email">Open email draft</button>
            <button type="submit" value="preview" className="underline">Show message for copying</button>
            {draft && (
              <div role="status">
                <label className="grid gap-2 text-sm">Using webmail? Copy this message and send it to info@selko360.com.
                  <textarea readOnly value={draft} onFocus={event => event.target.select()} rows={7} className="border border-line rounded-md p-3 min-w-0" />
                </label>
              </div>
            )}
          </form>
        </div>
      </main>
      <Footer />
    </>
  );
}
