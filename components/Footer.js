import Link from 'next/link';
import Image from 'next/image';

export default function Footer() {
  return (
    <footer className="border-t border-line mt-32">
      <div className="max-w-content mx-auto px-6 py-14 grid gap-10 md:grid-cols-3">
        <div>
          <Image
            src="/logo-primary.png"
            alt="Selko — Smart software. Healthier outcomes."
            width={818}
            height={264}
            className="h-12 w-auto mb-3"
          />
          <p className="text-sm text-ink-soft max-w-xs">
            Built by employers. Designed for real-world workforce management and compliance.
          </p>
        </div>
        <div className="font-mono text-xs uppercase tracking-widest">
          <p className="text-ink-soft mb-3">Product</p>
          <ul className="space-y-2">
            <li><Link href="/#platform">Platform</Link></li><li><Link href="/#pricing">Pricing</Link></li><li><Link href="/subscribe">Get started</Link></li>
          </ul>
        </div>
        <div className="font-mono text-xs uppercase tracking-widest">
          <p className="text-ink-soft mb-3">Company</p>
          <ul className="space-y-2">
            <li>Tulsa, Oklahoma</li>
            <li>
              <a href="mailto:info@selko360.com" className="hover:text-gold">
                info@selko360.com
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="max-w-content mx-auto px-6 pb-10 text-xs text-ink-soft/70 font-mono">
        © {new Date().getFullYear()} Selko, LLC.
      </div>
    </footer>
  );
}
