import Link from 'next/link';
import Image from 'next/image';

export default function Footer() {
  return (
    <footer className="border-t border-line mt-16">
      <div className="max-w-content mx-auto px-6 py-14 grid gap-10 md:grid-cols-4">
        <div>
          <Image
            src="/logo-primary.png"
            alt="Selko — Smart software. Healthier outcomes."
            width={818}
            height={264}
            className="h-12 w-auto mb-3"
          />
          <p className="text-sm text-ink-soft max-w-xs">
            Built by employers in Tulsa, Oklahoma. Serving organizations nationwide.
          </p>
        </div>
        <div className="font-sans text-sm">
          <p className="text-ink font-semibold mb-3">Product</p>
          <ul className="space-y-2">
            <li><Link href="/#platform">Platform</Link></li><li><Link href="/solutions">Solutions</Link></li><li><Link href="/industries">Industries</Link></li><li><Link href="/resources">Resources</Link></li><li><Link href="/#pricing">Pricing</Link></li><li><Link href="/subscribe">Get started</Link></li>
          </ul>
        </div>
        <div className="font-sans text-sm">
          <p className="text-ink font-semibold mb-3">Company</p>
          <ul className="space-y-2">
            <li>Tulsa, Oklahoma</li>
            <li>
              <a href="mailto:info@selko360.com" className="hover:text-gold">
                info@selko360.com
              </a>
            </li>
          </ul>
        </div>
        <div className="font-sans text-sm">
          <p className="text-ink font-semibold mb-3">Legal</p>
          <ul className="space-y-2">
            <li><Link href="/legal">Legal and policies</Link></li>
            <li><Link href="/security">Security</Link></li>
            <li><a href="https://cred.selko360.com/privacy">Privacy policy</a></li>
            <li><a href="https://cred.selko360.com/terms">Terms of service</a></li>
            <li><Link href="/account-deletion">Data deletion</Link></li>
            <li><Link href="/support">Support</Link></li>
            <li><Link href="/myselko">MySelko (employees)</Link></li>
          </ul>
        </div>
      </div>
      <div className="max-w-content mx-auto px-6 pb-10 text-xs text-ink-soft/70 font-sans">
        © {new Date().getFullYear()} Selko, LLC.
      </div>
    </footer>
  );
}
