'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const links = [
  { href: '/', label: 'About' },
  { href: '/publications', label: 'Publications' },
  { href: '/tools', label: 'Tools' },
];

export default function Sidebar() {
  const pathname = usePathname();
  // The name is the page heading on the home page, a wordmark everywhere else.
  const Name = pathname === '/' ? 'h1' : 'p';

  return (
    <aside className="shrink-0 md:w-56">
      <Image
        src="/robert-samples.jpg"
        alt="Robert Samples"
        width={300}
        height={300}
        priority
        className="mb-4 w-32 border border-rule"
      />
      <Name className="text-lg font-semibold">
        <Link href="/" className="text-ink no-underline">
          Robert Samples
        </Link>
      </Name>
      <p className="mt-1 text-sm text-muted">
        Technical Director of Mass Spectrometry
        <br />
        Center for Mass Spectrometry
        <br />
        Smith College
      </p>

      <nav className="mt-5 flex gap-4 md:flex-col md:gap-1.5">
        {links.map(({ href, label }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? 'page' : undefined}
              className={
                active
                  ? 'text-ink no-underline'
                  : 'text-muted no-underline hover:text-ink'
              }
            >
              {label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
