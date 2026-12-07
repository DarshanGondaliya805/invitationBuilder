import Link from 'next/link';

const kinds = [
  { href: '/create', label: 'Wedding or engagement' },
  { href: '/create/birthday', label: 'Birthday' },
  { href: '/create/baby-shower', label: 'Baby shower' },
];

/** Switches between the forms. */
export const KindTabs = ({ current }: { current: string }) => (
  <nav className="fm-tabs" aria-label="Kind of invitation">
    {kinds.map(({ href, label }) => (
      <Link key={href} href={href} aria-current={href === current ? 'page' : undefined}>
        {label}
      </Link>
    ))}
  </nav>
);
