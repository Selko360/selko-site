'use client';

import { useEffect, useRef, useState } from 'react';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';

export default function Subscribe() {
  const [interest, setInterest] = useState('Early access');
  const [draft, setDraft] = useState('');
  // Facebook, Messenger and Instagram open links in their own built-in browser, which often cannot open an email app from a mailto: link.
  // Visitors there are told so up front and get a copy button (Dec 29, 2026: our first organic inquiry came through Facebook).
  const [inApp, setInApp] = useState(false);
  const [copied, setCopied] = useState(false);
  const lastButton = useRef('');
  const draftBox = useRef(null);
  useEffect(() => {
    if (new URLSearchParams(window.location.search).get('interest') === 'integration') {
      setInterest('Integration Hub');
    }
    setInApp(/FBAN|FBAV|FB_IAB|FBIOS|Messenger|Instagram/i.test(navigator.userAgent || ''));
  }, []);

  async function copyDraft() {
    try {
      await navigator.clipboard.writeText(draft);
      setCopied(true);
    } catch {
      // Older in-app browsers block the clipboard API: select the text so a long press or the copy command works.
      const box = draftBox.current;
      if (box) { box.focus(); box.select(); try { setCopied(document.execCommand('copy')); } catch { setCopied(false); } }
    }
  }

  function prepare(event) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const body = Array.from(fields.entries())
      .filter(([, value]) => value.trim())
      .map(([label, value]) => label + ': ' + value.trim())
      .join('\n');
    setDraft(body); setCopied(false);
    // submitter is missing in some older built-in browsers; the button pressed is also remembered on click
    if ((event.nativeEvent.submitter?.value || lastButton.current) === 'email') {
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
          {inApp && (
            <p className="mt-6 border border-line rounded-md p-4 text-sm" role="note">
              You’re in Facebook’s or Instagram’s built-in browser, which may not open your email app. Use “Show message for copying”, copy it,
              and send it to info@selko360.com. Or open this page in your phone’s browser from the menu (⋯).
            </p>
          )}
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
            <button className="bg-ink text-white rounded-md p-3 font-semibold" type="submit" value="email" onClick={() => { lastButton.current = 'email'; }}>Open email draft</button>
            <button type="submit" value="preview" className="underline" onClick={() => { lastButton.current = 'preview'; }}>Show message for copying</button>
            {draft && (
              <div role="status">
                <label className="grid gap-2 text-sm">Using webmail? Copy this message and send it to info@selko360.com.
                  <textarea ref={draftBox} readOnly value={draft} onFocus={event => event.target.select()} rows={7} className="border border-line rounded-md p-3 min-w-0" />
                </label>
                <button type="button" onClick={copyDraft} className="mt-3 border border-ink rounded-md px-4 py-2 text-sm font-semibold">{copied ? 'Copied' : 'Copy message'}</button>
              </div>
            )}
          </form>
        </div>
      </main>
      <Footer />
    </>
  );
}
