import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-gray-100 bg-navy-950 text-gray-400">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-cta">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
                  <path d="M2 12h20" />
                </svg>
              </div>
              <span className="text-xl font-bold text-white">Cosmic</span>
            </Link>
            <p className="mt-3 text-sm leading-relaxed">
              Building the future, one feature at a time. Modern tools for modern teams.
            </p>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-gray-300">Product</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/#features" className="transition-colors hover:text-white">Features</Link></li>
              <li><Link href="/#pricing" className="transition-colors hover:text-white">Pricing</Link></li>
              <li><Link href="/#testimonials" className="transition-colors hover:text-white">Testimonials</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-gray-300">Company</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/#team" className="transition-colors hover:text-white">Team</Link></li>
              <li><Link href="/blog" className="transition-colors hover:text-white">Blog</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-gray-300">Connect</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-white">Twitter</a></li>
              <li><a href="https://github.com" target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-white">GitHub</a></li>
              <li><a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-white">LinkedIn</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-gray-800 pt-6 text-center text-sm">
          <p>&copy; {currentYear} Cosmic. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}