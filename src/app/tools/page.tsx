import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Tools',
};

export default function Tools() {
  return (
    <div className="leading-relaxed">
      <h1 className="text-2xl">Tools</h1>

      <section className="mt-8 space-y-4">
        <h2 className="text-lg">antiSMASH Table Generator</h2>
        <p>
          antiSMASH reports the biosynthetic gene clusters it finds as a browsable HTML
          report, which is awkward to compare across genomes. Give this tool the URL of an
          antiSMASH job and it returns an <code>.xlsx</code> table of the detected regions:
          record, coordinates, cluster class, the most similar known cluster, and its
          similarity score.
        </p>
        <p>
          <a href="/antismashtableconverter/">Open the tool</a> ·{' '}
          <a href="https://github.com/robertsamples/antismashtablewrite">Source and CLI</a>
        </p>
      </section>
    </div>
  );
}
