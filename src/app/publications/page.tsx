import type { Metadata } from 'next';
import { publications } from '@/data/publications';

export const metadata: Metadata = {
  title: 'Publications',
  alternates: { canonical: '/publications' },
};

const SELF = /^Samples, R/;

/** Renders *asterisked* runs as italics, for species names inside titles. */
function withItalics(text: string) {
  return text.split(/\*([^*]+)\*/g).map((part, i) =>
    i % 2 === 1 ? <em key={i}>{part}</em> : part
  );
}

export default function Publications() {
  return (
    <div className="leading-relaxed">
      <h1 className="text-2xl">Publications</h1>
      <p className="mt-3 text-muted">
        Also on{' '}
        <a href="https://scholar.google.com/citations?user=nbPceHYAAAAJ&hl=en">
          Google Scholar
        </a>
        .
      </p>

      <ol className="mt-8 space-y-6">
        {publications.map((pub) => (
          <li key={pub.doi} className="text-[0.97rem]">
            <p>
              {pub.authors.map((name, i) => (
                <span key={name + i}>
                  {SELF.test(name) ? <strong className="font-semibold">{name}</strong> : name}
                  {i < pub.authors.length - 1 ? ', ' : ''}
                </span>
              ))}
              {pub.authors[pub.authors.length - 1].endsWith('.') ? ' ' : '. '}
              {withItalics(pub.title)}. {pub.chapter ? 'In ' : ''}
              <em>{pub.venue}</em>
              {pub.detail ? `${pub.chapter ? ', ' : ' '}${pub.detail}` : ''} ({pub.year}).
            </p>
            <p className="mt-1 text-sm text-muted">
              <a href={`https://doi.org/${pub.doi}`}>doi:{pub.doi}</a>
              {pub.links?.map(({ label, href }) => (
                <span key={href}>
                  <span className="px-1.5">·</span>
                  <a href={href}>{label}</a>
                </span>
              ))}
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
}
